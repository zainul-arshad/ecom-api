# Ecom API

Simple Express-based API scaffold for the Ecom project.

## Setup

```bash
npm install
npm run dev
```

## Environment variables

The app requires the following environment variables (a `.env` file works):

```bash
DATABASE_URL=mysql://user:pass@host:port/dbname
JWT_SECRET=some_long_random_value
PORT=3000            # optional override
NODE_ENV=development # optional
```

`JWT_SECRET` is used to sign/verify JSON Web Tokens issued during login. Change it before deploying.

### Login example

Once a user exists in the database (seeded or created manually) you can obtain a token:

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@ecom.local","password":"Admin@123"}'
```

A successful response looks like:

```json
{
  "token": "<jwt...>",
  "user": { "id": 1, "email": "admin@ecom.local", "name": "Admin User", ... }
}
```

Include the token on protected requests with an `Authorization: Bearer <token>` header.
