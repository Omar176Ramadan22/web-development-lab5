# CSE343 Web Development — Lab 5 (React)

Omar Ramadan Kassem — 24P0376

A React app with two parts, switched with the tabs at the top.

## Task 1 — Movie Watch List

Save the movies you watch along with their rating.

- Add a movie with a title, a star rating and an optional review; remove it with **Remove**
- Add or edit a comment review on any movie
- Rate a movie from 1 to 5 stars, and change the rating later
- The rating is shown as emojis (⭐⭐⭐⭐) with the count, plus the average rating of the list
- The list is saved in `localStorage`, so it survives a page refresh

## Task 2 — Comments

A comments section: post a comment, see each comment with its author's avatar, and like or unlike it with ♥.

## Components

| Component | Role |
|-----------|------|
| `App` | Holds the current tab in state and shows one of the two pages |
| `MovieWatchList` | Owns the `movies` state and the add / remove / rate / review functions |
| `AddMovieForm` | Controlled form for a new movie; sends it to the parent through the `onAdd` prop |
| `MovieCard` | One movie: emoji stars, rating, review and its edit mode |
| `StarRating` | Reusable 1–5 star picker; receives `rating` and an `onRate` callback as props |
| `CommentsSection` | Owns the `comments` state, posting and liking |
| `Comment` | One comment with avatar, text and like button |

State lives in the parent components with `useState`, and children update it through callback props.

## Run

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).
