# Experiment 3 - Basic HTTP Server

HTTP server made with `http.createServer()`. It responds with "Hello World" and sends the status code and headers.

## Run

```
node server.js
```

Open http://localhost:3000

| Route | Status | Response |
|---|---|---|
| / | 200 | Hello World |
| /headers | 200 | request headers as JSON |
| any other | 404 | 404 Not Found |

## Output

```
$ curl -i http://localhost:3000/
HTTP/1.1 200 OK
Content-Type: text/plain
X-Course: FSD Workshop
Date: Tue, 29 Dec 2026 18:00:17 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 11

Hello World
```
