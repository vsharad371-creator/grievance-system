# 🎓 Student Grievance Management System — Complete Guide

---

## 📁 FOLDER STRUCTURE

```
grievance-system/
├── backend/
│   ├── config/
│   │   └── db.js              ← MongoDB connection
│   ├── models/
│   │   ├── Student.js         ← Student schema
│   │   └── Grievance.js       ← Grievance schema
│   ├── controllers/
│   │   ├── authController.js  ← register/login logic
│   │   └── grievanceController.js ← CRUD logic
│   ├── routes/
│   │   ├── authRoutes.js      ← /api/register, /api/login
│   │   └── grievanceRoutes.js ← /api/grievances
│   ├── middleware/
│   │   └── authMiddleware.js  ← JWT protection
│   ├── .env                   ← environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js              ← main entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── PrivateRoute.jsx
    │   ├── pages/
    │   │   ├── Register.jsx
    │   │   ├── Login.jsx
    │   │   └── Dashboard.jsx
    │   ├── utils/
    │   │   └── api.js         ← axios instance with JWT interceptor
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

---

## 🚀 HOW TO RUN (Step by Step)

### ✅ Prerequisites (Install These First)
1. **Node.js** → https://nodejs.org (Download LTS version)
2. **VS Code** → https://code.visualstudio.com
3. **Git** → https://git-scm.com
4. **Postman** → https://postman.com (for API testing)

---

### 🔧 STEP 1: Run the Backend

Open **Terminal / Command Prompt** and run these commands one by one:

```bash
# 1. Go to backend folder
cd grievance-system/backend

# 2. Install all packages
npm install

# 3. Start the backend server
npm run dev
```

✅ You should see:
```
✅ MongoDB Connected Successfully
🚀 Server running on http://localhost:5000
```

> If you don't have nodemon, run: `npm install -g nodemon`
> Or just use: `node server.js` instead of `npm run dev`

---

### 🎨 STEP 2: Run the Frontend

Open a **new terminal** (keep backend running) and run:

```bash
# 1. Go to frontend folder
cd grievance-system/frontend

# 2. Install all packages
npm install

# 3. Start React app
npm start
```

✅ Browser will auto-open: `http://localhost:3000`

---

### 🔁 Summary: Run Both at Same Time

| Terminal | Command | URL |
|----------|---------|-----|
| Terminal 1 | `cd backend && npm run dev` | http://localhost:5000 |
| Terminal 2 | `cd frontend && npm start` | http://localhost:3000 |

---

## 🌐 ALL API ENDPOINTS

| Method | URL | Auth Required | Description |
|--------|-----|---------------|-------------|
| POST | `/api/register` | ❌ No | Register student |
| POST | `/api/login` | ❌ No | Login student |
| POST | `/api/grievances` | ✅ Yes | Create grievance |
| GET | `/api/grievances` | ✅ Yes | Get all grievances |
| GET | `/api/grievances/:id` | ✅ Yes | Get single grievance |
| PUT | `/api/grievances/:id` | ✅ Yes | Update grievance |
| DELETE | `/api/grievances/:id` | ✅ Yes | Delete grievance |
| GET | `/api/grievances/search?title=xyz` | ✅ Yes | Search grievances |

---

## 📬 POSTMAN TESTING STEPS

### Step 1: Register a Student

- **Method:** POST
- **URL:** `http://localhost:5000/api/register`
- **Body (JSON):**
```json
{
  "name": "Ravi Kumar",
  "email": "ravi@example.com",
  "password": "ravi123"
}
```
- **Expected Response:**
```json
{
  "message": "Registration successful!",
  "student": { "id": "...", "name": "Ravi Kumar", "email": "ravi@example.com" }
}
```

---

### Step 2: Login

- **Method:** POST
- **URL:** `http://localhost:5000/api/login`
- **Body (JSON):**
```json
{
  "email": "ravi@example.com",
  "password": "ravi123"
}
```
- **Expected Response:**
```json
{
  "message": "Login successful!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

> 📋 **COPY THE TOKEN** — you need it for all grievance APIs!

---

### Step 3: Add JWT Token in Postman

For all grievance requests:
1. Click **Headers** tab
2. Add: `Authorization` = `Bearer YOUR_TOKEN_HERE`

OR use **Authorization** tab → Type: **Bearer Token** → paste token

---

### Step 4: Create a Grievance

- **Method:** POST
- **URL:** `http://localhost:5000/api/grievances`
- **Headers:** `Authorization: Bearer <token>`
- **Body (JSON):**
```json
{
  "title": "WiFi not working in hostel",
  "description": "The hostel WiFi has been down for 3 days.",
  "category": "Hostel"
}
```

---

### Step 5: Get All Grievances

