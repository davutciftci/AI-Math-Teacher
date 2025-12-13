# AI Math Teacher API

This project is a **RESTful Backend API** that allows users to ask mathematics questions to an **AI acting like a Math Teacher**, while storing both questions and answers in a database.

The project is designed to practice and demonstrate:

* Authentication (JWT)
* Prisma ORM
* SQLite
* Google Gemini AI
* Express.js

using modern backend technologies.

---

## 🚀 Features

* User registration and login system (JWT Authentication)
* Authorized users can ask questions to an AI
* AI-generated answers are stored in the database
* Retrieve question history for each user
* AI responds in a clear, step-by-step math-teacher style

---

## 🛠️ Technologies Used

* **Node.js**
* **Express.js**
* **Prisma ORM**
* **SQLite**
* **Google Gemini API**
* **JWT (jsonwebtoken)**
* **bcrypt**
* **cors**

---

## 📁 Project Structure

```
math-teacher-api
│
├─ prisma
│  └─ schema.prisma
│
├─ src
│  └─ index.js
│
├─ .env.example
├─ .gitignore
├─ package.json
└─ README.md
```

---

## 🔐 Environment Variables

Real secrets **must never** be committed to GitHub.

`.env.example`:

```
DATABASE_URL=file:./dev.db
JWT_SECRET=YOUR_JWT_SECRET
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
PORT=3000
```

Create a `.env` file and provide real values.

---

## 🧱 Prisma & Database Setup

```bash
npx prisma migrate dev --name init
```

or:

```bash
npx prisma db push
```

SQLite database will be created automatically.

---

## ▶️ Running the Application

```bash
npm install
npm run dev
```

The server runs by default at:

```
http://localhost:3000
```

---

## 📌 API Endpoints

### 🔑 Authentication

#### Register User

```
POST /register
```

Body:

```json
{
  "name": "Ali",
  "email": "ali@mail.com",
  "password": "123456"
}
```

---

#### Login User

```
POST /login
```

Body:

```json
{
  "email": "ali@mail.com",
  "password": "123456"
}
```

Response:

```json
{
  "token": "JWT_TOKEN"
}
```

---

### 🤖 AI Endpoint

#### Ask the AI a Question

```
POST /ask
```

Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

Body:

```json
{
  "question": "Solve the equation 2x + 5 = 15"
}
```

Response:

```json
{
  "status": "success",
  "comment": "Step-by-step explanation..."
}
```

---

### 📚 User Question History

```
GET /history
```

Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

---

## 🧠 AI Behavior

The AI operates using the following prompt logic:

> *"You are a helpful math tutor. Answer step by step and explain clearly."*

This ensures that answers are:

* Educational
* Clear
* Step-by-step

---

## ⚠️ Security Notes

* `.env` file is included in `.gitignore`
* API keys are never committed to GitHub
* JWT protects sensitive endpoints
* Foreign key integrity is enforced by Prisma

---

## 🎯 Future Improvements

* Refresh token implementation
* Rate limiting (prevent AI abuse)
* Admin dashboard
* Frontend (React / Next.js)
* Per-user AI usage quota

---

## 👤 Developer

**Davut Çiftçi**

* GitHub: [https://github.com/davutciftci](https://github.com/davutciftci)

---

## 📄 License

This project was developed for educational purposes.
