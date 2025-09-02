export interface Player {
    id: string;
    name: string;
    drinksAssigned: number;
    isCurrentHolder: boolean;
}
export interface Challenge {
    id: string;
    text: string;
    category: ChallengeCategory;
    difficulty: ChallengeDifficulty;
    startingBid: number;
    tags: string[];
}
export interface Game {
    id: string;
    players: Player[];
    currentChallenge: Challenge | null;
    currentBid: number;
    gameState: GameState;
    roundNumber: number;
    createdAt: Date;
    updatedAt: Date;
}
export interface GameSession {
    id: string;
    gameId: string;
    currentPlayerId: string | null;
    bidHistory: BidHistory[];
    challengeHistory: ChallengeHistory[];
    startTime: Date;
    lastActivity: Date;
}
export interface BidHistory {
    id: string;
    playerId: string;
    playerName: string;
    bidAmount: number;
    timestamp: Date;
    action: BidAction;
}
export interface ChallengeHistory {
    id: string;
    challengeId: string;
    challengeText: string;
    finalBid: number;
    winnerId: string;
    winnerName: string;
    timestamp: Date;
}
export declare enum ChallengeCategory {
    DARE = "dare",
    QUESTION = "question",
    CREATIVE = "creative",
    PHYSICAL = "physical",
    SOCIAL = "social"
}
export declare enum ChallengeDifficulty {
    EASY = "easy",
    MEDIUM = "medium",
    HARD = "hard",
    EXTREME = "extreme"
}
export declare enum GameState {
    WAITING = "waiting",
    CHALLENGE_DISPLAY = "challenge_display",
    BIDDING = "bidding",
    BID_ACCEPTED = "bid_accepted",
    DRINK_ASSIGNMENT = "drink_assignment",
    ROUND_COMPLETE = "round_complete",
    GAME_OVER = "game_over"
}
export declare enum BidAction {
    BID = "bid",
    ACCEPT = "accept",
    PASS = "pass"
}
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
    timestamp: string;
}
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
export interface CreateGameRequest {
    playerNames: string[];
    maxPlayers?: number;
}
export interface JoinGameRequest {
    gameId: string;
    playerName: string;
}
export interface PlaceBidRequest {
    gameId: string;
    playerId: string;
    bidAmount: number;
}
export interface AcceptBidRequest {
    gameId: string;
    playerId: string;
}
export interface AssignDrinksRequest {
    gameId: string;
    assignments: DrinkAssignment[];
}
export interface DrinkAssignment {
    targetPlayerId: string;
    drinkCount: number;
    reason?: string;
}
export type GameUpdate = Partial<Game>;
export type ChallengeUpdate = Partial<Challenge>;
export type PlayerUpdate = Partial<Player>;
//# sourceMappingURL=index.d.ts.map