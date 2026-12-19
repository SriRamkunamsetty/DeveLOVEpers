# DeveLOVEpers

Interactive edutech site built with React and Vite.

    npm install
    npm run dev      # local development
    npm run build    # production build in dist/

## Lessons
Lesson notes (simple text, real-life example, code, animated visual) are in
`src/data/lessons/`. The format is explained at the top of `web.js`.
HTML, JavaScript, Python and SQL examples run in the browser. The Python and SQL
runners download Skulpt and sql.js from jsDelivr the first time you press Run.
Skulpt supports standard Python basics, not libraries such as pandas.

## Adding courses
Two ways:

1. Log in as admin and press **Add course**. It is saved in the database and students
   see it at once. Edit, hide or delete it in **Dashboard → My courses**.
2. The 40 built-in courses are code: edit `src/data/courses.js` and copy one `c(...)` block.

## Job roles
`src/data/roles.js` lists each job title with its courses in study order. Add a
`[courseId, why]` pair to change a path.

The course content lives in src/data. Edit or replace it with your own.

## Login and database (Supabase)
Project `developlovepers` (region Mumbai). The address and the *publishable* key are in
`src/lib/supabase.js`. That key is meant to be public; the database rules protect the data.
Never put the `service_role` / secret key in this code.

### Set these once, in the Supabase dashboard
1. **Authentication → Sign In / Providers → Email**: turn **Confirm email** off while you
   test. With it on, the default mail service only sends to your own team, so students
   cannot finish registering. Before a real launch, add your own SMTP mail service and turn
   it back on. "Forgot password" also needs SMTP to reach students.
2. **Authentication → URL Configuration**: set **Site URL** to your Vercel address.

### Make yourself the admin
Everyone registers as a student. Register on the site, then run this in **SQL Editor**:

    update public.profiles set role = 'admin' where email = 'YOUR_EMAIL';

Log out and log in again on the **Admin** tab. Nobody can make themselves admin from the website.

### What each role gets
- **Student:** progress saved to the account, day streak and 4-week map, job goal, private
  lesson notes, certificates, announcements, doubts and course requests with replies.
- **Admin:** Add course, live numbers, student list (search, pause, CSV download), replies to
  doubts, announcements, edit / hide / delete own courses.

`supabase/schema.sql` holds all tables and rules for a fresh Supabase project.
For an existing project created with the original schema, run
`supabase/migrations/002_full_sync.sql` once in the **Supabase SQL Editor** to enable cloud
sync for quiz attempts (`quiz_attempts`), private code drafts (`code_drafts`), persistent
certificates (`certificates`), theme preference (`profiles.theme`), and resume position
(`profiles.last_route`).

## Where things live
- `src/pages/`        Home, Jobs, JobDetail, Courses, CourseDetail, Lesson, Login, Learning, Studio, Admin
- `src/lib/`          Supabase client, login (`auth.jsx`), live data (`data.js`)
- `src/components/`   RoleGrid, ChakraWheel, CourseCard, AccountMenu, Notes, Certificate
- `src/styles.css`, `src/auth.css`   colours, layout and animations

## Limits
- Visitors can read courses without logging in. Their progress, notes, quiz answers and code
  edits stay in the browser and move to their account automatically when they log in.
- No video hosting.

## Deploy to Vercel
`vercel.json` already has the settings. Pick one way:

1. Website (easiest): sign in at vercel.com, open https://vercel.com/drop and drop
   this folder (or its zip). Choose your team, give a project name, press Deploy.
2. Terminal: in this folder run `npx vercel --prod` and follow the questions.
3. GitHub: push this folder to a repository, then import it in Vercel.

Node 22 is used to build.
