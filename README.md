# Amaan Gadatia's Portfolio

My experience, projects, skills, and education in one responsive React app.

**Live site:** https://amaangadatiaportfolio.netlify.app

**The short version:** the [Overview](docs/OVERVIEW.md) covers what it does and how it's built, in two minutes.

## Features

- **Job match.** A recruiter pastes a job description and sees which requirements I meet, each linked to the role, project, or degree that shows it. It uses Claude, and falls back to keyword matching in the browser.
- **Skills linked to real work.** Each skill shows how many roles and projects used it. Select one to see which.
- **Strengths with examples.** Soft skills such as communication and ownership, listed by name. Select one for an example from real work.
- **Projects:** the main ones first, more behind a button, and a detail view for each one.
- **Dark and light themes**, remembered between visits.
- **Contact form** that reports whether the message was actually sent.
- **Accessible:** works with a keyboard, screen readers, and reduced motion settings.
- **Self-contained images:** logos and icons are stored in this repository, so they can't break when another site changes.

## Built with

React, Styled Components, React Icons, EmailJS, and the Claude API. Hosted on Netlify.

## Run it locally

```bash
git clone https://github.com/gadatiaamaan/Amaan-Gadatia-Portfolio.git
cd Amaan-Gadatia-Portfolio
npm install
npm start
```

Then open http://localhost:3000. Run `npm test` and `npm run test:api` for the tests, and `npm run build` for a production build.

## Turn on the AI job match

The match runs in a Netlify Function, [`netlify/functions/match.mjs`](netlify/functions/match.mjs), so the API key never reaches the browser.

1. Create an API key in the [Claude Console](https://platform.claude.com) and set a monthly spend limit there.
2. In Netlify, add it as an environment variable named `ANTHROPIC_API_KEY`, then redeploy.

Every claim must point to an entry in `src/data/constants.js`, and the function removes any that don't. Each visitor can run five checks every three minutes. Without a key, or under `npm start`, the page uses keyword matching.

## Update the content

Nearly everything on the page comes from [`src/data/constants.js`](src/data/constants.js).

- **Add a skill:** put its logo in `public/icons` and set `icon` to the file name. Add `mono: true` if the logo is black. If it has no logo, use a `glyph` from `src/components/Skills/glyphs.js`.
- **Add a role or project:** list its skills under `skills` or `tags`. The counts in the skills section update automatically. Use `alsoUses` to count a skill without showing a tag.
- **Add a strength:** give it a `proof` and the ids of the entries behind it in `strengths`. To let the keyword match find it, add how job posts phrase it in `src/data/jobMatch.js`.
- **Add an image:** put it in `public/images`. Set `illustration: true` on a project if the image isn't a real screenshot.
- **Leave a small project off the list:** set `unlisted: true`. It still opens from the skills and the job match.
- **Different names for the same skill**, such as "React.js" and "React", are matched in `src/data/evidence.js`.

Page titles and link previews are in `public/index.html`. If the years of experience change, update `experienceYears` and the descriptions there, and the link preview. A test checks them against the dates of the roles.

## Update the link preview

The picture people see when the link is shared is made from [`scripts/preview.html`](scripts/preview.html).

1. Edit that file, open it in Chrome, and save a 1200 by 630 screenshot of it in `public` as a JPEG.
2. Give it a new name, such as `preview-3.jpg`, and use that name in `public/index.html`. Apps keep old previews by file name, so reusing one can show the old picture.

## Credits

Technology logos come from [Devicon](https://devicon.dev) and [Simple Icons](https://simpleicons.org). Company, school, and product logos belong to their owners.
