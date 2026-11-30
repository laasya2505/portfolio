# Durga Sreelaasya Vemula | Portfolio

A React and Vite portfolio with Home, Experience, Personal Projects, Publications, and Contact pages.

Run `npm ci` and `npm run dev` for local development. Run `npm run build` to generate the static site in `dist/` and `npm run preview` to check the build.

Shared portfolio content lives in `src/content.js`. Add a `repository` URL to a personal project to display its GitHub link.

## Contact form

Connect an email service in EmailJS and create a template with a fixed recipient of `dvemula@umd.edu`. Set its subject to `{{subject}}`, Reply-To to `{{reply_to}}`, and include `{{from_name}}` and `{{message}}` in the body.

Set these values in `.env.local` for development or in the build environment for deployment:

```dotenv
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Restart Vite after changing local environment variables. The Vite build includes these public settings in its output.
