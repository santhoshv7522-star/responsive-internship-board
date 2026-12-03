# Internship Board API

## Project Overview
A REST API for managing internship records using Node.js, Express.js, and SQLite.

## Technologies Used
- Node.js
- Express.js
- SQLite
- JavaScript

## Features
- Create internship records
- View all internships
- View internship by ID
- Update internship details
- Delete internship records
- Input validation
- Error handling

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/internships | Get all internships |
| GET | /api/internships/:id | Get internship by ID |
| POST | /api/internships | Create internship |
| PUT | /api/internships/:id | Update internship |
| DELETE | /api/internships/:id | Delete internship |

## How to Run

1. Open the backend folder.
2. Install dependencies using `npm install`.
3. Start the server using `node server.js`.
4. Open http://localhost:3000.

## Database
SQLite is used to store internship records persistently.