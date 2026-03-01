# Portfolio AI (React)

Multi-page portfolio application built with React.

## Features
- GitHub API integration (live repo list + repo details)
- AI chatbot (calls Cloudflare Worker endpoint)
- Contact form (saves submissions to Supabase)

## Setup

### Install
npm install

### Create .env file
Create a .env file in the project root with:

VITE_GITHUB_USERNAME=your_github_username
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_AI_ENDPOINT_URL=your_worker_url/chat

### Run
npm run dev

## Supabase
Table name: contact_requests

Required columns:
- name (text)
- email (text)
- message (text)
- created_at (timestamp, default now)
