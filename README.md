# Lab 10 - Authentication (ready project)

Run these in the VS Code terminal, inside this folder, one by one:

```
npm install
npx drizzle-kit generate --name auth
npx drizzle-kit migrate
npx tsx scripts/hash.mts
npm run dev
```
Open http://localhost:3000/register -> create account -> http://localhost:3000/login -> /account.

Stop the server (Ctrl+C), then:
```
npx tsx scripts/show-users.mts
npx tsx scripts/jwt.mts
```
Then commit and push:
```
git add .
git commit -m "Lab 10: authentication"
git push
```
Answers: AUTH-NOTES.md  |  AI usage: AI-USAGE.md
