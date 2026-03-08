## SnapErase – AI Background Remover SaaS

SnapErase is a full-stack SaaS application that allows users to remove image backgrounds instantly using AI.
The application integrates the Clipdrop API for background removal, supports secure authentication via Clerk, and enables payments through Razorpay.

The system is built with a modern full-stack architecture using:

- Spring Boot + PostgreSQL for backend services
- React + Vite + Tailwind CSS for the frontend
- Clerk for authentication
- Razorpay for payment processing

### Features

- AI-powered background removal
- Secure user authentication with Clerk
- Credit-based system for image processing.
- Razorpay payment integration
- Responsive UI with Tailwind CSS
- REST API powered by Spring Boot
- Persistent storage using PostgreSQL
- Image processing through Clipdrop API

## Tech Stack
### Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Clerk Authentication
- React Hot Toast
- React Icons
### Backend
- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- PostgreSQL
- JWT
- Razorpay Java SDK

### External Services

- Clipdrop API (Image background removal)
- Clerk (Authentication & user management)
- Razorpay (Payments)

### System Architecture

```
User
   │
   ▼
React Frontend (Vite + Tailwind)
   │
   ▼
Spring Boot Backend (REST APIs)
   │
   ├── PostgreSQL (User & credit data)
   ├── Clipdrop API (Image processing)
   └── Razorpay (Payment gateway)
```
### Environment Variables
Backend – ```application.properties```

```
# PostgreSQL
spring.datasource.url=jdbc:postgresql://localhost:5432/snaperase_db
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD

# Clerk
clerk.issuer=YOUR_CLERK_ISSUER
clerk.jwks-url=YOUR_CLERK_JWKS
clerk.webhook.secret=YOUR_WEBHOOK_SECRET

# Clipdrop
clipdrop.api-key=YOUR_CLIPDROP_API_KEY

# Razorpay
razorpay.key.id=YOUR_RAZORPAY_KEY
razorpay.key.secret=YOUR_RAZORPAY_SECRET
```

## Installation & Setup
Clone the Repository
```
git clone https://github.com/yourusername/snaperase-saas.git
cd snaperase-saas
```

#### Backend Setup (Spring Boot)
Requirements

- Java 21
- Maven
- PostgreSQL

Run Backend
```
cd backend
mvn spring-boot:run
```
Backend will run on:
```
http://localhost:8080
```

#### Frontend Setup (React + Vite)
Requirements

- Node.js 18+

Install Dependencies
```
cd frontend
npm install
```
Run Development Server
```
npm run dev
```
Frontend will run on:
```
http://localhost:5173
```

