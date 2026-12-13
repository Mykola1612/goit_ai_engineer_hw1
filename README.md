# SeriesPix

Search TV series posters by title. Data comes from the open [TVmaze API](https://www.tvmaze.com/api); no API key is needed.

Current state: the home page shows a catalog of 24 series posters with title and rating; genres slide up on hover or keyboard focus. A click on a poster opens a modal with the description, rating, genres, years and status, seasons and main cast; data that TVmaze does not have is left out. The modal has its own address, `/shows/<id>`: after a reload, or on a screen up to 375 px wide, the same data opens as a separate page. The search field above the posters finds series by title, in Latin or Cyrillic letters, and shows up to 10 results (a TVmaze limit). The switch in the header changes the light or dark theme. The choice is kept in `localStorage`; until the first choice, the site follows the system theme.

Built with Next.js, TypeScript and Tailwind CSS.

## Run

1. Install the packages:

   ```bash
   npm install
   ```

2. Create the local settings file:

   ```bash
   cp .env.example .env
   ```

3. All data comes from the public TVmaze server. `.env.example` has no value on purpose, so add the server address to your local `.env`:

   ```
   TVMAZE_API_URL=https://api.tvmaze.com
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

Open http://localhost:3000.

## Scripts

- `npm run dev`: development server
- `npm run build`: production build
- `npm start`: run the production build
- `npm run lint`: ESLint
- `npm run format`: format the code with Prettier
- `npm run format:check`: check formatting without changes
