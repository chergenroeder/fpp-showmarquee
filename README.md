# Show Marquee website

The source of https://showmarquee.chuckhergenroeder.com. The plugin itself is on the `master` branch.

- `public/`: the site. Plain HTML, CSS and JavaScript, no build step.
- `Caddyfile`, `docker-compose.yml`: the container on the server.
- `install.sh`: starts it and adds its address to the server's shared Caddy, in `/opt/proxy`.

The first time, on the server as root:

    git clone --depth 1 -b website https://github.com/chergenroeder/fpp-showmarquee /opt/showmarquee-site
    sh /opt/showmarquee-site/install.sh

To put a change to the pages live after pushing it:

    git -C /opt/showmarquee-site pull

Visits and button presses are counted by Umami, at https://stats.chuckhergenroeder.com. A link or button with `data-umami-event` is counted under that name.

After a change to `Caddyfile` or `docker-compose.yml`, also run `docker compose up -d --force-recreate` there.
