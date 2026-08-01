# 🚀 DevArchitect AI – Intelligent Backend Architecture & Development Platform

<p align="center">
  <img src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" alt="DevArchitect AI Banner" width="100%">
</p>

<p align="center">

![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express.js-Backend-black?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb)
![Redis](https://img.shields.io/badge/Redis-ioredis-DC382D?style=for-the-badge&logo=redis)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss)
![Google Gemini](https://img.shields.io/badge/Google-Gemini_AI-4285F4?style=for-the-badge&logo=google)

</p>

---

# 📖 Overview

**DevArchitect AI** is a modern AI-powered Full-Stack engineering workspace designed to help developers rapidly design backend architectures, generate production-ready boilerplate code, validate security mechanisms, visualize database schemas, and experiment with Redis and MongoDB—all from a beautiful interactive dashboard.

Instead of manually planning an application architecture, users simply describe their project and let **Google Gemini AI** generate a professional backend blueprint.

---

# ✨ Features

## 🤖 AI Architecture Generator

- Generate complete backend architecture
- Analyze project requirements
- Suggest scalable folder structures
- Recommend technologies
- Intelligent system planning

---

## ⚙️ Boilerplate Generator

Automatically creates production-ready backend code including:

- Express Routes
- Controllers
- Services
- Models
- Validators
- Middleware
- API Structure

---

## 🔒 Security Playground

Live demonstrations of backend security techniques:

- Password Hashing (bcryptjs)
- Request Validation
- XSS Protection
- Secure Input Sanitization

---

## 🗄 Database Visualization

Interactive MongoDB playground using Mongoose.

Features:

- Schema validation
- Entity visualization
- Relationship planning
- Document simulation

---

## ⚡ Redis Cache Playground

Test Redis operations directly inside the application.

Supports:

- SET
- GET
- Cache preview
- Key management

---

## 📊 API Explorer

Visual API endpoint table displaying:

- HTTP methods
- Routes
- Descriptions
- Expected payloads

---

## 📈 Interactive Monitoring Dashboard

Displays:

- Backend workflow
- Generation status
- AI responses
- System logs
- Architecture generation progress

---

## 🎨 Modern UI

- Responsive Layout
- Light/Dark Theme
- Animated Components
- Tailwind CSS v4
- React 19

---

# 🛠 Tech Stack

## Frontend

- React 19
- Vite
- Tailwind CSS v4
- Lucide React
- Motion
- Recharts

---

## Backend

- Node.js
- Express.js

---

## AI

- Google Gemini API

---

## Database

- MongoDB
- Mongoose

---

## Cache

- Redis
- ioredis

---

## Security

- bcryptjs
- express-validator
- xss-clean

---

## HTTP Client

- Axios

---

# 📂 Project Structure

```
DevArchitect-AI
│
├── src/
│   ├── components/
│   │      ApiTable.jsx
│   │      BoilerplateConsole.jsx
│   │      DbVisualizer.jsx
│   │      MonitoringConsole.jsx
│   │      RoadmapWizardModal.jsx
│   │
│   ├── App.jsx
│   ├── data.js
│   ├── index.css
│   └── main.jsx
│
├── Screeshots/
│
├── server.js
├── package.json
├── vite.config.js
└── README.md
```

---

# 🚀 API Endpoints

| Method | Endpoint | Description |
|----------|-------------------------------|---------------------------------------------|
| POST | `/api/project/generate` | Generate backend architecture |
| POST | `/api/project/generate-boilerplate` | Generate backend boilerplate |
| POST | `/api/auth/hash-preview` | Test password hashing |
| POST | `/api/db/mongodb-test` | Validate MongoDB schema |
| POST | `/api/cache/redis-test` | Test Redis cache |

---

# 📸 Application Screenshots

## 🤖 AI Roadmap Wizard

![](./Screeshots/AI%20roadmap%20wizard.png)

Interactive AI assistant that generates a complete backend roadmap and software architecture based on the user's project idea.

---

## 🤖 AI Engineering Assistant

![](./Screeshots/Ai%20agent%20helping%20you%20.png)

Built-in Gemini AI assistant capable of providing backend development guidance and project planning.

---

## 🌐 API Endpoint Explorer

![](./Screeshots/Backend%20endpoints%20tester.png)

Displays available backend endpoints with testing capabilities for validating requests and responses.

---

## 🔒 Security Testing

![](./Screeshots/Test%20hashing-validate%20mongoose%20.png)

Interactive playground demonstrating:

- bcrypt password hashing
- express-validator
- MongoDB schema validation

---

## 💻 Running Application

![](./Screeshots/Web%20app%20working%20perfectly1.png)

Main dashboard showing the AI-powered backend architecture platform in action.

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/devarchitect-ai.git
```

---

## Navigate

```bash
cd devarchitect-ai
```

---

## Install Dependencies

```bash
npm install
```

---

## Create Environment File

Create

```
.env
```

Example

```env
GEMINI_API_KEY=YOUR_API_KEY
```

---

## Start Development Server

```bash
npm run dev
```

---

## Production

```bash
npm run build
npm start
```

---

# 📦 Dependencies

Major packages used:

- React
- Express
- Google Gemini SDK
- Axios
- Mongoose
- ioredis
- bcryptjs
- express-validator
- xss-clean
- Recharts
- Motion
- Tailwind CSS

---

# 🔮 Future Improvements

- JWT Authentication
- Role-Based Access Control (RBAC)
- PostgreSQL Support
- Docker Deployment
- Kubernetes Support
- AI Chat Memory
- OpenAPI Documentation
- Swagger Integration
- CI/CD Pipeline
- Multi-Database Support

---

# 🌐 Deployment

The application can be deployed using:

| Platform | Purpose |
|------------|----------------|
| Vercel | Frontend Deployment |
| Render | Backend Deployment |
| Railway | Full Stack |
| Google Cloud Run | Container Deployment |
| Docker | Self-hosted |

---

# 📄 License

This project is licensed under the **MIT License**.

---

# 👨‍💻 Author

**Yassine Kalthoum**

Software Engineering Student

Backend Developer • AI Engineer • Network & Cybersecurity Enthusiast

---

<p align="center">

⭐ If you found this project useful, consider giving it a star!

</p>
