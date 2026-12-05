# 03-react-movies

Movie search application built with React, TypeScript, Vite and TMDB.

## Environment variables

Create a `.env.local` file in the project root:

```env
VITE_TMDB_TOKEN=your_tmdb_read_access_token
```

Never commit a real access token. The `.env*` files are ignored by Git, except for `.env.example`.

For Vercel, add `VITE_TMDB_TOKEN` in **Project Settings → Environment Variables** for the Production, Preview and Development environments, then redeploy.

## Commands

- `npm install` — install dependencies
- `npm run dev` — start the development server
- `npm run format` — format files with Prettier
- `npm run lint` — run ESLint
- `npm run build` — type-check and build the application
- `npm run preview` — preview the production build
