# Cyber Basics

[Open Cyber Basics](https://garthheff.github.io/cyber-basics/) to practise everyday online safety decisions with fictional accounts and messages.

To run the lessons locally, use `docker compose up -d --build lessons` and open http://127.0.0.1:8081/.

- **Password Security** follows a fictional shop account through 11 steps, including a comparison of storage methods, login, password reuse, MFA, vault safety and a fictional breach report.
- **Spotting Phishing** has three practice messages, optional clues, feedback for each choice, a recap and replay.
- **Browser Safety** uses a pretend shop to explain session cookies, tickets, MFA, signing out, verification scams, permissions and public Wi-Fi. Its nine steps include a two-stage ClickFix example, an HTTP and HTTPS comparison, a simulated certificate warning, an action plan and a recap. Each practice sign-in gets a fictional session ID held in memory. The simulation never contacts a shop, touches the clipboard, runs commands, sets cookies or requests device permissions.
- **Email Security** uses a fictional inbox to show what messages reveal, where a password reset goes and which accounts Alex could recover without email. Practise protecting the inbox and responding to unfamiliar sent mail. The six steps use local examples and never send mail or change any account settings.
- **Get help** provides immediate steps and links to Australian guidance. The only external links are guidance pages, including Chrome help in Browser Safety.

The homepage lists future lessons separately. Cards marked **To be built** are placeholders with no active links.

Use invented details only. The lesson deliberately displays examples in plaintext. The browser performs the password check locally using Web Crypto and keeps practice state in memory until refresh. The MFA prompt is a demonstration and does not validate any real codes. Report figures are illustrative. The lessons require no account, server database or live breach data.

Run `docker compose run --rm --build browser-tests` for the browser tests. Run `docker compose run --rm --build test` for TypeScript and the production build.

## GitHub Pages

The lessons run entirely in the browser. Relative links and assets let the same build work at
`https://OWNER.github.io/REPOSITORY/` or at the root of a domain. Lesson URLs use query
strings such as `?browser`, so refreshing a lesson needs no server rewrite.

1. In the GitHub repository, open **Settings → Pages** and select **GitHub Actions** as the source under **Build and deployment**.
2. Push the project to the default branch. If it is already there, open **Actions → Deploy Cyber Basics to GitHub Pages → Run workflow** and select the default branch.
3. Open the site URL shown by the deployment. Use HTTPS so the password lesson can use Web Crypto.

Each subsequent push to the default branch builds the site with Node.js 22 and runs the browser
tests. Only the tested `dist/` directory is deployed. The workflow uses GitHub’s built-in
permissions and needs no personal access token or Docker server.

To run the production build and browser tests locally under a sample repository path, use
`docker compose run --rm --build browser-tests npm run test:pages`.

GitHub Pages does not load `nginx.conf`. Production HTML includes a content security policy and a
no-referrer policy. The local server’s framing restriction and `nosniff` header require HTTP
headers and cannot be set through HTML.
