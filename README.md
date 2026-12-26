# MQ Data Science WAM Planner

A single-page planner for Macquarie University's Master of Data Science: enter unit marks, see the current WAM, and plan the marks needed for a target. The Learn tab has a short lesson for every topic in the remaining units (concept, key details, worked example, quick check, practice problem with solution, task), shown one step at a time. Each subject is drawn as a line with a stop per lesson and assessment, and a quick review asks questions from finished lessons, plus presentation, exam and life skills lessons. The Units tab shows what Macquarie teaches in each unit: weekly topics, assessments, skills, software and entry rules. Logged-in people can ask a teacher chat about any lesson. The IBM course tab plans the 12-course IBM Data Science certificate between two dates, spreads the remaining hours over the days left, and pairs each course with extra lessons. Installable as an app (PWA). No build step.

Marks save in the browser. Log in and they sync to every device through Supabase (project `personal-apps`, table `wam_app_state`), where each person can read and change only their own plan.

**Live:** https://mq-wam.vercel.app

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080   # http://localhost:8080
```

## Files

```
index.html             the whole app (markup, styles, script)
learn.js               all lessons (subjects, presentations and exams, life skills)
units.js               what each unit teaches (2026 unit guides and 2027 Handbook)
manifest.webmanifest   install settings
icons/                 app icons
schema.sql             database tables and access rules
functions/wam-teacher  Supabase Edge Function behind the teacher chat (Google Gemini, daily limits)
```
