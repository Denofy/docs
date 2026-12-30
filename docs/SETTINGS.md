# Server settings

These are set where the forum is started: as environment variables, with the installer in `/etc/denofy.env`. Everything else is in the administration.

Without `DATABASE_URL`, a new forum asks for the database and its address [in the browser](INSTALL.md#in-the-browser) and keeps both in `server.json` in `DATA_DIR`. A variable that is set comes first.

| Variable | Meaning | Default |
| --- | --- | --- |
| `PORT`, `HOST` | Address Denofy listens on | `8000`, `127.0.0.1` |
| `BASE_URL` | Public address. With `https://`, cookies are only sent encrypted | empty |
| `SMTP_URL` | Mail server, if it isn't set up in the administration, see [Email](#email) | empty |
| `MAIL_FROM` | Sender address, e.g. `forum@example.org` | empty |
| `MAIL_DIR` | For development: write emails to this folder instead of sending them | empty |
| `TRUST_PROXY` | `1` if your own proxy sets `X-Forwarded-For`. Cloudflare in front of it is recognised, see [INSTALL.md](INSTALL.md) | off |
| `DATABASE_URL` | Where the database is, see [Database](#database) | what was entered in the browser |
| `DATA_DIR` | Folder for uploads, backups and copies of pictures | `data/` |
| `FILES_DIR` | Folder for uploaded files | `files/` in `DATA_DIR` |
| `FORUM_DB` | Only for forums from before 0.10: the old database file, which [moves by itself](BACKUPS.md#from-sqlite-to-a-database-server) | `forum.db` in `DATA_DIR` |
| `FORUM_OWN` | Folder for your own `extensions/`, `themes/` and `languages/`. Updates leave it alone | `own/` |
| `FORUM_EXTENSIONS` | Folder with extensions | `extensions/` |
| `FORUM_THEMES` | Folder with themes | `themes/` |
| `SAFE_MODE` | `1` starts without extensions, themes and own CSS, to repair something | off |
| `BACKUP_DIR` | Folder for the daily backups, `off` for none | `backups/` in `DATA_DIR` |
| `BACKUP_COPY` | Another place for encrypted copies of the backups and the uploaded files, see [A copy in another place](BACKUPS.md#a-copy-in-another-place) | none |
| `BACKUP_COPY_KEY` | The password for these copies, at least 16 characters. Keep it somewhere else, too | none |
| `CATALOGUE_URL` | Where to look for plugins and themes, `off` for nowhere, see [The catalogue](INSTALL.md#the-catalogue) | `https://forum.denofy.com/plugins` |
| `PRIVATE_NETWORK` | `1` lets webhooks, login services and feeds reach addresses on your internal network | off |
| `GUEST_LIMIT` | Pages per minute for a visitor without an account, `0` for no limit | `120` |
| `RELEASES_URL`, `RELEASE_KEY` | For your own releases, see [RELEASING.md](RELEASING.md) | those of Denofy |
| `NODE_ENV` | `production` disables sample data and enables caching | empty |

For a real server, follow [INSTALL.md](INSTALL.md): with the installer, with Docker, or by hand. Backups and updates are described in [BACKUPS.md](BACKUPS.md).

## Database

Denofy needs an empty database in PostgreSQL 14, MySQL 8.0 or MariaDB 10.6, or anything later. It creates its tables at the first start.

| Database | `DATABASE_URL` |
| --- | --- |
| PostgreSQL | `postgres://user:password@host/name` |
| MySQL | `mysql://user:password@host/name` |
| MariaDB | `mariadb://user:password@host/name` |

- Special characters in the user name or password must be URL-encoded, for example `%40` for `@`.
- Another port follows the host: `host:5433`.
- **On another machine,** encrypt the connection: add `?sslmode=verify-full` for PostgreSQL, or `?ssl=1` for MySQL and MariaDB. Both check the certificate. If your own authority has signed it, name its file in `NODE_EXTRA_CA_CERTS`.
- **MySQL 8 without encryption** on another machine or in another container needs `?allowPublicKeyRetrieval=true`. Use that only if nobody else can get into the network between the two, for example one of Docker: somebody there could find out the password.
- **Through a socket** on the same machine: `postgres://user@/name?host=/var/run/postgresql` or `mysql://user@localhost/name?socket=/run/mysqld/mysqld.sock`.
- The user needs all rights in this one database and none in others. Keep the address secret, it contains the password.
- Keep the database close to the forum, best on the same machine or in the same network. Every page asks it several times, one after the other.

How to create one, with a password of your own:

```sql
-- PostgreSQL
CREATE USER denofy PASSWORD 'your password';
CREATE DATABASE denofy OWNER denofy ENCODING 'UTF8' TEMPLATE template0;
```

```sql
-- MySQL and MariaDB
CREATE DATABASE denofy CHARACTER SET utf8mb4;
CREATE USER denofy@localhost IDENTIFIED BY 'your password';
GRANT ALL ON denofy.* TO denofy@localhost;
```

## Email

Email is optional. Without it, the forum works, but administrators have to hand out password reset links themselves.

Set it up under **Admin → Email**: server name, encryption, user name, password and sender address, as your email provider gives them. **Test and save** sends an email to you first and saves nothing if that fails. It works at once, without a restart. Only full administrators can open this page. `BASE_URL` has to be set, because links in emails start with it.

- The password is saved in the database, so it is in the backups, too. The administration never shows it again.
- If you no longer get in because emails don't arrive, turn it off where the server runs and restart the forum: `npm run denofy -- settings smtpHost ""`

Or set it where the forum is started. What is saved in the administration counts first:

```bash
SMTP_URL="smtp://user:password@mail.example.org:587" MAIL_FROM="forum@example.org" BASE_URL="https://forum.example.org" npm start
```

- `smtp://` uses STARTTLS (port 587), `smtps://` is encrypted from the start (port 465). Denofy refuses to send unencrypted, except to a mail server on the same machine.
- In `SMTP_URL`, special characters in the user name or password must be URL-encoded, for example `%40` for `@`.
- Check the setup with the test email in the admin area. Emails that can't be delivered are retried for about 15 hours.
- If a mail server refuses the address of a member, for example because the mailbox doesn't exist, the member sees a note on every page and you see how many there are under **Admin → Overview**. After refusals on three days in a row, the address only gets what its owner asks for, such as a link for a new password. As soon as one email is accepted, everything is as before. Refusals that are about your forum, such as a wrong login or a block list, don't count.
- Many mail providers accept every email first and send a message back later if it can't be delivered. They go to the sender address, which Denofy doesn't read. But your provider can also [report them to the forum](#emails-that-come-back-later).
- Members have to confirm their address before they can post. This also applies to existing accounts once you turn email on. Administrators are exempt, and you can switch it off in the admin area.
- To try it without a mail server: `MAIL_DIR=data/mails npm start`. Without `SMTP_URL`, this counts before the administration, so a copy of your forum for trying things out sends nothing to your members.

### Emails that come back later

Under **Admin → Email**, press **Turn on** below **Emails that come back later**. You get a secret address. Enter it at your provider as a webhook for bounces and complaints. It works with Amazon SES, Brevo, Mailgun, Mailjet, Postmark and SendGrid.

- An address that doesn't exist only gets what its owner asks for, as with a refusal by the mail server.
- Whoever marks an email as spam gets no more notifications by email.
- **New address** makes the old one useless, for example if somebody else has seen it.

### How emails look

Emails take their colours, header and corners from your forum. **Admin → Email design** changes that, with a preview in light and dark:

- **Colours:** those of the forum, or two of your own. Colours that would be hard to read are made darker, or lighter in dark mode.
- **Header:** plain, in colour or none, with your logo or the name. The logo comes from **Admin → Style** and has to be PNG, JPEG or WebP, because mail programs don't show SVG. They load it from your forum, with the same address for everybody, so it doesn't tell you who opened an email.
- **Text at the end of every email:** for example who runs the forum. Addresses become links.
- **Only text** sends emails without a design. With a design, the text is always part of the email, too, for programs that show nothing else.

What the emails say is under **Admin → Texts of the interface**.
