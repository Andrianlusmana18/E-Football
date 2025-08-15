export const TEAMS = [
  "Andrian",
  "Ari", 
  "Gondang",
  "Sigit",
  "Ripin",
  "Betong",
  "Jidun",
  "Rapi",
  "Rere",
  "Dado"
];

export const INITIAL_TEAM_DATA = TEAMS.map(name => ({
  id: name.toLowerCase(),
  name,
  matches: 0,
  wins: 0,
  draws: 0,
  losses: 0,
  goalsFor: 0,
  goalsAgainst: 0,
  goalDifference: 0,
  points: 0
}));