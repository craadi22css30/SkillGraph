# SkillGraph

SkillGraph is a career intelligence application that connects a user's skills with relevant job opportunities using a graph database.

## Features

- User skill visualization
- Job recommendations based on skills
- Skill-based career opportunities
- Interactive career graph
- Job search and filtering
- Job details modal
- Skill opportunity details
- Neo4j graph database integration
- React frontend
- Node.js + Express backend

## Tech Stack

### Frontend
- React
- Vite
- CSS

### Backend
- Node.js
- Express.js

### Database
- Neo4j

## Architecture

React Frontend
        ↓
Express REST API
        ↓
Neo4j Graph Database

## API Endpoints

GET /api/jobs/skills/:userId

GET /api/jobs/recommendations/:userId

GET /api/jobs/skill-opportunities/:userId



Example

A user's skills are connected to jobs through Neo4j relationships:

User → HAS_SKILL → Skill → REQUIRED_FOR → Job → OFFERED_BY → Company

Related skills can also be discovered through:

Skill → RELATED_TO → Skill


### ⚠️ Important

`.env` ko **GitHub pe upload mat karna**.

Root ya backend `.gitignore` me ensure karo:

```gitignore
node_modules/
.env
.env.*
!.env.example

## How to Run

### Backend

```bash
cd backend
npm install
npm run dev
Backend runs on:

http://localhost:5000