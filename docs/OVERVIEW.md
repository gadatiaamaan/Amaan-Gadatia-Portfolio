# Portfolio at a Glance

**A portfolio where every skill links to the work behind it, and recruiters can check a job description against real experience.**

---

## In plain terms

Most portfolios list skills and ask the reader to take them on trust. Recruiters have little time, and still have to work out whether the person fits their job.

This one shows the evidence:

- **Job match:** paste a job description and see which requirements are met, from tools to soft skills, with the role, project, or degree behind each one. It shows the gaps too.
- **Skills with proof:** each skill shows how many roles and projects used it, and selecting it shows which.
- **Strengths with proof:** qualities such as ownership and communication, each with a real example one click away.
- **Projects in depth:** a short card for each main project, with the full story one click away.
- **Comfortable anywhere:** works on phones and desktops, in dark and light themes, and with a keyboard.

## For engineers

A **React 18** single-page app styled with **Styled Components**, hosted on **Netlify**, with one serverless function that calls the **Claude API**.

- **One source of content:** roles, projects, skills, strengths, and education live in one data file. The page, the skill counts, and the AI prompt all read from it, so they can't disagree.
- **Model output is not trusted:** replies must follow a JSON schema, and evidence can only point to real entries on the site. The server checks again, and a requirement with no evidence behind it is never shown as a match.
- **Works without AI:** if the function has no key, fails, or is over its limit, the browser does a keyword match and the page says so.
- **Protected:** the API key stays on the server, input length is limited, the job description is kept separate from the instructions, and each visitor gets five checks every three minutes.
- **Self-contained images:** every logo and picture is stored in the repository, and a test fails if a role, project, or school image is missing.

---

## A two-minute tour

| Section | What it shows |
|---|---|
| **Introduction** | Years of experience, location, work authorization, current focus, degree and certificate, and headline results |
| **Experience** | Roles with their type, setting, results, and technologies |
| **Education** | Georgia Tech, Oxford, and earlier study |
| **Projects** | Four main projects with images, and a short list of others that expands. Select any for details |
| **Job match** | Select "Use a sample job", then "Check the match" |
| **Skills** | Select a skill to see the roles and projects that used it |
| **Strengths** | How I work. Select a strength for an example and the work behind it |
| **Community** | Volunteer leadership and service |
| **Contact** | A form that reports whether the message was really sent |

---

## Questions and answers

**Why build it this way?**
A list of skills is a claim. Linking each one to real work lets the reader check it, and the job match does that checking for the job they care about.

**What were the hardest problems?**
- **Keeping the AI honest.** A model can overstate a match. Here it has to cite entries from the site, code verifies each citation, and gaps are shown openly.
- **Keyword matching.** Everyday words look like skills: "swift decisions", "render", "rest days". The fallback matches capitals and common spellings, and tests cover the confusing cases.
- **Keeping skill counts right.** Projects use different names for the same thing, such as "React.js" and "React". Counts are calculated from the content with a list of equivalent names, never typed in by hand.

**How is it tested?**
Sixty tests cover the page, including the strengths, the job match, its fallback, the skill links, and the contact form. Five more cover the function, using a stand-in for the Claude API so they are free to run. Layout was checked at five screen setups, from small phones to desktop.

**What happens to a job description someone pastes?**
It is sent to Anthropic's Claude for the comparison. This site doesn't store it.

**Are the project images real?**
MyCareerTrack, ThermaRoute, SteadyHook, and this portfolio use real screenshots. The other main projects use illustrations, and their details say so.

---

## Key facts

| | |
|---|---|
| **Stack** | React 18, Styled Components, Netlify Functions, Claude API, EmailJS |
| **Tests** | 60 page tests and 5 function tests: `npm test` and `npm run test:api` |
| **AI feature** | Job match, with keyword matching as a fallback |
| **Setup** | `npm install`, then `npm start` |

## Links

- **Live site:** [amaangadatiaportfolio.netlify.app](https://amaangadatiaportfolio.netlify.app)
- **Source code:** [github.com/gadatiaamaan/Amaan-Gadatia-Portfolio](https://github.com/gadatiaamaan/Amaan-Gadatia-Portfolio)
- **Run it, turn on the AI, and update the content:** [README.md](../README.md)
