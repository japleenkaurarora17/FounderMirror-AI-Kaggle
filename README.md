# 🚀 FounderMirror AI

> **The AI Co-founder That Thinks With You.**

FounderMirror AI is a multi-agent AI platform designed to help solo founders make smarter business decisions. Instead of relying on a single chatbot, FounderMirror AI simulates an executive team of specialized AI agents that collaborate, challenge assumptions, remember startup context, and generate structured strategic recommendations.

---

# 🌍 Problem Statement

Solo founders make hundreds of high-impact business decisions with limited access to experienced advisors or executive leadership.

Traditional AI assistants generate isolated responses without remembering business context, challenging assumptions, or evaluating multiple perspectives.

Founders need an AI system that thinks like an executive team—not just another chatbot.

---

# 💡 Solution

FounderMirror AI simulates an AI executive team using multiple specialized agents.

Instead of generating a single response, each AI agent contributes its own expertise before producing a final strategic recommendation.

The platform combines:

- 🤖 Multi-Agent Collaboration
- 🧠 Persistent Startup Memory
- 📖 Decision Journal
- 📊 Founder Dashboard
- 🎯 AI Decision Coach

This enables founders to receive balanced, context-aware, and explainable business guidance.

---

# ✨ Features

## 🤖 Multi-Agent Decision Intelligence

FounderMirror AI uses multiple specialized AI agents working together:

- 🧠 Planner Agent
- 💾 Memory Agent
- 🎯 Decision Coach
- ⚠️ Devil's Advocate
- 📈 Growth Coach
- 🎛️ Coordinator Agent

Each agent contributes a different perspective before the Coordinator generates the final recommendation.

---

## 📚 Startup Memory

Store your startup's:

- Business Name
- Industry
- Target Audience
- Products & Services
- Business Goals
- Current Challenges

The Memory Agent continuously references this information so recommendations remain personalized and context-aware.

---

## 📝 Decision Journal

Every decision is automatically documented with:

- Decision Statement
- Pros
- Cons
- Risks
- Final Recommendation
- Timestamp

This creates a searchable history of strategic decisions.

---

## 📊 Founder Dashboard

Monitor your startup through a modern dashboard featuring:

- Startup Profile
- AI Agent Status
- Recent Decisions
- KPI Cards
- Weekly Strategic Suggestions
- Quick Workspace Navigation

---

## 🔐 Demo Login

The application includes a demo experience:

- Landing Page
- Login Screen
- One-click Demo Login
- Protected Dashboard
- Logout Support

---

# 🖥️ Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Lucide React Icons

---

## Backend

- FastAPI
- Python

---

## Database

- SQLite
- SQLAlchemy

---

## AI

- Google Gemini API
- Multi-Agent Architecture

---

# 🏗️ System Architecture
image : <img width="1536" height="1024" alt="system architecture" src="https://github.com/user-attachments/assets/3bab1e7a-1b1b-4d22-8f69-bf04b9c28a40" />


```
                ┌─────────────────────┐
                │    Landing Page     │
                └──────────┬──────────┘
                           │
                    Login / Demo
                           │
                           ▼
                ┌─────────────────────┐
                │      Dashboard      │
                └──────────┬──────────┘
                           │
      ┌──────────────┬──────────────┬──────────────┐
      ▼              ▼              ▼              ▼
 Startup Memory  Decision Coach  Agent Workspace  Journal
                           │
                           ▼
                Multi-Agent Collaboration
                           │
      Planner → Memory → Decision → Growth
              ↓
        Devil's Advocate
              ↓
         Coordinator Agent
              ↓
     Final Strategic Recommendation
```

---

# 📂 Project Structure

```
FounderMirror-AI-Kaggle
│
├── backend
│   ├── agents
│   ├── database
│   ├── models
│   ├── routes
│   ├── services
│   ├── mcp
│   ├── prompts
│   ├── tools
│   └── main.py
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── assets
│   └── package.json
│
└── README.md
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/japleenkaurarora17/FounderMirror-AI-Kaggle.git

cd FounderMirror-AI-Kaggle
```

---

## Backend

```bash
cd backend

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend runs on

```
http://localhost:8000
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# 🎯 Demo Flow

1. Open Landing Page
2. Click **Try Demo**
3. Explore Dashboard
4. Configure Startup Memory
5. Run Decision Coach
6. Review Decision Journal
7. Logout

---

# 📸 Screenshots

- Landing Page
<img width="1912" height="902" alt="landing page 1 " src="https://github.com/user-attachments/assets/7c5f3919-9157-4037-a1fe-6959177b3d3d" />
<img width="1915" height="902" alt="landing page 2" src="https://github.com/user-attachments/assets/eb614b03-ea7c-4aae-9738-a6208bfbc291" />
<img width="1917" height="897" alt="landing page 4" src="https://github.com/user-attachments/assets/75a00404-94e0-42cb-8464-08687097d07e" />
<img width="1917" height="902" alt="landing page 3" src="https://github.com/user-attachments/assets/53bbeab3-2cc1-40ff-9018-c22969dba4b5" />

- Login
  <img width="1920" height="910" alt="login page" src="https://github.com/user-attachments/assets/cd326685-2dc3-4fc3-a132-7189489f1afb" />

- Dashboard
 <img width="1916" height="908" alt="dashboard 1" src="https://github.com/user-attachments/assets/29d733ff-0feb-4cb3-bae0-298fbc754e88" />
  <img width="1918" height="908" alt="dashboard 2" src="https://github.com/user-attachments/assets/010efbf4-f65f-43ea-9afe-df0b5f6b2854" />

- Startup Memory
  <img width="1914" height="903" alt="startupmemory" src="https://github.com/user-attachments/assets/65023980-6cb4-4ede-ab10-f5205ba81723" />

- Decision Coach
  <img width="1919" height="907" alt="decision coach" src="https://github.com/user-attachments/assets/4ff32878-1b13-4f11-89d8-d5273b83862e" />

- Decision Journal
  <img width="1920" height="898" alt="decision journal" src="https://github.com/user-attachments/assets/379bf270-ac5d-4b4a-8fd0-dd08f163ee00" />

- Agent Workspace
  <img width="1918" height="911" alt="agentworkspace" src="https://github.com/user-attachments/assets/e7c20b3a-0194-4d1a-8af2-8069b9362a94" />

---


# 🔮 Future Improvements

- JWT Authentication
- Multi-business Accounts
- Cloud Database
- Real-time Agent Streaming
- Voice-based Founder Assistant
- Team Collaboration
- AI Meeting Summaries
- Analytics Dashboard
- Deployment Support

---

# 👩‍💻 Developed By

**Japleen Kaur Arora**

FounderMirror AI was built as a multi-agent AI platform to empower solo founders with intelligent, context-aware decision support through collaborative AI reasoning.

---

# 📜 License

This project is created for educational and innovation purposes.

---

## ⭐ If you found this project interesting, consider giving it a star!
