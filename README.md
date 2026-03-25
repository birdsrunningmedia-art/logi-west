# 🚚 Logistics Management Platform

A modern logistics management web application built for managing assets, tracking maintenance, and providing operational insights for a logistics company.

## 🧰 Tech Stack

- **Frontend:** Next.js  
- **Styling:** Tailwind CSS  
- **Backend:** Minimal API routes (Next.js)  
- **Database ORM:** Drizzle ORM  

## 📦 Features

- Asset management (e.g., trucks, equipment)
- Maintenance tracking and status updates
- Database querying using Drizzle ORM
- Responsive UI for desktop and mobile
- Clean and scalable component structure

## ⚙️ Architecture Overview

This project follows a simple and efficient architecture:

- **Frontend (Next.js App Router):**
  - Handles UI rendering and client-side interactions  
- **Backend (API Routes):**
  - Lightweight endpoints for fetching and managing data  
- **Database Layer (Drizzle ORM):**
  - Type-safe queries for assets and maintenance records  

## 🗄️ Database

The application uses Drizzle ORM to interact with the database, focusing on:

- **Assets Table**
  - Stores logistics assets (e.g., trucks, equipment)  

- **Maintenance Table**
  - Tracks maintenance status and history for each asset  

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/logistics-app.git
cd logistics-app