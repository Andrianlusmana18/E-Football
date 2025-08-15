import { useState, useEffect, useRef } from 'react';
import { useFootballData } from '@/hooks/useFootballData';
import { MatchCard } from '@/components/MatchCard';
import { generateMatches } from '@/utils/matchGenerator';
import { Button } from '@/components/ui/button';
import { Match } from '@/types/football';
import { Calendar, Save, RotateCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Matches = () => {
  const { matches, saveMatches, resetAllData } = useFootballData();
  const [localMatches, setLocalMatches] = useState<Match[]>([]);
  const { toast } = useToast();
  const autosaveRef = useRef<number | null>(null);

  useEffect(() => {
    if (matches.length === 0) {
      const generatedMatches = generateMatches();
      setLocalMatches(generatedMatches);
    } else {
      setLocalMatches(matches);
    }
  }, [matches]);

  const handleScoreChange = (matchId: string, team: 'A' | 'B', score: number | null) => {
    setLocalMatches(prev => {
      const next = prev.map(match =>
        match.id === matchId
          ? { ...match, [team === 'A' ? 'scoreA' : 'scoreB']: score }
          : match
      );
      if (autosaveRef.current) window.clearTimeout(autosaveRef.current);
      autosaveRef.current = window.setTimeout(() => {
        saveMatches(next);
      }, 400);
      return next;
    });
  };
  
  const handleSaveAllScores = () => {
    saveMatches(localMatches);
    toast({
      title: "Berhasil!",
      description: "Semua skor telah disimpan.",
    });
  };

  const handleResetAllData = () => {
    if (confirm("Apakah Anda yakin ingin mereset semua data?")) {
      resetAllData();
      const newMatches = generateMatches();
      setLocalMatches(newMatches);
      toast({
        title: "Data direset",
        description: "Semua skor dan klasemen telah dihapus.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="h-6 w-6 text-primary" />
        <h1 className="text-primary font-bold text-2xl">Jadwal Pertandingan</h1>
      </div>

      <div className="space-y-8">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(round => (
          <MatchCard
            key={round}
            matches={localMatches}
            round={round}
            title={`Pertandingan Pekan ${round}`}
            onScoreChange={handleScoreChange}
          />
        ))}
      </div>

      <div className="flex justify-center gap-4 pt-8">
        <Button 
          onClick={handleSaveAllScores}
          className="flex items-center gap-2 bg-primary hover:bg-primary-hover"
          size="lg"
        >
          <Save className="h-5 w-5" />
          Simpan Semua Skor
        </Button>
        
        <Button 
          onClick={handleResetAllData}
          variant="destructive"
          className="flex items-center gap-2"
          size="lg"
        >
          <RotateCcw className="h-5 w-5" />
          Reset Semua Data
        </Button>
      </div>
    </div>
  );
};

export default Matches;