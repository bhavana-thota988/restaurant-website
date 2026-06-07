# Lumière Bistro — Full-Stack Restaurant Website

A professional fine-dining restaurant website built with **Next.js 16**, **TypeScript**, **Prisma**, **PostgreSQL**, and **Resend**. Features real email verification, table reservations with cancellation, and smooth Framer Motion animations.

**Perfect for portfolio and resume showcase.**

![Tech Stack](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)

## Features

- **Professional UI** — Dark elegant theme with gold accents, Playfair Display typography, scroll animations
- **Multi-page site** — Home, Menu, About, Contact, Reservations
- **User authentication** — Register, login, logout with secure JWT sessions
- **Real email verification** — Resend API sends verification emails; login blocked until verified
- **Table reservations** — Book by date/time/guests with conflict detection
- **Cancel reservations** — Users can cancel confirmed bookings
- **Responsive design** — Mobile-friendly navigation and layouts

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16, React 19, Tailwind CSS 4, Framer Motion |
| Backend | Next.js API Routes, Zod validation |
| Database | PostgreSQL via Prisma ORM |
| Auth | JWT (jose) + bcrypt password hashing |
| Email | Resend API |

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/restaurant-website.git
cd restaurant-website
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` and fill in values:

```bash
cp .env.example .env
```

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string ([Neon](https://neon.tech) free tier) |
| `JWT_SECRET` | Random secret for session tokens |
| `NEXT_PUBLIC_APP_URL` | App URL (`http://localhost:3000` locally) |
| `RESEND_API_KEY` | Optional — [Resend](https://resend.com) API key for real emails |
| `RESEND_FROM_EMAIL` | Sender email (use `onboarding@resend.dev` for testing) |

> **Dev mode:** Without `RESEND_API_KEY`, verification links are printed in the terminal and shown on screen after registration.

### 3. Database Setup

```bash
npx prisma db push
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## User Flow

1. **Register** → Account created, verification email sent
2. **Verify Email** → Click link in email (or dev link in console)
3. **Login** → Access granted after verification
4. **Reserve Table** → Pick date, time, guests
5. **Manage** → View and cancel reservations

## Deploy to Vercel

### Step 1: Push to GitHub

```bash
git add .
git commit -m "Add Lumière Bistro full-stack restaurant website"
git remote add origin https://github.com/YOUR_USERNAME/restaurant-website.git
git push -u origin main
```

### Step 2: Create Database

1. Go to [neon.tech](https://neon.tech) and create a free PostgreSQL database
2. Copy the connection string

### Step 3: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → **Import Project** → select your GitHub repo
2. Add environment variables:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `NEXT_PUBLIC_APP_URL` (your Vercel URL, e.g. `https://restaurant-website.vercel.app`)
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
3. Click **Deploy**

### Step 4: Run Database Migration

After first deploy, run locally against production DB:

```bash
npx prisma db push
```

Or add a build command in Vercel: `prisma db push && prisma generate && next build`

## Project Structure

```
src/
├── app/
│   ├── api/auth/          # Register, login, verify, logout
│   ├── api/reservations/  # Create, list, cancel reservations
│   ├── menu/              # Menu page with category filter
│   ├── reservations/      # Booking & management
│   ├── login/ register/ verify-email/
│   └── page.tsx           # Home page
├── components/            # Navbar, Hero, forms, cards
├── lib/                   # Prisma, auth, email, validation
└── data/                  # Menu items, time slots
prisma/
└── schema.prisma          # User, VerifyToken, Reservation models
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account + send verification |
| POST | `/api/auth/login` | Login (requires verified email) |
| GET | `/api/auth/verify-email?token=` | Verify email |
| POST | `/api/auth/resend-verification` | Resend verification email |
| POST | `/api/auth/logout` | Clear session |
| GET | `/api/auth/me` | Current user |
| GET | `/api/reservations` | List user reservations |
| POST | `/api/reservations` | Create reservation |
| DELETE | `/api/reservations/[id]` | Cancel reservation |

## License

MIT — Free to use in your portfolio.
