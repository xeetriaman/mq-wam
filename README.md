# MQ Data Science WAM Planner

A single-page planner for Macquarie University's Master of Data Science: enter unit marks, see the current WAM, and plan the marks needed for a target. The Learn tab lists each unit's topics in teaching order, with a free link and a small task for each. Installable as an app (PWA). No build step.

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
learn.js               study topics and life skills
manifest.webmanifest   install settings
icons/                 app icons
schema.sql             database table and access rules
```
