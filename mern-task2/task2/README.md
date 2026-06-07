# 📋 TaskFlow — MERN Todo App (Task 2)

A full-stack Todo application built with **MongoDB + Express + React**.

---

## 📁 Project Structure

```
task2/
├── backend/
│   ├── server.js        ← Express server (main file)
│   ├── Task.js          ← Mongoose model
│   ├── package.json
│   └── .env             ← ⚠ Apna MongoDB URI yahan daalo
└── frontend/
    └── todo-frontend.html  ← React-style frontend (browser mein open karo)
```

---

## 🚀 Setup Guide (Step by Step)

### Step 1 — MongoDB Atlas Setup

1. **https://cloud.mongodb.com** pe jao
2. Free account banao (ya login karo)
3. **"Create a New Project"** click karo → Name do → Create
4. **"Build a Database"** → **M0 Free Tier** select karo → Create
5. **Username & Password** set karo (yaad rakhna!)
6. **"Add IP Address"** → **"Allow Access from Anywhere"** (0.0.0.0/0) → Confirm
7. **"Connect"** button dabao → **"Drivers"** select karo
8. Connection string copy karo — kuch aisa dikhega:
   ```
   mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

---

### Step 2 — Backend Setup

```bash
# 1. Backend folder mein jao
cd backend

# 2. Dependencies install karo
npm install

# 3. .env file open karo aur MONGO_URI update karo
# .env file mein yeh line replace karo:
MONGO_URI=mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/tododb?retryWrites=true&w=majority
#          ^^^^^^   ^^^^^^^^^^  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
#          username  password   apna actual cluster URL

# 4. Server start karo
npm run dev
```

**Expected output:**
```
✅ MongoDB Atlas connected successfully
🚀 Server running at http://localhost:5000
📋 GET  http://localhost:5000/tasks
➕ POST http://localhost:5000/add
```

---

### Step 3 — Frontend Open Karo

`todo-frontend.html` ko browser mein open karo.

> **Note:** Backend server chal raha hona chahiye pehle!
> Agar nahi chal raha to frontend "Demo Mode" mein kaam karega.

---

## 🔌 API Routes

| Method | Route | Description |
|--------|-------|-------------|
| `GET`  | `/tasks` | Saare tasks fetch karo |
| `POST` | `/add`   | Naya task add karo |
| `PATCH`| `/tasks/:id/toggle` | Task complete/incomplete toggle |
| `DELETE`| `/tasks/:id` | Task delete karo |

---

## 🧪 Postman se Test Karo

**GET all tasks:**
```
GET http://localhost:5000/tasks
```

**POST add task:**
```
POST http://localhost:5000/add
Content-Type: application/json

{
  "text": "Mera pehla task"
}
```

**DELETE task:**
```
DELETE http://localhost:5000/tasks/<task_id_here>
```

---

## ⚙️ How It Works (Integration Flow)

```
[React Frontend]
      |
      | POST /add  { text: "Task..." }
      ↓
[Express Backend] → Mongoose → [MongoDB Atlas]
      |
      | GET /tasks  → Returns all tasks as JSON
      ↓
[React Frontend] → Renders task list
```

---

## 🎓 Skills Demonstrated

- ✅ React concepts (components, state, fetch/API calls)
- ✅ Express.js REST API routes (GET, POST, PATCH, DELETE)
- ✅ Mongoose schema & model
- ✅ MongoDB Atlas cloud database
- ✅ Full-stack MERN integration
- ✅ CORS handling
- ✅ Error handling (frontend + backend)
