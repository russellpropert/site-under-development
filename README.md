# site-under-development

This is a simple page that lets the user know the site is under development. It shows a short message over a spinning gradient background and includes a matching 404 page.

![Screenshot of the site-under-development page: white text over a purple-to-blue gradient.](https://d239iudnqz2nm2.cloudfront.net/github/site-under-development/readme/site-under-development-screenshot.png)

## Features

- Full-screen gradient background that rotates once every 60 seconds.
- Matching 404 page with a link back to the home page.
- Detects the user's `prefers-reduced-motion` setting. When detected, the background stays still and the Home button doesn't grow on hover or focus.
- Plain HTML and CSS with no build step and no dependencies.

## How to Run

Because of the root-relative paths used in `index.html` and `404.html`, you will need to use a local server. Run one of these from the project folder:

```sh
npx http-server
# http://localhost:8080
```

```sh
python3 -m http.server
# http://localhost:8000
```

## Nginx Server Block

Here is a simple Nginx HTTP server block to demonstrate how to set up 404 handling.

- `listen 80`: In production, you'll want to listen on 443 and set up a TLS certificate.
- `server_name`: Your domain.
- `root`: The folder from which Nginx serves the files.
- `index`: Name of the `index` file.
- `location / { try_files $uri $uri/ =404; }`: This is a common default configuration for Nginx. It returns a 404 status if the URI does not exist.
- `error_page 404 /404.html`: Serves the `404.html` page when returning a 404 status.
- `location = /404.html { internal; }`: Limits page access to internal redirects. This returns a 404 status even if the user visits `example.com/404.html`.

```nginx
server {
  listen 80;
  server_name example.com;
  root /var/www/site-under-development;
  index index.html;

  location / {
    try_files $uri $uri/ =404;
  }

  error_page 404 /404.html;

  location = /404.html {
    internal;
  }
}
```
