# Car Builds

## Project overview

Car Builds is a small web app for browsing car modification builds. Each build has a car title, an owner, a category (Exterior, Engine, Interior or Other) and a list of modifications. Users can register and log in to see the builds on the dashboard.

Live app: https://web-frameworks-project-rjhq.onrender.com

## Tech stack

| Part | Technology |
| --- | --- |
| Database | MongoDB Atlas with Mongoose |
| Server | Node and Express |
| Pages | Pug and Bootstrap |
| About page | Angular |
| Login | Passport with passport-local-mongoose and express-session |
| API tests | Postman |
| Hosting | Render |

## Getting started

1. Install the packages:

   ```
   npm install
   ```

2. Create a `.env` file in the project root with these values:
   - `MONGODB_URI`: your MongoDB Atlas connection string
   - `SESSION_SECRET`: a long random text

   To make a strong session secret, run:

   ```
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. Build the Angular About page:

   ```
   npm run build:angular
   ```

4. Load the sample builds into the database:

   ```
   node seed/seedBuilds.js
   ```

5. Start the server:

   ```
   npm start
   ```

6. Open http://localhost:3000 in your browser.

## Project structure

- `app.js`: sets up Express, sessions, Passport and the routes. Also starts the https server on port 8443 when the certificate files exist.
- `app_server/`: routes, controllers, models and Pug views.
- `app_public/`: the Angular app. It builds to `app_public/build`.
- `public/`: static files such as the stylesheet.
- `seed/`: the script that loads sample builds.
- `postman/`: the Postman API tests.
- `sslcert/`: the self-signed key and certificate. This folder is not in git.
- `bin/www`: starts the http server on port 3000.

## Authentication

| Method | Path | What it does |
| --- | --- | --- |
| GET | /register | Shows the register page |
| POST | /register | Creates a user and logs them in |
| GET | /login | Shows the login page |
| POST | /login | Logs the user in |
| GET | /logout | Logs the user out |

Passwords are hashed and salted by passport-local-mongoose. The plain password is never stored. The `/dashboard` page needs a login. If you are not logged in, you go to `/login`.

## API endpoints

All API paths start with `/api`. The builds API is read only. Any other method on the builds paths returns 405.

| Method | Path | Status codes | Notes |
| --- | --- | --- | --- |
| GET | /api/builds | 200, 400, 500 | Optional `?category=` with Exterior, Engine, Interior or Other. Any other value returns 400. |
| GET | /api/builds/:buildid | 200, 400, 404, 500 | 400 for an invalid id, 404 when the build is not found |
| POST | /api/register | 201, 400, 409, 500 | Body: `username` and `password` (at least 8 characters). 409 when the username is taken. |
| POST | /api/login | 200, 401, 500 | Body: `username` and `password`. 401 for a wrong username or password. |

## Angular

- The About page is an Angular app. Express serves it at `/about` on port 3000.
- The builds list component (`app_public/src/app/builds-list`) shows the builds. It gets them from `/api/builds` through the `BuildsData` service (`app_public/src/app/builds-data.ts`).

## Security

- **Passwords:** stored as a salted hash by passport-local-mongoose. Plain text passwords are never saved.
- **Sessions:** express-session with a MongoDB store. The session secret comes from `.env`. The cookie lasts one day.
- **Protected dashboard:** `/dashboard` needs a login.
- **SSL:** when `sslcert/key.pem` and `sslcert/cert.pem` exist, the app also serves https on https://localhost:8443. The certificate is self-signed, so the browser shows a warning. The `sslcert/` folder is in `.gitignore`, so it is never committed. Render gives https itself, so the live site does not need this.

## Testing

The Postman collection is in `postman/collections/Car Builds API`. It covers:

- GET all builds, GET one build, a bad id and a missing id
- The `?category=` filter, with a valid and an invalid category
- Register: a new user, a duplicate user, a short password and an empty body
- Login: correct details, a wrong password and an empty body
- The read only rule: POST and DELETE on builds return 405

## Deployment

The app is hosted on Render.

- Set `MONGODB_URI` and `SESSION_SECRET` as environment variables in the Render dashboard.
- Set `NODE_ENV` to `production`. The app uses the Render address for the API only when this is set.
- In MongoDB Atlas, allow network access from Render.
