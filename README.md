# Project Artisan

The official website for **Project Artisan**, a web and mobile development team based in Jakarta. This project showcases the team's profile, services, and provides a way for potential clients to get in touch.

## Features
- **Modern UI**: Built with Next.js and Tailwind CSS, featuring smooth animations and a clean design.
- **Team Showcase**: Introduces the core team members.
- **Contact Form**: Integrated with a database to capture inquiries.
- **Responsive Design**: Fully responsive layout for all devices.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS, Tailwind Animate
- **Components**: Radix UI, Lucide React
- **Database**: MongoDB, Mongoose
- **Language**: TypeScript

## Getting Started

1. **Install Dependencies:**
   ```bash
   pnpm install
   # or
   npm install
   ```

2. **Configure Environment:**
   Copy `.env.example` to `.env` and set up your MongoDB connection string.
   ```bash
   cp .env.example .env
   ```

3. **Run in Development:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

4. **Build for Production:**
   ```bash
   npm run build
   npm start
   ```

## Deploy via Docker (Optional)
   ```bash
   docker build -t project-artisan .
   docker run -p 3000:3000 project-artisan
   ```
