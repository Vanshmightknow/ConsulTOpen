# ConsulTOpen
ConsulTOpen is a web-based platform offering career, internship, and mental health consultancy via chat, voice, and video.  Addresses gaps where college placement cells, peer advice, and existing platforms fall short. Applications: Universities, corporate training. Goal: Deliver affordable, confidential, and student-focused professional guidance.
# ConsultOpen MERN demo

## Run (local)
1. Start MongoDB (local or use MongoDB Atlas).
2. Backend:
   - cd backend
   - copy .env.example to .env and set MONGO_URI and JWT_SECRET
   - npm install
   - npm run dev
3. Frontend:
   - cd frontend
   - npm install
   - npm start
4. Open http://localhost:3000

## Demo script (30 minutes)
1. Intro (2 min) - problem and original WP solution.
2. Architecture (3 min) - explain MERN flow (React, Express, Mongo).
3. Feature walkthrough (10 min) - show Home, fill Contact form, show Admin listing (explain API calls).
4. Live demo (10 min) - submit contact & appointment; show admin page.
5. Q&A (5 min) - prepared Q&A below.

## Q&A (short answers)
- Why MERN? Full control, custom logic, no WP dependency.
- Security? bcrypt for passwords + JWT; for production add HTTPS, sanitization, rate-limiting.
- Deployment? Backend on Render/Heroku, frontend on Vercel/Netlify, DB on MongoDB Atlas.
- Migration? Export WP data then create migration scripts for Mongo collections.

