# Image Search

A React application for searching images by keyword using the
[Unsplash API](https://unsplash.com/developers).

## Features

- Search photos by keyword via `GET /search/photos`.
- Responsive image gallery rendered only when results exist.
- "Load more" button that appends the next page of results.
- Loading indicator (`react-spinners`) shown below the gallery while fetching.
- Error message rendered on a failed HTTP request.
- Toast notifications (`react-hot-toast`) for empty input and errors.
- Modal window (`react-modal`) with the large image plus author, likes,
  description and publish date. Closes on `Esc` or backdrop click.

## Tech stack

- React 19 + Vite
- [axios](https://axios-http.com/) — HTTP requests
- [react-hot-toast](https://react-hot-toast.com/) — notifications
- [react-spinners](https://www.davidhu.io/react-spinners/) — loader
- [react-modal](https://reactcommunity.org/react-modal/) — modal window
- CSS Modules for styling

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file (copy from `.env.example`) and add your Unsplash
   Access Key:

   ```env
   VITE_UNSPLASH_ACCESS_KEY=your_access_key_here
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — start the development server
- `npm run build` — build for production
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint

## Project structure

```
src/
├── components/
│   ├── App/
│   ├── SearchBar/
│   ├── ImageGallery/
│   ├── ImageCard/
│   ├── Loader/
│   ├── ErrorMessage/
│   ├── LoadMoreBtn/
│   └── ImageModal/
├── services/
│   └── unsplash.js
├── index.css
└── main.jsx
```
