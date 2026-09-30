# 🤖 Physical AI & Humanoid Robotics Textbook — early prototype

> **This is the early prototype.** The maintained version of this textbook — 5 modules, 16 chapters, and an AI tutor that answers from the book with cited sections — is **[physical-ai-textbook-speckit](https://github.com/asadullah48/physical-ai-textbook-speckit)**, live at **[asadullah48.github.io/physical-ai-textbook-speckit](https://asadullah48.github.io/physical-ai-textbook-speckit/)**. This repository is kept for history (Next.js + Chroma experiment) and is not updated.


An interactive educational platform for learning Physical AI, robotics, and embodied intelligence with AI-powered tutoring and real-time simulations.

## 🌐 Live Demo

The original Vercel preview of this prototype is no longer available. See the maintained version above.

## ✨ Features

### 📚 Interactive Learning
- **5 Comprehensive Modules** covering Physical AI fundamentals to advanced VLA systems
- **AI Tutor Chatbot** - Get instant answers to robotics questions
- **Smart Responses** - Tailored explanations for Physical AI topics

### 🧪 Interactive Lab
- **Forward Kinematics Visualizer** - Real-time 2-link robot arm simulation
- Adjustable joint angles with live end-effector position updates
- Visual feedback with color-coded joints and links

### 💡 Covered Topics
1. **Introduction to Physical AI** - Fundamentals and applications
2. **ROS 2 Fundamentals** - Nodes, topics, services, DDS
3. **Simulation Environments** - Gazebo, Isaac Sim
4. **NVIDIA Isaac Platform** - GPU-accelerated robotics
5. **Vision-Language-Action Systems** - RT-1, RT-2, PaLM-E

## 🛠️ Tech Stack

**Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS
**Backend:** FastAPI, Python 3.12

## 🚀 Quick Start
```bash
# Frontend
cd frontend
npm install && npm run dev

# Backend
cd backend
pip install -r requirements.txt
uvicorn src.api.main:app --reload
```

## 👨‍💻 Author

**Asadullah Shafique**
GitHub: [@asadullah48](https://github.com/asadullah48)

---

**Built for Panaversity Physical AI Hackathon** 🏆
