# CareTrack - Patient Record Management System

## Overview

CareTrack is a full-stack patient record management web application that allows users to securely manage their medical records, prescriptions, and health history. The application uses Firebase for authentication and data storage, with a React frontend and Express backend. Users can sign up, log in, receive a unique Patient ID, manage medical records, and access an eye screening feature.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter (lightweight client-side router)
- **State Management**: TanStack React Query for server state, React Context for auth state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite

### Backend Architecture
- **Framework**: Express.js (v5) with TypeScript
- **Purpose**: Serves static files in production and provides a minimal API surface
- **Data Flow**: Most data operations bypass the Express backend and go directly to Firebase from the client

### Data Storage
- **Primary Database**: Firebase Firestore (NoSQL document database)
- **File Storage**: Firebase Storage (for eye screening images)
- **Authentication**: Firebase Authentication
- **Schema Validation**: Zod schemas defined in `shared/schema.ts` for form validation
- **Note**: Drizzle ORM and PostgreSQL are configured but not actively used since Firebase handles data persistence

### Authentication Flow
1. User signs up with email/password via Firebase Auth
2. User profile data stored in Firestore `patients` collection
3. Auth state managed via `useAuth` context hook
4. Protected routes redirect unauthenticated users to login

### Key Data Models
- **Patient**: User profile with fullName, email, phone, dob, gender, address, patientId
- **MedicalRecord**: date, doctor, hospital, diagnosis, prescription, notes
- **EyeScreening**: imageUrl, status, report, createdAt

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components (shadcn/ui based)
    hooks/        # Custom React hooks (auth, records, toast)
    lib/          # Utilities (firebase config, query client)
    pages/        # Route pages (home, login, signup, dashboard, eye-screening)
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route definitions
  storage.ts      # Storage interface (minimal, Firebase-centric)
shared/           # Shared code between client and server
  schema.ts       # Zod validation schemas
  routes.ts       # API contract definitions
```

## External Dependencies

### Firebase Services (Required Environment Variables)
- `VITE_FIREBASE_API_KEY` - Firebase API key
- `VITE_FIREBASE_AUTH_DOMAIN` - Firebase auth domain
- `VITE_FIREBASE_PROJECT_ID` - Firebase project ID
- `VITE_FIREBASE_STORAGE_BUCKET` - Firebase storage bucket
- `VITE_FIREBASE_MESSAGING_SENDER_ID` - Firebase messaging sender ID
- `VITE_FIREBASE_APP_ID` - Firebase app ID

### Database Configuration
- `DATABASE_URL` - PostgreSQL connection string (configured but optional since Firebase is primary)

### Key NPM Packages
- Firebase SDK - Authentication, Firestore, Storage
- Drizzle ORM - Database ORM (configured for potential future use)
- date-fns - Date manipulation
- framer-motion - Animations (used in eye-screening page)
- shadcn/ui components - Full suite via Radix UI primitives