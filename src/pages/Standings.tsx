import { useFootballData } from '@/hooks/useFootballData';
import { StandingsTable } from '@/components/StandingsTable';

const Standings = () => {
  const { standings } = useFootballData();

  return (
    <div className="space-y-6">
      <StandingsTable standings={standings} />
    </div>
  );
};

export default Standings;