import { Standing } from '@/types/football';
import { Card } from '@/components/ui/card';
import { Trophy, Medal, Award } from 'lucide-react';

interface StandingsTableProps {
  standings: Standing[];
}

export const StandingsTable = ({ standings }: StandingsTableProps) => {
  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="h-5 w-5 text-trophy" />;
      case 2:
        return <Medal className="h-5 w-5 text-muted-foreground" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return null;
    }
  };

  const getPositionBg = (position: number) => {
    switch (position) {
      case 1:
        return "bg-gradient-trophy text-white";
      case 2:
        return "bg-slate-200 dark:bg-slate-700";
      case 3:
        return "bg-amber-100 dark:bg-amber-900/30";
      default:
        return "";
    }
  };

  return (
    <section aria-labelledby="standings-title" className="max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Trophy className="h-6 w-6 text-primary" />
        <h2 id="standings-title" className="text-primary font-bold text-2xl">
          Klasemen Liga
        </h2>
      </div>

      <Card className="overflow-hidden shadow-xl border-0">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th className="py-4 px-4 text-left font-bold text-sm">Pos</th>
                <th className="py-4 px-4 text-left font-bold text-sm">Tim</th>
                <th className="py-4 px-3 text-center font-bold text-sm">Main</th>
                <th className="py-4 px-3 text-center font-bold text-sm">Menang</th>
                <th className="py-4 px-3 text-center font-bold text-sm">Seri</th>
                <th className="py-4 px-3 text-center font-bold text-sm">Kalah</th>
                <th className="py-4 px-3 text-center font-bold text-sm">Gol</th>
                <th className="py-4 px-3 text-center font-bold text-sm">+/-</th>
                <th className="py-4 px-3 text-center font-bold text-sm">Poin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {standings.map((team) => (
                <tr 
                  key={team.id} 
                  className={`hover:bg-muted/50 transition-colors ${getPositionBg(team.position)}`}
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">{team.position}</span>
                      {getPositionIcon(team.position)}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-semibold text-foreground">{team.name}</span>
                  </td>
                  <td className="py-4 px-3 text-center font-medium">{team.matches}</td>
                  <td className="py-4 px-3 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-winner/20 text-winner font-bold text-sm">
                      {team.wins}
                    </span>
                  </td>
                  <td className="py-4 px-3 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-muted text-muted-foreground font-bold text-sm">
                      {team.draws}
                    </span>
                  </td>
                  <td className="py-4 px-3 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-danger/20 text-danger font-bold text-sm">
                      {team.losses}
                    </span>
                  </td>
                  <td className="py-4 px-3 text-center font-medium">
                    <span className="text-sm text-muted-foreground">{team.goalsFor}:{team.goalsAgainst}</span>
                  </td>
                  <td className="py-4 px-3 text-center">
                    <span className={`font-bold ${team.goalDifference > 0 ? 'text-winner' : team.goalDifference < 0 ? 'text-danger' : 'text-muted-foreground'}`}>
                      {team.goalDifference > 0 ? '+' : ''}{team.goalDifference}
                    </span>
                  </td>
                  <td className="py-4 px-3 text-center">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 text-primary font-bold text-lg">
                      {team.points}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </section>
  );
};