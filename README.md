# API Integration in React TSX with JWT Role-based Authentication

A modern hospital management system built with React, TypeScript, and JWT authentication featuring role-based access control.

## Features

- **JWT Authentication** - Secure login with token-based authentication
- **Role-based Access Control** - Admin and Doctor roles with different permissions
- **CRUD Operations** - Complete Create, Read, Update, Delete functionality for doctors
- **Modern UI** - Attractive gradient design with smooth animations
- **TypeScript** - Full type safety throughout the application
- **Protected Routes** - Route protection based on authentication and roles

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: Custom CSS with gradients and animations
- **Authentication**: JWT tokens with localStorage

## Project Structure

```
src/
├── api/           # API layer with HTTP client
├── auth/          # Authentication utilities
├── components/    # Reusable components
├── pages/         # Page components
├── types/         # TypeScript type definitions
└── main.tsx       # Application entry point
```

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables in `.env`
4. Start the development server: `npm run dev`

## Environment Variables

```
VITE_BASE_URL=http://localhost:5251/api
```

## User Roles

- **Admin**: Full access - can create, read, update, and delete doctors
- **Doctor**: Limited access - can view and update doctor information

## API Endpoints

- `POST /Token/login` - User authentication
- `GET /Doctor` - Get all doctors
- `POST /Doctor` - Create new doctor
- `PUT /Doctor/{id}` - Update doctor
- `DELETE /Doctor/{id}` - Delete doctor