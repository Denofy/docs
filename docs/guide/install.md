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

Then tell Denofy where it is. This counts for the terminal you are in, so repeat it in a new one:

```bash
export DATABASE_URL=postgres://denofy:try@localhost/denofy
```

You have PostgreSQL, MySQL or MariaDB already? Use an empty database in it, see [Database](../SETTINGS.md#database).

**3. Add sample content, if you like**

```bash
npm run seed
```

This creates some forums, topics and members. You can log in as `Admin` with the password `denofy-demo-123`. Everybody knows this password, so never use the samples on a real server.

**4. Start it**

```bash
npm start
```

Open <http://localhost:8000>. Without the sample content, the forum asks you to create the first account. That account is the administrator.

To stop the forum, press <kbd>Ctrl</kbd> + <kbd>C</kbd>. Everything you wrote is kept in the database, and uploads in the folder `data`. To start from nothing, delete that folder and the database with `docker rm -fv denofy-try`, then begin again with step 2.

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
| “DATABASE_URL is missing” | Type the line with `export` from step 2 again, in the same terminal |
| Port 8000 is taken on your computer | Start with another one: `PORT=8001 npm start` |
| You forgot your password | `sudo denofy member:password YOUR-NAME`, or on your computer `npm run denofy -- member:password YOUR-NAME` |

## Where to go from here

- [Installation in detail](../INSTALL.md): installing by hand, nginx, monitoring, running the installer without questions
- [Server settings](../SETTINGS.md), including email
- [Backups and updates](../BACKUPS.md)
- [Create a theme](theme.md) or [a plugin](plugin.md)
