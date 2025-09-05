# Overview

This is a ChatGPT mobile app prototype that integrates regional language-optimized voice input system. The application replicates the ChatGPT mobile UI design while adding enhanced voice input capabilities specifically optimized for Indian accents and regional languages. It features real-time voice transcription, language selection, processing animations, edit-before-send functionality, and feedback collection for voice input accuracy.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: React hooks with TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Voice Recognition**: Web Speech API through custom useSpeechRecognition hook

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints with JSON responses
- **Error Handling**: Centralized error middleware with structured error responses
- **Development**: Hot reload with Vite middleware integration

## Data Storage Solutions
- **ORM**: Drizzle ORM with PostgreSQL dialect configured
- **Database**: Designed for PostgreSQL with Neon serverless integration
- **Schema**: Structured tables for users, messages, and voice feedback
- **Fallback**: In-memory storage implementation for development/testing

## Authentication and Authorization
- **Current State**: Basic user schema defined but not implemented
- **Planned**: Username/password authentication with session management
- **Security**: Password hashing and session storage prepared

## Key Features Implementation
- **Voice Input System**: Multi-language speech recognition with real-time transcription
- **Language Support**: English, Hindi, Gujarati, Tamil, Telugu, Malayalam, Bengali, Odia, and auto-detect
- **UI/UX Elements**: Discovery popup, language selector, recording flow with waveform animation
- **Processing Flow**: Live transcription → processing animation → edit interface → feedback collection
- **Mobile-First Design**: Responsive design optimized for mobile devices with ChatGPT-like interface

# External Dependencies

## Core Framework Dependencies
- **React 18**: Frontend framework with hooks and modern features
- **Express.js**: Backend web application framework
- **TypeScript**: Static typing for both frontend and backend

## UI and Styling
- **Radix UI**: Accessible component primitives (@radix-ui/react-*)
- **Tailwind CSS**: Utility-first CSS framework with PostCSS
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library built on Radix UI

## Database and ORM
- **Drizzle ORM**: Type-safe SQL query builder and ORM
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver
- **Drizzle Kit**: Database migration and schema management tools

## Development and Build Tools
- **Vite**: Build tool and development server
- **ESBuild**: JavaScript bundler for production builds
- **TSX**: TypeScript execution for development
- **@replit/vite-plugin-***: Replit-specific development plugins

## Data Validation and Forms
- **Zod**: TypeScript-first schema validation
- **React Hook Form**: Form state management with validation
- **@hookform/resolvers**: Validation resolvers for React Hook Form

## State Management and Data Fetching
- **TanStack Query**: Server state management and caching
- **Wouter**: Lightweight client-side routing

## Voice and Audio Processing
- **Web Speech API**: Native browser speech recognition (no external dependencies)
- **Custom Hooks**: Abstracted speech recognition with multi-language support

## Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **Express Session**: Server-side session management (configured but not actively used)