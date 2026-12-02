# Wanderlust

A server-rendered travel/stay listings app (Express, MongoDB, EJS): browse listings, create, edit and delete them, and post reviews with ratings.

Built while following Apna College's Delta full-stack course, as practice with Express routing, Mongoose models, EJS templates and Joi validation. It is not an original design.

Note: despite the repo name, this is a Node/Express/MongoDB app with server-side EJS views (no React front end).

## What it does

- Listings: list, view, create, edit and delete (title, description, price, location, country, image URL).
- Reviews: add a review (1-5 rating and comment) to a listing and delete it; deleting a listing also deletes its reviews (Mongoose hook).
- Server-side validation of listing and review input with Joi; invalid input gives a 400 error page.
- Custom error handling (`ExpressError`, async wrapper, 404 page) and Bootstrap 5 layout via `ejs-mate`.
- `init/index.js` seeds 29 sample listings.

## How it works

```mermaid
flowchart LR
  B[Browser] --> E[Express app.js]
  E --> L[routes/listing.js]
  E --> R[routes/review.js]
  L --> M[(MongoDB via Mongoose)]
  R --> M
  E --> V[EJS views]
```

## Quickstart

Requires Node.js 18+ (Express 5) and a MongoDB server on `mongodb://127.0.0.1:27017`. The database name and port are hard-coded (`wanderlust`, `8080`); no environment variables are used.

```bash
npm install
node init/index.js     # optional: wipes the listings collection and inserts sample data (stop with Ctrl+C when it logs "data was initializes")
node app.js            # then open http://localhost:8080/listings
```

`classroom/` is a separate scratch server from the course (cookies and basic routes), not part of the app.

## Tech stack

Node.js, Express 5, MongoDB, Mongoose, EJS and ejs-mate, Joi, method-override, Bootstrap 5.

## Limitations

- No user accounts or login: anyone can create, edit or delete any listing or review.
- Images are a URL string only; there is no upload.
- No tests, no pagination, no map, no authorisation checks, and the Mongo URL is hard-coded.
- The edit form pre-fills the image field with the whole image object rather than its URL.
- `classroom/server.js` uses a placeholder cookie secret from the course exercise.

## License

No licence is specified. Because this follows a course, check the course terms before reuse.
