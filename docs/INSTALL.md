# Running Denofy on a server

You need a server, a domain that points to it, and about 15 minutes. The [installer](#with-the-installer) does the work on Linux with systemd, such as Debian, Ubuntu or Fedora. It can also use [Docker](#with-docker). If Denofy runs already but has no database yet, you set up the rest [in the browser](#in-the-browser). Or you do everything [by hand](#by-hand).

**Denofy is in beta.** Try it out, but don't rely on it for a forum you depend on yet. The installer is tested automatically with every change, but nobody has reported yet how it does on a public server. Make a copy of a server that already does other work before you run it there.

Before you invite anyone, go through the [checklist](#before-you-open).

## With the installer

```bash
git clone https://github.com/Denofy/Denofy
```

```bash
sudo sh Denofy/install.sh
```

It asks for the domain, for your [database](SETTINGS.md#database) if you have one, for a mail server if you have one, and whether to set up the web server Caddy, which takes care of HTTPS. Then it shows what it is going to do and waits for your yes. Before the forum starts, it asks for your name, email address and password and creates your account, which administers the forum. So nobody can be faster than you.

Without a database of your own, it installs PostgreSQL from the packages of your system and creates the database `denofy` in it. Only the user `denofy` on this server can open it, so there is no password.

What it sets up:

| | |
| --- | --- |
| `/opt/denofy` | The program. It belongs to root, so the forum can't change its own code. The last three versions stay |
| `/opt/denofy/own` | Your own [extensions](EXTENSIONS.md), [themes](THEMES.md) and [languages](TRANSLATING.md). Updates leave this folder alone |
| `/etc/denofy.env` | The settings. After a change: `sudo systemctl restart denofy` |
| `/var/lib/denofy` | Uploaded files and backups |
| PostgreSQL | Accounts, posts and settings, in the database `denofy`, unless you named another one |
| `denofy` | A command for updates, backups, members and more: `sudo denofy help` |

If there is no Node.js 22.20 or later, the installer gets the official one from nodejs.org, checks it, and keeps it in `/opt/denofy`. It doesn't touch a Node.js that is there already.

Run the installer again to repair something. It never overwrites the database, uploads or settings. A forum you installed [by hand](#by-hand) in `/opt/denofy` is taken over: the old program moves to `/opt/denofy-by-hand`, data and settings stay. A forum with SQLite, from before 0.10, [moves to the database server](BACKUPS.md#from-sqlite-to-a-database-server).

The source code from git doesn't contain the two packages that talk to the databases. The installer gets them from npmjs.org and compares them with the checksums in `package-lock.json`. Signed releases contain them already.

**Without questions**, for example in a script. The mail server and the database come from variables, because everyone on the server can read options:

```bash
sudo DATABASE_URL='mysql://denofy:password@localhost/denofy' SMTP_URL='smtp://user:password@mail.example.org:587' sh install.sh --domain forum.example.org --caddy --mail-from forum@example.org --yes
```

Without `DATABASE_URL`, PostgreSQL is installed. Your account comes from the variables `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`. Without them, open `/setup` right after the installation, before somebody else does.

`sh install.sh --help` lists all options, among them `--url` for a network at home without a domain.

**With a signed release** you don't need the source code. There is none yet. As soon as there is one, download the installer, read it, and run it. It checks the signature of everything it gets:

```bash
curl -fsSLO https://github.com/Denofy/Denofy/releases/latest/download/install.sh
```

```bash
less install.sh
```

```bash
sudo sh install.sh
```

In one line, if you trust the source and don't want to read it: `curl -fsSL https://github.com/Denofy/Denofy/releases/latest/download/install.sh | sudo sh`

**Removing it:** `sudo sh /opt/denofy/current/uninstall.sh` removes the program and keeps your data and settings. Only with `--delete-data` are they deleted, too, together with the database that the installer created. One on another server stays.

## With Docker

You need Docker with the Compose plugin. In the folder with the source code:

```bash
sh install.sh --docker
```

This asks for the domain and the mail server, writes both to the file `.env` with a new password for the database, asks for your account, and starts everything. Run it again to update.

It does what you can also do yourself. Create `.env`:

```ini
DOMAIN=forum.example.org
DB_PASSWORD=a long password of letters and digits
SMTP_URL=smtp://user:password@mail.example.org:587
MAIL_FROM=forum@example.org
```

`DB_PASSWORD` is for PostgreSQL, which runs in a container of its own that only the forum can reach. Set it once, before the first start. To use another server, add `DATABASE_URL`, see [Database](SETTINGS.md#database).

Leave out the two mail lines if you don't have a mail server yet, or if you would rather set it up under **Admin → Email** later. Special characters in the password must be URL-encoded, for example `%40` for `@`. If the password then contains a `$`, put the whole value in single quotes. Then:

```bash
docker compose up -d --build forum
```

```bash
docker compose exec forum node src/cli.ts member:add YOUR-NAME you@example.org
```

```bash
docker compose up -d
```

The second command asks for a password and creates the first account, which administers the forum. The third one starts Caddy, and only then can others reach the forum. This order matters: while there is no account, the page `/setup` gives the administration to whoever opens it first.

Caddy gets the HTTPS certificate on its own. The database is in the volume `database`, uploads and backups are in the volume `forum`. Your own extensions, themes and languages belong in `own/extensions`, `own/themes` and `own/languages`. After adding one, run `docker compose restart forum`.

## In the browser

Denofy that starts without a `DATABASE_URL` shows an installer instead of the forum. This suits your own computer, a hosting platform that builds the `Dockerfile`, and an installation by hand. `install.sh` and `compose.yaml` choose the database themselves, so there you don't see it.

**Open the page right after the start.** Until the first account exists, whoever opens it first can set up the forum. On a public server, let your web server pass on only your own address until then.

1. **Check.** The page says whether Denofy can store files, how much space is free, and whether something is missing.

![The first page of the installer: four checks of the server with a tick, and a button to continue](images/installer-check.webp#gh-light-mode-only)![The first page of the installer: four checks of the server with a tick, and a button to continue](images/installer-check-dark.webp#gh-dark-mode-only)

2. **Database.** Choose PostgreSQL, MySQL or MariaDB and enter the data of an empty [database](SETTINGS.md#database), or its complete address. Denofy tries it out first and says what is wrong if it doesn't fit. A database that belongs to another program is refused. If there is a Denofy forum in it, you are asked whether to go on with it.

   Below that, enter the address that visitors use. If your own web server stands in front, a checkbox appears that takes the addresses of visitors from it.

![The form for the database: system, server, port, name, user, password, and the address of the forum](images/installer-database.webp#gh-light-mode-only)![The form for the database: system, server, port, name, user, password, and the address of the forum](images/installer-database-dark.webp#gh-dark-mode-only)

3. **Your account.** It administers the forum.

![The form for the first account: name, email and password](images/installer-account.webp#gh-light-mode-only)![The form for the first account: name, email and password](images/installer-account-dark.webp#gh-dark-mode-only)

4. **First steps** help with the name, email, the first forums and who may join.

Your entries are in the file `server.json` in the data folder (`DATA_DIR`). It contains the password of the database, so only the user of the forum can read it. Environment variables come first: if `DATABASE_URL`, `BASE_URL` or `TRUST_PROXY` is set, it counts instead of the entry. To change an entry, change the file and restart the forum.

In a container, the data folder needs a permanent volume, otherwise uploads and this file are gone with the next update. The installer warns you if there is none.

If the data folder already holds files or backups of a forum, the installer doesn't open. The forum then says that `DATABASE_URL` is missing, so that nobody can set up a new forum in place of yours.

## By hand

You need [Node.js](https://nodejs.org) 22.20 or later and an empty [database](SETTINGS.md#database). These steps are for a Linux server with systemd.

1. Create a user and put the source code in `/opt/denofy`. Then get the packages that talk to the databases:

   ```bash
   sudo useradd --system --home-dir /var/lib/denofy --create-home denofy
   ```

   ```bash
   cd /opt/denofy && sudo npm ci --omit=peer --ignore-scripts
   ```

2. Create `/etc/denofy.env`. Only root should be able to read it (`chmod 600`):

   ```ini
   NODE_ENV=production
   BASE_URL=https://forum.example.org
   TRUST_PROXY=1
   DATABASE_URL=postgres://denofy:password@localhost/denofy
   DATA_DIR=/var/lib/denofy
   SMTP_URL=smtp://user:password@mail.example.org:587
   MAIL_FROM=forum@example.org
   ```

   Leave out `BASE_URL`, `TRUST_PROXY` and `DATABASE_URL` to enter them [in the browser](#in-the-browser) instead.

3. Create `/etc/systemd/system/denofy.service`:

   ```ini
   [Unit]
   Description=Denofy
   After=network.target postgresql.service mysql.service mariadb.service

   [Service]
   User=denofy
   WorkingDirectory=/opt/denofy
   EnvironmentFile=/etc/denofy.env
   ExecStart=/usr/bin/env node --disable-warning=ExperimentalWarning src/main.ts
   Restart=on-failure
   UMask=0077
   NoNewPrivileges=true
   ProtectSystem=strict
   ProtectHome=true
   PrivateTmp=true
   ReadWritePaths=/var/lib/denofy

   [Install]
   WantedBy=multi-user.target
   ```

4. Start it:

   ```bash
   sudo systemctl enable --now denofy
   ```

5. Put a web server with HTTPS in front of it. Denofy only listens on the same machine, port 8000.

6. Open `/setup` on your forum and create the first account. It administers the forum. Do this right away: whoever opens the page first gets the administration.

Extensions, themes and languages of your own go into the folder `own/` in `/opt/denofy`, so that updates don't mix them up with those of Denofy. The administration can't install updates this way, but shows the commands for it.

## The web server

The installer sets up Caddy if you want. Otherwise, one of these passes the requests on.

### Caddy

The whole `/etc/caddy/Caddyfile`:

```
forum.example.org {
    reverse_proxy 127.0.0.1:8000
}
```

### nginx

You need a certificate first, for example from [Certbot](https://certbot.eff.org).

```nginx
server {
    listen 443 ssl;
    server_name forum.example.org;
    ssl_certificate     /etc/letsencrypt/live/forum.example.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/forum.example.org/privkey.pem;
    client_max_body_size 30m;   # a little more than your largest upload limit

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_http_version 1.1;
        proxy_read_timeout 90s; # live updates send a sign of life every 25 seconds
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
    }
}
server {
    listen 80;
    server_name forum.example.org;
    return 301 https://$host$request_uri;
}
```

`TRUST_PROXY=1` tells Denofy to believe the last address in `X-Forwarded-For`. Only set it if requests really go through your own proxy, and never make port 8000 reachable from outside. Otherwise anyone can pretend to have any address.

**Cloudflare** in front of your proxy works without further settings: if the last address in `X-Forwarded-For` belongs to Cloudflare, Denofy takes the visitor's address from `CF-Connecting-IP`. In Cloudflare, set **SSL/TLS** to **Full (strict)** and turn **Email Address Obfuscation** off, because it changes the pages. Leave **Rocket Loader** off, too: it puts scripts into the pages that Denofy doesn't allow. **Web Analytics** by Cloudflare is turned on in **Admin → Technology → Analytics and ads** with its token, not with the automatic setup, and **Turnstile** under **Admin → General → Settings → Protection**. Name Cloudflare in your privacy policy.

If another service such as a CDN stands in front of your proxy, configure the proxy so that it passes on the visitor's real address. Otherwise all visitors share the CDN's address and its limits.

With `BASE_URL` starting with `https://`, Denofy tells browsers to use only HTTPS for this domain for the next half year. If something else on the same domain still needs plain HTTP, for example on another port, move it first.

## Before you open

- **Admin > System** shows what is still missing on the server.
- **Two-factor login** for yourself, under Settings > Security. Then make it mandatory for the team.
- **Admin > Pages:** terms of use, rules, privacy policy and, depending on your country, an imprint. The starting texts help you, but are not legal advice.
- **Send a test email** in the admin area.
- **Restore a backup once** on another machine, see [BACKUPS.md](BACKUPS.md). Only then do you know that it works.
- **Against spam:** a new forum lets the browser do a small calculation at sign-up, and a moderator approves the first post of every member and links in the first three. Look into **Moderation** regularly, or change this under **Admin > General > Settings > Protection**. A question at sign-up that only people in your field can answer helps, too.

## Monitoring

`/health` answers with status 200 and `{"ok":true}` when the forum and its database work, also during maintenance. Point your monitoring service there.

## The catalogue

Under **Admin → Extensions** and **Admin → Themes**, you can have the forum fetch the list of plugins and themes from [forum.denofy.com](https://forum.denofy.com/plugins), when you press the button or once a day. It then tells administrators about new versions. That server sees the address of yours. Nothing else is sent, not even which extensions you use. `CATALOGUE_URL=off` removes this altogether, and another address uses the catalogue of another forum.

## Limits for visitors

Visitors without an account can open 120 pages per minute (`GUEST_LIMIT`). Everybody can search 20 times per minute, because a search is the most work for the database. IPv6 addresses are counted per /64 network. When the server can't keep up, members are served first, and guests are asked to come back in a minute. Programs that collect text for AI training are refused by name; you can change that and add more names in the admin area. This stops programs that say who they are. Those that pretend to be a normal browser and use many addresses are only slowed down.
