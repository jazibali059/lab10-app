# AI-USAGE.md

## Week 10 – Authentication (Lab 10)

| Item | Details |
|---|---|
| **AI tool used** | Claude (Anthropic) |
| **What I asked** | To work through the Lab 10 tasks: schema, password hashing, register/login/logout, private page, JWT demo, and the notes. |
| **What the AI produced** | The files listed in README.md, the filled-in Session vs JWT table, and the four short answers on OAuth/passkeys. |
| **What I checked myself** | Ran `scripts/hash.mts` and `scripts/jwt.mts`; ran the migration; registered a user; confirmed only a hash is stored; checked the cookie flags in DevTools; confirmed an old cookie sends me to `/login` after logout. |
| **What I understood / learned** | Why we store hashes with a salt, how a session row differs from a JWT, and what httpOnly / secure / sameSite do. |

> Edit the "checked myself" row to describe what you actually did before submitting.
