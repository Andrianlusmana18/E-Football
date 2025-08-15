import { Match } from '@/types/football';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

interface MatchCardProps {
  matches: Match[];
  round: number;
  title: string;
  onScoreChange: (matchId: string, team: 'A' | 'B', score: number) => void;
}

export const MatchCard = ({ matches, round, title, onScoreChange }: MatchCardProps) => {
  const roundMatches = matches.filter(match => match.round === round);

  const handleSaveAllScores = () => {
    saveMatches(localMatches);
    toast({
      title: "Berhasil!",
      description: "Semua skor telah disimpan.",
    });
  };

  return (
    <Card className="overflow-hidden shadow-lg border-0 bg-card">
      <CardHeader className="bg-muted text-muted-foreground">
        <h3 className="font-bold text-lg">{title}</h3>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-6">
          {roundMatches.map((match) => (
            <div key={match.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-4 flex-1">
                <span className="font-bold w-24 text-right text-foreground">{match.teamA}</span>
                <Input
                  type="number"
                  min="0"
                  value={match.scoreA}
                  onChange={(e) => {
                    const v = e.target.value === '' ? 0 : parseInt(e.target.value, 10);
                    onScoreChange(match.id, 'A', isNaN(v) ? 0 : v);
                  }}
                  className="w-16 text-center font-bold text-lg bg-card border-2 focus:border-primary"
                />
              </div>
              
              <div className="mx-4">
                <span className="font-bold text-xl text-muted-foreground">-</span>
              </div>
              
              <div className="flex items-center gap-4 flex-1">
                <Input
                  type="number"
                  min="0"
                  value={match.scoreB}
                  onChange={(e) => onScoreChange(match.id, 'B', parseInt(e.target.value) || 0)}
                  className="w-16 text-center font-bold text-lg bg-card border-2 focus:border-primary"
                />
                <span className="font-bold w-24 text-left text-foreground">{match.teamB}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};