- **Method:** GET
- **URL:** `http://localhost:5000/api/grievances`
- **Headers:** `Authorization: Bearer <token>`

---

### Step 6: Search Grievance

- **Method:** GET
- **URL:** `http://localhost:5000/api/grievances/search?title=wifi`
- **Headers:** `Authorization: Bearer <token>`

---

### Step 7: Update Grievance

- **Method:** PUT
- **URL:** `http://localhost:5000/api/grievances/<grievance_id>`
- **Headers:** `Authorization: Bearer <token>`
- **Body (JSON):**
```json
{
  "status": "Resolved"
}
```

---

### Step 8: Delete Grievance

- **Method:** DELETE
- **URL:** `http://localhost:5000/api/grievances/<grievance_id>`
- **Headers:** `Authorization: Bearer <token>`

---

### ⚠️ Error Testing

**Wrong password:**
```json
{ "message": "Invalid email or password." }
```

**Duplicate email:**
```json
{ "message": "Email already registered." }
```

**No token / wrong token:**
```json
{ "message": "Access denied. No token provided." }
```

---

## 📸 SCREENSHOTS TO TAKE (For Exam PDF)

Take these screenshots in order:

| # | What to Screenshot | Where |
|---|-------------------|-------|
| 1 | Backend terminal showing "MongoDB Connected" | Terminal |
| 2 | Frontend running at localhost:3000 | Browser |
| 3 | Register page | Browser |
| 4 | Postman - Register API (request + response) | Postman |
| 5 | Postman - Login API (showing token in response) | Postman |
| 6 | Postman - Create Grievance (with Bearer token) | Postman |
| 7 | Postman - GET All Grievances response | Postman |
| 8 | Postman - Search Grievance | Postman |
| 9 | Login page in browser | Browser |
| 10 | Dashboard after login | Browser |
| 11 | Add Grievance form filled | Browser |
| 12 | Grievance card showing in list | Browser |
| 13 | Edit grievance form | Browser |
| 14 | MongoDB Atlas → grievanceDB → collections | MongoDB Atlas |
| 15 | students collection showing hashed password | MongoDB Atlas |

---

## ☁️ DEPLOYMENT (Step by Step)

### STEP 1: Push to GitHub

```bash
# In the main grievance-system folder
git init
git add .
git commit -m "Student Grievance Management System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/grievance-system.git
git push -u origin main
```

---

### STEP 2: Deploy Backend on Render

1. Go to **https://render.com** → Sign up / Login
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repo
4. Settings:
   - **Name:** `grievance-backend`
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
5. Click **"Add Environment Variable"**:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = `mySuperSecretKey123`
   - `PORT` = `5000`
6. Click **"Create Web Service"**
7. Wait 2-3 minutes → you get a URL like: `https://grievance-backend.onrender.com`

---

### STEP 3: Update Frontend API URL

Edit `frontend/src/utils/api.js`:
```js
// Change this line:
baseURL: "http://localhost:5000/api",

// To your Render backend URL:
baseURL: "https://grievance-backend.onrender.com/api",
```

Commit and push the change.

---

### STEP 4: Deploy Frontend on Render

1. Click **"New +"** → **"Static Site"**
2. Connect same GitHub repo
3. Settings:
   - **Name:** `grievance-frontend`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `build`
4. Click **"Create Static Site"**
5. Wait 3-5 minutes → you get a URL like: `https://grievance-frontend.onrender.com`

---

## 🔑 KEY CONCEPTS EXPLAINED

| Concept | What it does |
|---------|-------------|
| **bcryptjs** | Hashes (encrypts) passwords before saving to DB |
| **JWT** | Creates a token after login — like a "pass" to access protected routes |
| **Mongoose** | Makes it easy to work with MongoDB in Node.js |
| **React Router** | Handles navigation between pages |
| **Axios** | Makes HTTP requests from React to the backend |
| **localStorage** | Saves the JWT token in the browser |
| **PrivateRoute** | Protects pages — redirects to login if not logged in |
| **CORS** | Allows the frontend (port 3000) to talk to backend (port 5000) |

---

## ❓ COMMON ERRORS & FIXES

| Error | Fix |
|-------|-----|
| `Cannot connect to MongoDB` | Check your MONGO_URI in .env, allow all IPs in Atlas (0.0.0.0/0) |
| `npm not recognized` | Install Node.js from nodejs.org |
| `CORS error in browser` | Make sure `cors()` is in server.js |
| `401 Unauthorized` | Token missing or expired. Login again |
| `Port already in use` | Kill the process or change PORT in .env |
| `Module not found` | Run `npm install` in that folder |

---

*Built with ❤️ using Node.js + Express + MongoDB + React*
