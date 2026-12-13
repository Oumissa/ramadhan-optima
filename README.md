# Ramadhan Optima ☾

**Your month. Your intentions. Your journey.**

Ramadhan Optima is a calm, responsive digital journal and daily planner designed to help people approach Ramadhan with intention. It brings daily reflection, worship tracking, practical planning and personal goals into one private space.

> This repository contains an early working prototype. It is intended for learning, feedback and further development; it is not yet a production-ready release.

## At a glance

- **Framework:** Next.js 14 (App Router)
- **UI:** React 18, TypeScript and custom CSS
- **Optional data layer:** Supabase (authentication and cloud journal storage)
- **Local-first mode:** Browser storage when Supabase is not configured
- **Deployment target:** Vercel or another host that supports Next.js

## What is included

- Responsive dashboard for desktop, tablet and mobile screens
- Date-based daily journal pages
- Intention setting and Qur’an reflection prompts
- Du’a and gratitude writing spaces
- Daily worship checklist and progress indicator
- Three-priority daily planner and task list
- Personal reflections and editable Ramadhan goals
- Automatic saving in the current browser
- Optional email-link sign-in and per-user cloud storage through Supabase
- Web app manifest and app icon as a foundation for future PWA support

## Preview

A screenshot or short demo GIF can be added here once one has been captured from a running build. Suggested location: `docs/screenshots/overview.png`.

## Getting started

### Requirements

- Node.js 20 or newer
- npm (included with Node.js)

### Run the app locally

```bash
git clone https://github.com/Oumissa/ramadhan-optima.git
cd ramadhan-optima
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Without Supabase credentials, the app runs in local demo mode and saves entries in the current browser on that device. Browser data is not automatically shared between devices.

## Optional: configure Supabase sync

Supabase support is optional. To enable email-link sign-in and cloud storage:

1. Create a project at [Supabase](https://supabase.com/).
2. Open the Supabase SQL editor and run [`supabase/schema.sql`](supabase/schema.sql).
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase project URL and anon/public key to `.env.local`:

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```

5. In Supabase Authentication settings, enable email OTP/magic links and add your local and production URLs to the allowed redirect URLs.
6. Restart the development server. Use **Account & sync** in the app to request a sign-in link.

The included SQL enables row-level security and limits journal access to the authenticated owner. Never put a Supabase service-role key in client-side code or commit `.env.local` to GitHub.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run the lint command |

## Deployment

The project can be deployed to [Vercel](https://vercel.com/) or another platform that supports Next.js:

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Add the two `NEXT_PUBLIC_SUPABASE_*` environment variables if cloud sync is enabled.
4. Add the deployed domain to Supabase's allowed redirect URLs.
5. Deploy and test sign-in, saving and date navigation.

The web app manifest is included, but a service worker and offline caching have not yet been implemented. Do not describe this prototype as fully offline-capable or as a complete installable PWA until those features have been added and tested.

## Roadmap

- [ ] Add and test a service worker and offline caching
- [ ] Add a polished account, privacy and account-deletion experience
- [ ] Add journal export and backup/recovery tools
- [ ] Add accessibility testing and keyboard/screen-reader refinements
- [ ] Add a configurable Ramadhan calendar (dates vary by location and moon sighting)
- [ ] Review all Qur’an and du’a content, Arabic text, transliteration, translations and references with trusted sources before public release
- [ ] Add a privacy policy and terms of use before collecting real user data
- [ ] Add automated tests and a continuous integration workflow
- [ ] Capture screenshots and a short product demo

## Religious content and accuracy

The app includes sample Qur’anic verses and du’a content. Please verify Arabic text, transliteration, translation and references with trusted sources and qualified reviewers before publishing or relying on this content. The planner is a personal reflection tool, not a source of religious rulings.

## Privacy and security

Journal entries may contain personal reflections. Treat them as sensitive. Use a trusted device, do not share account sign-in links, keep secrets out of the repository, and review the Supabase policies and hosting configuration before inviting users. See [SECURITY.md](SECURITY.md) for reporting concerns.

## Contributing

Ideas, bug reports and improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request.

## License

No open-source licence has been selected for this project yet. Until a licence is added, the source code remains protected by its default copyright; public visibility on GitHub does not by itself grant permission to reuse, modify or distribute it.

---

Made with intention. ☾