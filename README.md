# week 11 - Community Hub (Express + MongoDB + Mongoose)

## Setup
1) Create a MongoDB Atlas cluster (optional) or run local MongoDB.
2) Copy env:
   - `copy .env.example .env`
3) Configure `MONGODB_URI` and `JWT_SECRET` in `.env`.

## Run
- Dev: `npm run dev`
- Prod: `npm start`

## Endpoints
- `GET /health`

Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

Posts
- `GET /api/posts`
- `GET /api/posts/:id`
- `POST /api/posts` (auth)
- `PUT /api/posts/:id` (auth)
- `DELETE /api/posts/:id` (auth)
- `POST /api/posts/:id/like` (auth)
- `DELETE /api/posts/:id/force` (admin)

Comments
- `GET /api/posts/:postId/comments`
- `POST /api/posts/:postId/comments` (auth)
- `DELETE /api/posts/:postId/comments/:commentId` (auth)

Users
- `GET /api/users/me` (auth)
- `PUT /api/users/me` (auth)
- `GET /api/users/:id/posts` (auth)

