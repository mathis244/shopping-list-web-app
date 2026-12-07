# ฝากซื้อด้วย: Shopping List Web App

A full-stack web app where a group of friends keeps a shared list of things to buy for each other ("ฝากซื้อ"). Members can add items with a price, delete them, filter the list by person and price range, and add or remove members. Data is stored in MongoDB.

Built for **Activity 10 of the Computer Engineering Essentials course** (CEE 2025, Chulalongkorn University).

## Who wrote what

- **Starter code:** provided by the course. It set up the project structure, the Express server, the item model, creating and listing items, and the page layout. See the first commit.
- **Completed parts** (the course's TODOs), written with help from Claude, an AI assistant. See the second commit.
  - deleting an item
  - filtering items by member and price range, with the filtering done in the MongoDB query
  - the member model, plus the API and page logic to add, list and remove members, so members come from the database instead of a fixed list in the code
  - two small bug fixes: resetting the filter dropdown, and the server's error handler

## Tech

- **Frontend:** HTML, CSS, JavaScript (ES modules, `fetch`), served by Express
- **Backend:** Node.js, Express 5, Mongoose
- **Database:** MongoDB (e.g. MongoDB Atlas)

## API

| Method | Path | What it does |
|---|---|---|
| GET | `/items` | List all items |
| POST | `/items` | Add an item `{ item, name, price }` |
| POST | `/items/filter` | Filter items `{ name, lowerPrice, upperPrice }` (`name` = `ทั้งหมด` for everyone) |
| DELETE | `/items/:id` | Delete an item |
| GET | `/members` | List members |
| POST | `/members` | Add a member `{ name }` |
| DELETE | `/members/:id` | Remove a member |

## Running it locally

You need Node.js and a MongoDB database (a free MongoDB Atlas cluster works).

```bash
# 1. Backend (port 3222)
cd backend
cp .env.template .env        # then put your MongoDB connection string in .env
npm install
npm start

# 2. Frontend (port 3221), in a second terminal
cd frontend
npm install
node server.js
```

Open http://localhost:3221. If the backend runs on another machine, change `BACKEND_URL` in `frontend/public/scripts/config.js`.

Never commit your `.env` file: it holds your database password, and `.gitignore` already excludes it.
