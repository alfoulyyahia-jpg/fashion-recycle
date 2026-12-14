# RELOOP · Fashion (frontend)
Circular-fashion marketplace: buy, swap, donate and repair clothes. React 18 + Vite + React Router.

```bash
npm install && npm run dev      # local
npm run build                   # production build -> dist/
```
## GitHub
`git init && git add . && git commit -m "init" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
## Vercel
Import the repo at vercel.com/new (Framework: Vite, build `npm run build`, output `dist`). `vercel.json` already rewrites all routes to `index.html`.
## Routes
`/` `/explore` `/items/:id` `/login` `/signup` `/account-type` `/business/register` `/dashboard` `/create-listing` `/offer/:id` `/checkout/:id` `/donation/:id` `/orders/:id` `/messages` `/profile` `/exchanges` `/repair/book` `/factory` `/factory/sourcing` `/factory/repairs` `/factory/services` `/factory/returns`
