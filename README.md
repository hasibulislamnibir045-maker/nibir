# VERB — Ideas Into Action. (Phase 1)

Static site: HTML + CSS + vanilla JS. Phase 1 = design system, navigation, homepage.

## Run locally
The site loads `data/projects.json`, so open it through a server (not by double-click):
    npx serve .        # then open the shown address

## Edit content
- Projects, services, tools: `data/projects.json`. Set `status` to "Completed", "In progress" or "Planned" only when true. Add `cover` (e.g. "assets/images/physio.jpg"), `live` URL, `features`, `problem`, `solution`.
- Photos: put `founder.jpg` (hero, transparent PNG-style cutout works best) and `profile.jpg` in `assets/images/`.
- Email/links: search `hello@verb.dev` in `index.html` and replace. Replace `YOUR-DOMAIN` in the canonical link.
- Tools listed in a project's `tech` array power the Skills Map. Add only what you actually used.

## Deploy
1. Create a GitHub repo, then: `git init && git add . && git commit -m "VERB phase 1" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
2. vercel.com → Add New Project → import the repo → Framework: Other → Deploy.

## Next phases
About, Services, Portfolio + case study pages, Contact form, admin dashboard (Supabase auth), SEO files.

## Admin setup (Phase 2: everything editable from /admin/)
1. supabase.com → new project. SQL Editor → paste `supabase/schema.sql` (replace YOUR-ADMIN-EMAIL with your email) → Run.
2. Authentication → Users → Add user (your email + strong password). Authentication → Providers → Email → turn OFF "Allow new users to sign up".
3. Project Settings → API: copy Project URL and the **anon** key into `js/config.js`. Never use the service_role key.
4. Deploy to Vercel, open `/admin/`, sign in. Tabs: Profile, Settings, Services, Projects, Testimonials, Inquiries.
Images/CV upload to Supabase Storage (bucket "media"). Visitors' contact messages appear in Inquiries.
