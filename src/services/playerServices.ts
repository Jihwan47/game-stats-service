
// Storing player information
interface Player {
    id: number;
    name: string;
    wins: number;
    losses: number;
    totalScore: number;
};

// create an array for hardcoded players
const players: Player[] = [
    { id: 1, name: "ShadowStrike", wins: 15, losses: 5, totalScore: 28500},
    { id: 2, name: "NoobMaster", wins: 3, losses: 12, totalScore: 4200},
    { id: 3, name: "ProGamer99", wins: 0, losses: 0, totalScore: 0}
];

// return type is Player or undefined type using union type
// this will force the code to look for id before return
// if use 'any' type instead, it will return everything
export function retrievePlayerById(id: number): Player | undefined{
    const player = players[id];
    return player;
};

// return array object which has all the players information
export function retrieveAllPlayer(): Player[]{
    return players;
};

export function performanceRatingFormula(player: Player): any{

    // calculate total games
    const totalGames = player.wins + player.losses;

    // initialize rating number type
    let rating: number;

    // check if player has win or not
    // if no wins, rating automatically be 0
    if(player.wins === 0){  
        rating = 0;
    }else{
        rating = (player.wins / totalGames) * 100 + (player.totalScore / totalGames);
    }

    // return up to 2 decimals
    return rating.toFixed(2);
};
