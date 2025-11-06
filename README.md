# SlotSwapper

## Overview

SlotSwapper is a peer-to-peer time-slot scheduling web application built with the MERN stack (MongoDB, Express, React, Node.js). It allows users to mark their calendar events as "swappable" and exchange time slots with other users through an intuitive interface and secure JWT authentication.

### Design Highlights

- **JWT Authentication:** Stateless user authentication for security.
- **RESTful API:** CRUD actions for calendar events and swap requests.
- **React Context & Hooks:** Seamless state management and dynamic UI updates.
- **Monorepo Structure:** Both frontend and backend code managed within a single repository.

---

## Setup and Run Locally

### Prerequisites

- Node.js (v16 or higher)
- npm (latest recommended)
- MongoDB (local or Atlas cluster)
- Git

### Clone the Repo

git clone https://github.com/RiyaAgarwal0101/SlotSwapper.git

cd SlotSwapper

### Backend Setup

cd backend
npm install

Create .env file with MONGO_URI, JWT_SECRET, PORT variables

npm run dev



### Frontend Setup

In a new terminal:

cd frontend

npm install

npm run dev



Visit the URL shown (typically http://localhost:3000).

---

## API Endpoints

| Method | Endpoint                          | Description                          | Auth Required | Request Body                              |
|--------|---------------------------------|------------------------------------|---------------|-------------------------------------------|
| POST   | `/api/auth/signup`               | Registers a user                   | No            | `{ name, email, password }`               |
| POST   | `/api/auth/login`                | Logs in user                      | No            | `{ email, password }`                      |
| POST   | `/api/events`                   | Create an event                   | Yes           | `{ title, startTime, endTime }`           |
| GET    | `/api/events`                   | Get user's events                 | Yes           | -                                         |
| PATCH  | `/api/events/:id/status`        | Update event status               | Yes           | `{ status: BUSY|SWAPPABLE }`              |
| DELETE | `/api/events/:id`               | Delete event                     | Yes           | -                                         |
| GET    | `/api/swap/swappable-slots`     | View swappable slots by others   | Yes           | -                                         |
| POST   | `/api/swap/swap-request`        | Request to swap slots            | Yes           | `{ mySlotId, theirSlotId }`                |
| POST   | `/api/swap/swap-response/:id`   | Accept or reject swap requests   | Yes           | `{ accept: true|false }`                   |
| GET    | `/api/swap/requests/incoming`   | Get incoming swap requests       | Yes           | -                                         |
| GET    | `/api/swap/requests/outgoing`   | Get outgoing swap requests       | Yes           | -                                         |

---

## Assumptions & Challenges

- Users swap entire slots; partial swaps are not supported.
- JWT tokens require safe storage of secret keys.
- Atomicity in swapping event ownership and updating statuses was a critical challenge.
- Frontend uses React Context API for authentication state and dynamic updates.
- MongoDB Atlas SRV connection issues required fallback solutions during development.

---
