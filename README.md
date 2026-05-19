# AI Resume Analyzer

AI Resume Analyzer is a full-stack web application that analyzes resumes against job descriptions and provides ATS score, skill matching, missing keyword detection, resume insights, downloadable reports, shareable results, and interview simulation.

## Features

- Resume upload and parsing
- ATS compatibility score
- Job description based skill matching
- Missing keyword detection
- Resume strengths and improvement suggestions
- PDF report download
- Shareable analysis report
- Interview question simulator
- Dynamic answer feedback
- Local fallback analysis when AI quota is unavailable

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios

### Backend
- Java
- Spring Boot
- Spring Data JPA
- MySQL
- Maven

### AI Integration
- Gemini API

## Project Structure

AI-RESUME-ANALYZER/
├── backend/
│   ├── src/
│   └── pom.xml
├── frontend/
│   ├── src/
│   └── package.json
├── .env.example
├── .gitignore
└── README.md

## Setup Instructions

### Backend

Set environment variables:

GEMINI_API_KEY=your_gemini_api_key
DB_USERNAME=root
DB_PASSWORD=your_mysql_password

Run backend:

cd backend
./mvnw spring-boot:run

For Windows:

cd backend
.\mvnw.cmd spring-boot:run

### Frontend

cd frontend
npm install
npm run dev

## Local URLs

Frontend:
http://localhost:5173

Backend:
http://localhost:8080

## Author

Kathirvel A
