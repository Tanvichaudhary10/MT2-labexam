# MT2-LABEXAM

## Project Title
College Event Registration Application

## Technology Used
- Node.js
- Express.js
- MongoDB
- JavaScript (ES6)

## Project Description
This project is developed for the Full Stack Development
MT2 Lab Examination.

It allows users to:
- View college events
- View event rules
- Add new events
- Update event details
- Delete events
- Register students for events
- Manage event records using MongoDB

## Project Structure

MT2-LABEXAM/
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
├── expressApp.js
├── events.mongodb.js
└── screenshots/

## Installation

1. Install Node.js.
2. Create the project folder.
3. Open the terminal in the project folder.
4. Run:

   npm install

## Run Express Server

node expressApp.js

Server URL:
http://localhost:3000

## Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | / | Welcome page |
| GET | /rules | Event rules |
| GET | /events | Get all events |
| GET | /events/:id | Get event by ID |
| POST | /events | Add event |
| PUT | /events/:id | Update event |
| DELETE | /events/:id | Delete event |
| POST | /events/:id/register | Register student |

## MongoDB

Database Name: eventsDB
Collection Name: events

MongoDB queries are written in events.mongodb.js.

## Screenshots

Screenshots of the running application and MongoDB
outputs are stored in the screenshots folder.

## Author
Student of Full Stack Development