🧱 Architecture Overview

The system is composed of three main serverless components:

1. Frontend – Static Website (Cloud Storage)

HTML, CSS, and JavaScript hosted in a public Cloud Storage bucket
gs://notex-frontend-omega-ability-478000-h0

Automatically served over HTTPS from:

https://storage.googleapis.com/notex-frontend-omega-ability-478000-h0/index.html

2. Backend – REST API (Cloud Run)

Implemented using Node.js + Express

Deployed as a fully managed container on Cloud Run

Public URL:

https://notex-api-631855405905.us-central1.run.app


Endpoints:

GET / – API health check

GET /notes – list notes

POST /notes – create a note

DELETE /notes/:id – delete a note

3. Database – Firestore (Native)

Database ID: proyecto556

Collection: notes

Stores:

{
  "title": "...",
  "description": "...",
  "createdAt": "timestamp"
}

🗂️ Repository Structure
notex/
 ├── backend/
 │   ├── index.js
 │   ├── package.json
 ├── frontend/
 │   ├── index.html
 │   ├── styles.css
 │   └── app.js
 └── README.md

🚀 Deployment Summary
Backend Deployment (Cloud Run)
gcloud run deploy notex-api \
  --source=. \
  --region=us-central1 \
  --platform=managed \
  --allow-unauthenticated

Frontend Deployment (Cloud Storage)
gcloud storage cp . gs://notex-frontend-omega-ability-478000-h0 --recursive
gcloud storage buckets add-iam-policy-binding gs://notex-frontend-omega-ability-478000-h0 \
  --member=allUsers \
  --role=roles/storage.objectViewer

🔧 Technologies Used

Google Cloud Run

Google Cloud Storage

Firestore (Native)

Node.js + Express

HTML5 + CSS3 + Vanilla JavaScript

🎯 Objective

This project was developed as the final assignment for my GCP bootcamp, with the goal of building a fully serverless application using at least three Google Cloud services.

👤 Author

Horacio Paravicini Landivar
Project: NoteX – Serverless Notes Platform on GCP
GitHub: https://github.com/horaciop556
