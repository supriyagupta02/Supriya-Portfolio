# Supriya Gupta Portfolio – Frontend Redesign

## Files
- `frontend/src/App.jsx` – redesigned React portfolio page
- `frontend/src/styles.css` – responsive navy-and-white executive styling
- `frontend/src/api.js` – retained Axios/FastAPI contact integration

## Apply to your existing project
1. Back up your current `frontend/src/App.jsx` and `frontend/src/styles.css`.
2. Replace them with the files in this package.
3. Keep your existing `main.jsx` importing `./styles.css` and rendering `<App />`.
4. Keep your existing `.env` setting, for example:
   `VITE_API_BASE_URL=http://127.0.0.1:8000`
5. Confirm the resume exists at `frontend/public/resume/Supriya_Gupta_Resume.pdf`.
6. Run `npm run dev` from the frontend directory.

## Notes
- The contact form continues to call `sendContactMessage` from `api.js`.
- Portfolio content is currently authored in `App.jsx` so the UI does not depend on unknown backend response schemas.
- Project entries marked planned, in development or prototype are explicitly labelled as such.
- Verify career dates, company titles and any project metrics before publishing.
