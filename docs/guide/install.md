---
title: Install Denofy
description: Try Denofy on your own computer, then put it online with the installer or with Docker.
---

# Install Denofy

There are two ways to begin. To look around or to write a plugin, [try it on your computer](#try-it-on-your-computer). To open a forum for others, [put it online](#put-it-online).

**Denofy is in beta.** Try it out, but don't rely on it for a forum you depend on yet. The installer is tested automatically with every change, but nobody has reported yet how it does on a public server. Make a copy of a server that already does other work before you run it there.

## Try it on your computer

You need [Git](https://git-scm.com) and [Node.js](https://nodejs.org) 22.20 or later. `node --version` shows which one you have. The easiest way to a database is [Docker](https://docs.docker.com/get-docker/).

**1. Get Denofy**

```bash
git clone https://github.com/Denofy/Denofy
cd Denofy
npm ci --omit=peer
```

The last line gets the two packages that talk to the databases.

**2. Start a database**

```bash
docker run -d --name denofy-try -p 127.0.0.1:5432:5432 -e POSTGRES_USER=denofy -e POSTGRES_PASSWORD=try postgres:17-alpine
```

You have PostgreSQL, MySQL or MariaDB already? Use an empty database in it, see [Database](../SETTINGS.md#database).

**3. Start it**

```bash
npm start
```

Open <http://localhost:8000>. An installer in the browser leads you through the rest.

**4. Check**

![The first page of the installer: four checks of the server with a tick, and a button to continue](../images/installer-check.webp#gh-light-mode-only)![The first page of the installer: four checks of the server with a tick, and a button to continue](../images/installer-check-dark.webp#gh-dark-mode-only)

If something is missing, the page says what to do. Otherwise, press **Continue**.

**5. Enter the database**

![The form for the database: system, server, port, name, user, password, and the address of the forum](../images/installer-database.webp#gh-light-mode-only)![The form for the database: system, server, port, name, user, password, and the address of the forum](../images/installer-database-dark.webp#gh-dark-mode-only)

With the database from step 2, everything is filled in already except the password, which is `try`. Denofy tries the connection out and says what is wrong if it doesn't work.

**6. Create your account**

![The form for the first account: name, email and password](../images/installer-account.webp#gh-light-mode-only)![The form for the first account: name, email and password](../images/installer-account-dark.webp#gh-dark-mode-only)

This account is the administrator. After that, **First steps** asks for the name of the forum, its language, the first forums and who may join:

![First steps in the administration: name, description and language of the forum](../images/installer-steps.webp#gh-light-mode-only)![First steps in the administration: name, description and language of the forum](../images/installer-steps-dark.webp#gh-dark-mode-only)

To stop the forum, press <kbd>Ctrl</kbd> + <kbd>C</kbd>. Everything you wrote is kept in the database, and uploads in the folder `data`. To start from nothing, stop the forum, delete that folder and the database with `docker rm -fv denofy-try`, then begin again with step 2.

### With sample content instead

To look around in a forum that is already in use, fill the empty database before the first start:

```bash
export DATABASE_URL=postgres://denofy:try@localhost/denofy
npm run seed
npm start
```

This creates some forums, topics and members. You can log in as `Admin` with the password `denofy-demo-123`. Everybody knows this password, so never use the samples on a real server. The line with `export` counts for the terminal you are in, so repeat it in a new one.

## Put it online

You need:

- a Linux server on which you can use `sudo`, for example with Debian, Ubuntu or Fedora
- a domain that points to this server
- about 15 minutes

**1. Get Denofy on the server**

```bash
git clone https://github.com/Denofy/Denofy
```

**2. Start the installer**

```bash
sudo sh Denofy/install.sh
```

It asks a few questions:

| Question | What to answer |
| --- | --- |
| Domain | The address of your forum, for example `forum.example.org` |
| Database | Leave it empty, and the installer sets up PostgreSQL. Or the address of one you have, see [Database](../SETTINGS.md#database) |
| Mail server | The access data from your mail provider. You can leave it out and add it later |
| Set up Caddy? | Yes, unless another web server runs on this machine already. Caddy takes care of HTTPS |
| Your account | Name, email address and password. This account is the administrator |

Before anything changes, the installer shows its plan and waits for your yes.

**3. Open your forum**

Go to your domain and log in. **First steps** helps you with the name, the first forums and who may join.

### With Docker instead

You need Docker with the Compose plugin. The questions are the same:

```bash
git clone https://github.com/Denofy/Denofy
cd Denofy
sh install.sh --docker
```

### On a hosting platform

Platforms such as Coolify build the `Dockerfile` in the source code. Give the folder `/data` a permanent volume, start Denofy, and open its address right away: the same installer as [on your computer](#try-it-on-your-computer) asks for the database and your account. Until your account exists, whoever opens the page first can set up the forum.

## Before you invite people

1. Open **Admin → System**. It names what is still missing on your server.
2. Turn on two-factor login for yourself, under **Settings → Security**.
3. Write your rules and your privacy policy under **Admin → Pages**.
4. Send yourself a test email from the admin area.
5. Copy the [backups](../BACKUPS.md) to another machine.

## If something doesn't work

| Problem | What helps |
| --- | --- |
| The forum doesn't start, or an error appears | With the installer, `sudo denofy log` shows what the forum says |
| The browser warns about the certificate | The domain has to point to your server. A new domain can take some hours |
| The installer opens instead of the forum with sample content | Type the line with `export` again, in the same terminal |
| “There are files of a forum in …” | The forum doesn't know its database any more. Set `DATABASE_URL` again, see [In the browser](../INSTALL.md#in-the-browser) |
| Port 8000 is taken on your computer | Start with another one: `PORT=8001 npm start` |
| You forgot your password | `sudo denofy member:password YOUR-NAME`, or on your computer `npm run denofy -- member:password YOUR-NAME` |

## Where to go from here

- [Installation in detail](../INSTALL.md): installing by hand, nginx, monitoring, running the installer without questions
- [Server settings](../SETTINGS.md), including email
- [Backups and updates](../BACKUPS.md)
- [Create a theme](theme.md) or [a plugin](plugin.md)
