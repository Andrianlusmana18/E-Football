import { useEffect, useState } from 'react';
import { Team, Match, Standing } from '@/types/football';
import { INITIAL_TEAM_DATA } from '@/data/teams';
import { api } from '@/lib/api';
import { generateMatches } from '@/utils/matchGenerator';

export const useFootballData = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [standings, setStandings] = useState<Standing[]>([]);

  const fetchMatches = async () => {
    try {
      const data = await api<any[]>('/matches');
      if (!data || data.length === 0) {
        const seeded = generateMatches();
        await api('/matches/bulk-upsert', {
          method: 'POST',
          body: JSON.stringify(seeded),
        });
        setMatches(seeded);
      } else {
        const mapped: Match[] = data.map((r: any) => ({
          id: r.id,
          teamA: r.team_a,
          teamB: r.team_b,
          scoreA: r.score_a,
          scoreB: r.score_b,
          round: r.round,
          matchNumber: r.match_number,
        }));
        setMatches(mapped);
      }
    } catch (e) {
      console.error('fetchMatches', e);
    }
  };

  useEffect(() => {
    fetchMatches();
    const interval = setInterval(fetchMatches, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const teamData: Record<string, Team> = INITIAL_TEAM_DATA.reduce((acc, team) => {
      acc[team.name] = { ...team };
      return acc;
    }, {} as Record<string, Team>);

    // Kelompokkan per pekan
    const rounds = new Map<number, Match[]>();
    for (const m of matches) {
      const arr = rounds.get(m.round) ?? [];
      arr.push(m);
      rounds.set(m.round, arr);
    }

    // Pekan aktif jika ada match dengan skor terisi dan non-nol
    rounds.forEach(group => {
      const roundActive = group.some(m =>
        m.scoreA != null && m.scoreB != null && (m.scoreA !== 0 || m.scoreB !== 0)
      );
      if (!roundActive) return; // semua 0–0 / null → skip pekan

      group.forEach(m => {
        // Match kosong → 0–0; match terisi → pakai nilainya (termasuk 0–0)
        const a = m.scoreA == null ? 0 : Number(m.scoreA);
        const b = m.scoreB == null ? 0 : Number(m.scoreB);

        const NAME_MAP: Record<string,string> = {
          // isi jika kamu sedang rename, contoh:
          // 'Andrian FC': 'Andrian',
          // 'Ari S.': 'Ari',
        };
        const norm = (s?: string) => (s ? NAME_MAP[s.trim()] ?? s.trim() : '');

        const teamA = teamData[norm(m.teamA)];
        const teamB = teamData[norm(m.teamB)];
        if (!teamA || !teamB) {
          console.warn('Nama tim tidak dikenali, lewati match:', m.teamA, m.teamB);
          return; // cegah crash
        }

        teamA.matches += 1;
        teamB.matches += 1;

        teamA.goalsFor += a; teamA.goalsAgainst += b;
        teamB.goalsFor += b; teamB.goalsAgainst += a;

        if (a > b) { teamA.wins += 1; teamB.losses += 1; teamA.points += 3; }
        else if (a < b) { teamB.wins += 1; teamA.losses += 1; teamB.points += 3; }
        else { teamA.draws += 1; teamB.draws += 1; teamA.points += 1; teamB.points += 1; }
      });
    });

    Object.values(teamData).forEach(t => {
      t.goalDifference = t.goalsFor - t.goalsAgainst;
    });

    const sorted = Object.values(teamData).sort((a, b) =>
      b.points !== a.points ? b.points - a.points : b.goalDifference - a.goalDifference
    );

    setStandings(sorted.map((t, i) => ({ ...t, position: i + 1 })));
  }, [matches]);

  const saveMatches = async (newMatches: Match[]) => {
    try {
      setMatches(newMatches);
      await api('/matches/bulk-upsert', {
        method: 'POST',
        body: JSON.stringify(newMatches),
      });
    } catch (e) {
      console.error('saveMatches', e);
    }
  };

  const resetAllData = async () => {
    try {
      await api('/matches', { method: 'DELETE' });
      const seeded = generateMatches();
      await api('/matches/bulk-upsert', {
        method: 'POST',
        body: JSON.stringify(seeded),
      });
      setMatches(seeded);
    } catch (e) {
      console.error('resetAllData', e);
    }
  };

  return { matches, standings, saveMatches, resetAllData };
};