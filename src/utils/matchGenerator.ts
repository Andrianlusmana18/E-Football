import { Match } from '@/types/football';
import { TEAMS } from '@/data/teams';

export const generateMatches = (): Match[] => {
  const matches: Match[] = [];
  let matchId = 1;

  // Generate round-robin tournament
  // For 10 teams, we need 9 rounds with 5 matches each
  for (let round = 1; round <= 9; round++) {
    const roundMatches = generateRoundMatches(TEAMS, round);
    roundMatches.forEach((match, index) => {
      matches.push({
        id: `match-${matchId}`,
        teamA: match.teamA,
        teamB: match.teamB,
        scoreA: 0,
        scoreB: 0,
        round: round,
        matchNumber: index + 1
      });
      matchId++;
    });
  }

  return matches;
};

const generateRoundMatches = (teams: string[], round: number): { teamA: string; teamB: string }[] => {
  const matches: { teamA: string; teamB: string }[] = [];
  const teamCount = teams.length;
  
  // Use round-robin algorithm
  const teamsArray = [...teams];
  if (teamCount % 2 === 1) {
    teamsArray.push('BYE'); // Add bye for odd number of teams
  }
  
  const totalTeams = teamsArray.length;
  const halfSize = totalTeams / 2;
  
  // Rotate teams for each round
  for (let i = 0; i < round - 1; i++) {
    const temp = teamsArray[1];
    for (let j = 1; j < totalTeams - 1; j++) {
      teamsArray[j] = teamsArray[j + 1];
    }
    teamsArray[totalTeams - 1] = temp;
  }
  
  // Generate matches for this round
  for (let i = 0; i < halfSize; i++) {
    const teamA = teamsArray[i];
    const teamB = teamsArray[totalTeams - 1 - i];
    
    if (teamA !== 'BYE' && teamB !== 'BYE') {
      matches.push({ teamA, teamB });
    }
  }
  
  return matches;
};