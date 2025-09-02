# 🎮 Bidder API Documentation

Comprehensive API documentation for the Bidder drinking game backend server.

## 📋 Table of Contents

- [Base URL](#base-url)
- [Authentication](#authentication)
- [Response Format](#response-format)
- [Error Handling](#error-handling)
- [Rate Limiting](#rate-limiting)
- [Game Endpoints](#game-endpoints)
- [Challenge Endpoints](#challenge-endpoints)
- [Data Models](#data-models)
- [Examples](#examples)

## 🌐 Base URL

```
Development: http://localhost:3000
Production: https://your-domain.com
```

## 🔐 Authentication

Currently, the API is public and doesn't require authentication. In production, consider implementing:
- JWT tokens
- API keys
- User sessions

## 📤 Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional success message",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error description",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": [ ... ],
  "timestamp": "2024-01-01T00:00:00.000Z",
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

## ❌ Error Handling

The API uses standard HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## 🚦 Rate Limiting

- **Limit**: 100 requests per 15 minutes per IP
- **Headers**: Rate limit information included in response headers
- **Exceeded**: Returns 429 status with error message

## 🎮 Game Endpoints

### Create Game
```http
POST /api/game
```

**Request Body:**
```json
{
  "playerNames": ["Alice", "Bob", "Charlie"],
  "maxPlayers": 8
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "game_123",
    "players": [...],
    "currentChallenge": {...},
    "currentBid": 2,
    "gameState": "challenge_display",
    "roundNumber": 1,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  "message": "Game created successfully"
}
```

### Get All Games
```http
GET /api/game
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "game_123",
      "players": [...],
      "currentChallenge": {...},
      "currentBid": 2,
      "gameState": "challenge_display",
      "roundNumber": 1
    }
  ]
}
```

### Get Game by ID
```http
GET /api/game/:gameId
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "game_123",
    "players": [...],
    "currentChallenge": {...},
    "currentBid": 2,
    "gameState": "challenge_display",
    "roundNumber": 1
  }
}
```

### Place Bid
```http
POST /api/game/bid
```

**Request Body:**
```json
{
  "gameId": "game_123",
  "playerId": "player_456",
  "bidAmount": 3
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "game_123",
    "currentBid": 3,
    "gameState": "bidding"
  },
  "message": "Bid placed successfully"
}
```

### Accept Bid
```http
POST /api/game/accept
```

**Request Body:**
```json
{
  "gameId": "game_123",
  "playerId": "player_456"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "game_123",
    "gameState": "bid_accepted",
    "players": [...]
  },
  "message": "Bid accepted successfully"
}
```

### Assign Drinks
```http
POST /api/game/assign-drinks
```

**Request Body:**
```json
{
  "gameId": "game_123",
  "assignments": [
    {
      "targetPlayerId": "player_789",
      "drinkCount": 2,
      "reason": "Lost the bet"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "game_123",
    "gameState": "round_complete",
    "players": [...]
  },
  "message": "Drinks assigned successfully"
}
```

### Start Next Round
```http
POST /api/game/:gameId/next-round
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "game_123",
    "currentChallenge": {...},
    "currentBid": 3,
    "gameState": "challenge_display",
    "roundNumber": 2
  },
  "message": "Next round started successfully"
}
```

### End Game
```http
POST /api/game/:gameId/end
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "game_123",
    "gameState": "game_over"
  },
  "message": "Game ended successfully"
}
```

### Get Game Statistics
```http
GET /api/game/:gameId/stats
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalPlayers": 3,
    "currentRound": 2,
    "gameState": "challenge_display",
    "currentBid": 3,
    "totalDrinksAssigned": 5,
    "playerStats": [
      {
        "name": "Alice",
        "drinksAssigned": 2,
        "isCurrentHolder": true
      }
    ]
  }
}
```

## 🎯 Challenge Endpoints

### Get All Challenges
```http
GET /api/challenges?category=dare&difficulty=medium&limit=10&page=1
```

**Query Parameters:**
- `category` - Filter by challenge category
- `difficulty` - Filter by challenge difficulty
- `limit` - Number of challenges per page (default: 50)
- `page` - Page number (default: 1)

**Response:**
```json
{
  "success": true,
  "data": {
    "challenges": [...],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "totalPages": 3
    }
  }
}
```

### Get Random Challenge
```http
GET /api/challenges/random?category=dare&difficulty=hard
```

**Query Parameters:**
- `category` - Filter by challenge category
- `difficulty` - Filter by challenge difficulty

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "challenge_123",
    "text": "Call your boss and tell them you're quitting",
    "category": "social",
    "difficulty": "extreme",
    "startingBid": 5,
    "tags": ["phone", "boss", "extreme"]
  }
}
```

### Get Challenge Categories
```http
GET /api/challenges/categories
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "value": "dare",
      "label": "Dare",
      "count": 15
    },
    {
      "value": "question",
      "label": "Question",
      "count": 20
    }
  ]
}
```

### Get Challenge Difficulties
```http
GET /api/challenges/difficulties
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "value": "easy",
      "label": "Easy",
      "count": 10
    },
    {
      "value": "medium",
      "label": "Medium",
      "count": 15
    }
  ]
}
```

### Search Challenges
```http
GET /api/challenges/search?q=phone&limit=5
```

**Query Parameters:**
- `q` - Search query (required)
- `limit` - Maximum number of results (default: 20)

**Response:**
```json
{
  "success": true,
  "data": {
    "challenges": [...],
    "total": 8,
    "query": "phone"
  }
}
```

### Get Challenge Statistics
```http
GET /api/challenges/stats
```

**Response:**
```json
{
  "success": true,
  "data": {
    "total": 50,
    "byCategory": [
      {
        "category": "dare",
        "count": 15
      }
    ],
    "byDifficulty": [
      {
        "difficulty": "easy",
        "count": 10
      }
    ],
    "averageStartingBid": 2.5,
    "tags": ["phone", "social", "creative", "physical"]
  }
}
```

## 📊 Data Models

### Player
```typescript
interface Player {
  id: string;
  name: string;
  drinksAssigned: number;
  isCurrentHolder: boolean;
}
```

### Challenge
```typescript
interface Challenge {
  id: string;
  text: string;
  category: ChallengeCategory;
  difficulty: ChallengeDifficulty;
  startingBid: number;
  tags: string[];
}
```

### Game
```typescript
interface Game {
  id: string;
  players: Player[];
  currentChallenge: Challenge | null;
  currentBid: number;
  gameState: GameState;
  roundNumber: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### Enums
```typescript
enum ChallengeCategory {
  DARE = 'dare',
  QUESTION = 'question',
  CREATIVE = 'creative',
  PHYSICAL = 'physical',
  SOCIAL = 'social'
}

enum ChallengeDifficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
  EXTREME = 'extreme'
}

enum GameState {
  WAITING = 'waiting',
  CHALLENGE_DISPLAY = 'challenge_display',
  BIDDING = 'bidding',
  BID_ACCEPTED = 'bid_accepted',
  DRINK_ASSIGNMENT = 'drink_assignment',
  ROUND_COMPLETE = 'round_complete',
  GAME_OVER = 'game_over'
}
```

## 💡 Examples

### Complete Game Flow

1. **Create Game**
```bash
curl -X POST http://localhost:3000/api/game \
  -H "Content-Type: application/json" \
  -d '{
    "playerNames": ["Alice", "Bob", "Charlie"]
  }'
```

2. **Place Bid**
```bash
curl -X POST http://localhost:3000/api/game/bid \
  -H "Content-Type: application/json" \
  -d '{
    "gameId": "game_123",
    "playerId": "player_456",
    "bidAmount": 3
  }'
```

3. **Accept Bid**
```bash
curl -X POST http://localhost:3000/api/game/accept \
  -H "Content-Type: application/json" \
  -d '{
    "gameId": "game_123",
    "playerId": "player_789"
  }'
```

4. **Assign Drinks**
```bash
curl -X POST http://localhost:3000/api/game/assign-drinks \
  -H "Content-Type: application/json" \
  -d '{
    "gameId": "game_123",
    "assignments": [
      {
        "targetPlayerId": "player_456",
        "drinkCount": 2,
        "reason": "Lost the bet"
      }
    ]
  }'
```

5. **Start Next Round**
```bash
curl -X POST http://localhost:3000/api/game/game_123/next-round
```

### Get Random Challenge
```bash
curl "http://localhost:3000/api/challenges/random?category=dare&difficulty=medium"
```

### Search Challenges
```bash
curl "http://localhost:3000/api/challenges/search?q=phone&limit=5"
```

## 🔧 Development

### Running the Server
```bash
# Development
npm run dev

# Production
npm run build
npm start
```

### Environment Variables
Create a `.env` file:
```env
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:19006
```

## 📝 Notes

- All timestamps are in ISO 8601 format
- IDs are auto-generated strings
- The API is stateless and uses in-memory storage (replace with database in production)
- CORS is enabled for frontend development
- All endpoints are public (no authentication required)

## 🚀 Future Enhancements

- Database integration (PostgreSQL, MongoDB)
- User authentication and authorization
- Real-time updates with WebSockets
- Game history and analytics
- Custom challenge creation
- Multi-language support
- Mobile push notifications
