# InterviewIQ

InterviewIQ is a full-stack AI mock interview platform built with the MERN stack. It helps users practice interviews with AI-generated questions, upload resumes for analysis, receive answer feedback, track interview history, and unlock premium interview sessions through a credit-based payment system.

## Features

- Google authentication using Firebase
- JWT and cookie-based user sessions
- Resume PDF upload and analysis
- AI-generated mock interview questions
- Timed interview flow with answer evaluation
- Final performance report with scores and feedback
- Interview history tracking
- Credit-based access system
- Razorpay payment integration

## Tech Stack

### Frontend

- React.js
- Vite
- Redux Toolkit
- Tailwind CSS
- React Router
- Axios
- Firebase Authentication
- Recharts
- Motion

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Multer
- PDF.js
- Razorpay

### External Services

- Firebase Auth
- OpenRouter API
- Razorpay

## Project Structure

```text
interviewIQ/
├── client/   # React frontend
├── server/   # Express backend
└── README.md
```

## Core Modules

- Authentication: Google sign-in and session management
- Interview Setup: role, experience, mode, and resume-based interview creation
- AI Interview Engine: question generation, answer review, scoring, and feedback
- Reports: final score summary and interview history
- Payments: buy credits and unlock more interview sessions

## Environment Variables

Create a `.env` file inside `server/`:

```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLIENT_URLS=http://localhost:5173,https://your-frontend-domain
NODE_ENV=development
```

Create a `.env` file inside `client/`:

```env
VITE_FIREBASE_APIKEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd interviewIQ
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

```bash
cd ../server
npm install
```

## Running Locally

### Start the backend

```bash
cd server
npm run dev
```

### Start the frontend

```bash
cd client
npm run dev
```

By default, the frontend currently calls:

```js
http://localhost:8000
```

If you deploy the backend or change the port, update `ServerUrl` in `client/src/App.jsx`.

## Available Routes

### Frontend Pages

- `/` - Home page
- `/auth` - Sign in page
- `/interview` - Interview setup and interview flow
- `/history` - Previous interviews
- `/pricing` - Credit purchase page
- `/report/:id` - Interview performance report

### Backend API

#### Auth

- `POST /api/auth/google`
- `GET /api/auth/logout`

#### User

- `GET /api/user/current-user`

#### Interview

- `POST /api/interview/resume`
- `POST /api/interview/generate-questions`
- `POST /api/interview/submit-answer`
- `POST /api/interview/finish`
- `GET /api/interview/get-interview`
- `GET /api/interview/report/:id`

#### Payment

- `POST /api/payment/order`
- `POST /api/payment/verify`

## How It Works

1. The user signs in with Google.
2. The app creates a session using JWT stored in cookies.
3. The user selects role, experience, and interview type.
4. The user can upload a resume PDF for AI-based extraction of skills and projects.
5. The backend generates interview questions using AI.
6. The user answers timed questions.
7. The backend evaluates answers and generates feedback.
8. The app shows a final report and saves interview history.

## Deployment Notes

- Deploy the frontend and backend separately
- Configure CORS properly on the backend
- In production, cookie settings should use:
  - `httpOnly: true`
  - `secure: true`
  - `sameSite: "none"`
- Make sure frontend and backend domains are added correctly in allowed origins
- Re-login after changing production cookie settings
