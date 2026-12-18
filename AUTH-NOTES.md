# AUTH-NOTES.md – Lab 10: Authentication

## Task 5: Session or JWT?

| Question | Session | JWT |
|---|---|---|
| **Where are the user details kept?** | On the server, in the `sessions` database table. The browser only holds a random ticket (the cookie), and the table row links that ticket to a user. | Inside the token itself (the payload, e.g. `sub`, `role`, `exp`). The browser carries the details; the server stores nothing. |
| **Is the database checked on every request?** | Yes. The server hashes the cookie value and looks up the matching row (and joins `users`) on every request. | No. The server only recomputes the signature and checks `exp`, so no lookup is needed. |
| **Can the server log a user out at once?** | Yes. Deleting the session row makes the cookie useless immediately (this is what Log out does). | Not easily. The token stays valid until it expires unless the server keeps a deny-list, which brings back a database lookup. |
| **What can someone read from the ticket?** | Nothing. It is a random string with no meaning. | Everything in the payload. It is only base64url-encoded and signed, not encrypted, so anyone can read it but nobody can change it without breaking the signature. |

**Result of `scripts/jwt.mts`:** the original token was accepted, the token with the role changed to `admin` was rejected (bad signature), and the old token was rejected (expired). See `evidence/jwt-output.txt`.

## Task 6: "Sign in with Google" and Passkeys

**(a) Does our app see your Google password?**
No. You type your password only on Google's own page, and Google then tells our app who you are, so the app never receives the password.

**(b) What is the ID token for?**
The ID token (OIDC) is a signed statement from Google that tells our app who the user is (for example their name and email), so the app can trust the identity without handling credentials.

**(c) What does `state` protect against?**
It protects against cross-site request forgery (CSRF) in the login flow: the app sends a random `state` value and checks it comes back unchanged, so an attacker cannot trick the browser into finishing a login the user never started.

**(d) Why is a passkey hard to steal with a fake website?**
A passkey's secret key never leaves the device, and it is tied to the real website's domain, so a fake site on another domain gets no valid response and there is no password to type into it or steal.

## Cookie settings (Task 4)

| Setting | Meaning | Why we use it |
|---|---|---|
| `httpOnly` | JavaScript cannot read the cookie. | `document.cookie` does not show `session`, so XSS cannot steal it. |
| `secure` | Sent only over HTTPS (and localhost). | Stops the cookie travelling over plain HTTP. |
| `sameSite: "lax"` | Other websites cannot use it to submit forms as you. | Reduces CSRF. |
| `maxAge` | How long it lasts (one day). | Limits how long a stolen cookie is useful. |

## Password storage (Task 2)

Passwords are never saved. We save `salt:hash` using scrypt with a random 16-byte salt. The same password gives two different hashes (`evidence/hash-output.txt`: "Same text? false"), and verification uses `timingSafeEqual`.

## References
- Lab 10 statement (SSCIT format).
- Node.js `crypto` documentation (scrypt, randomBytes, createHmac, timingSafeEqual).
- RFC 7519 (JSON Web Token); OpenID Connect Core 1.0; W3C WebAuthn.
