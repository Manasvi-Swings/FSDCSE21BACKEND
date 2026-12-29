# Experiment 6 - Express server with HTML pages

Express server that reads HTML files using the fs module and sends them. Each route has its own page.

## Run

```
npm install
node server.js
```

| Route | File |
|---|---|
| / | pages/index.html |
| /about | pages/about.html |
| /contact | pages/contact.html |

Any other route gives a 404 page.
