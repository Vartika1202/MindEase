# MindEase


<p align="center">
  <img src="images/title_screen.JPG" width="600"/>
</p>


MindEase is a full-stack mental wellness platform that connects users with resources, forums, and a supportive AI chatbot. It is built with a modern tech stack for both frontend and backend development.


## Features


- User authentication with JWT
- Profile management (including profile images)
- Discussion forums with posts and comments
- Resource listing and categorization
- Mental health chatbot powered by Ollama AI
- PostgreSQL database with SQLAlchemy ORM
- Responsive React frontend with Vite


<p align="center">
  <img src="images/all_features.JPG" width="600"/>
</p>


## Tech Stack


- **Backend:** FastAPI, SQLAlchemy, PostgreSQL, JWT  
- **Frontend:** React, Vite, Bootstrap, CSS  
- **AI Chatbot:** Ollama AI with custom model  
- **Authentication:** JWT tokens stored in localStorage  


---


## Getting Started


Follow these steps to get MindEase running locally.


### 1. Clone the Repository


```bash
git clone https://github.com/Vartika1202/MindEase.git
cd mindease_main
```


### 2. AI Chatbot Setup
MindEase includes a mental health chatbot powered by Ollama AI.

<p align="center">
  <img src="images/chat_feature.JPG" width="400"/>
</p>


[Download & install Ollama for your OS](https://ollama.com).
In cmd
Pull the base model used in the Modelfile (example: phi3:mini):
```bash
ollama pull phi3:mini
```


In the backend app/ folder, create the chatbot model:
```bash
cd backend/app
ollama create health-bot -f Modelfile
```


Run the chatbot locally: (mainly for testing)
```bash
ollama run health-bot
```


### 3. Backend Setup
Navigate to the backend folder:
```bash
cd backend
```


Create and activate a Python virtual environment:
Windows (PowerShell):
```bash
python -m venv venv
.\venv\Scripts\Activate.ps1
```


macOS / Linux:
```bash
python3 -m venv venv
source venv/bin/activate
```


Install backend dependencies:
```bash
pip install -r requirements.txt
```


Setup your PostgreSQL database.


Run the backend:
```bash
uvicorn app.main:app --reload
```


### 4. Frontend Setup

<p align="center">
  <img src="images/resources_feature.png" width="600"/>
</p>

Navigate to the frontend folder:
```bash
cd frontend
```


Install Node.js dependencies:
```bash
npm install
```


Run the frontend development server:
```bash
npm run dev
```


## Vision


MindEase aims to make mental wellness support more accessible through community interaction and AI-assisted guidance.


This project demonstrates full-stack architecture, authentication systems, API integration, and AI model usage in a real-world application.
