# Backups and updates

Two things belong together: the **database** with accounts, posts and settings, and the folder **`files`** with everything members uploaded. It is in `DATA_DIR`, or where `FILES_DIR` points. Extensions and server settings are in neither. The folder `pictures` holds copies of pictures from other sites; they are fetched again when needed.

## Backups

Denofy makes a backup of the database every day while it is running, and checks that it can be read. You find the files in the folder `backups` in `DATA_DIR`, or where `BACKUP_DIR` points. It keeps everything from the last week and one backup per week for four more weeks.

**The uploaded files are not in these backups.** Copy the folder `files` yourself, after the database backup. Files never change once they are there, so tools like `rsync` only transfer what is new. Without the folder, everything works after a restore except pictures and attachments.

**Copy both to another machine.** If the disk breaks, backups on the same disk are gone, too. Denofy can do that [by itself](#a-copy-in-another-place). Any other tool will do, for example `rsync` once a night. The files contain personal data, email addresses, password hashes and the secrets below, so store them encrypted or in a place only you can reach.

**Backups contain secrets that can be read.** Passwords, sessions, recovery codes and API keys are only stored as hashes. But the forum has to read some secrets again, so they are in the database and in every backup as they are:

- the keys of the authenticator apps of your members. With them, anybody can make valid codes for the second step of the login. The password is still needed
- the password of the mail server, if you entered it in the administration. What is in `SMTP_URL` is not in the database
- the secrets for logging in with other services, such as Google or Microsoft
- the secrets and addresses of webhooks. For some services, such as Discord, whoever knows the address can write there
- the keys the forum made for itself: for signing logins to other sites, for push messages, and for pictures from other sites

If a backup gets into the wrong hands, change the password of the mail server and the secrets of the login services where they come from, set up the webhooks again with new addresses, and ask everybody with two-factor login to turn it off and on again. The administration can't renew the keys of the forum itself yet.

To make one by hand, use **Admin > System** or the command line. The forum can keep running:

| | |
| --- | --- |
| With the installer | `sudo denofy backup` |
| Docker | `docker compose exec forum node src/make-backup.ts` |
| By hand | `npm run backup` |

A backup is one compressed file of plain text, `forum-….jsonl.gz`. It fits every database Denofy supports, so it is also the way from one to another: make a backup, set the new `DATABASE_URL`, restore. It contains the tables of the forum and of its extensions, nothing else that is in the same database. The words for the search are left out and built anew.

Tools of the database such as `pg_dump` and `mysqldump` work as well, but Denofy can't check or restore their files.

## A copy in another place

Denofy can copy every backup to another place, together with the uploaded files. Everything is encrypted before it leaves the server. Add two [settings](SETTINGS.md) and restart the forum:

```ini
BACKUP_COPY=https://name:password@cloud.example/remote.php/dav/files/name/forum/
BACKUP_COPY_KEY=a long password that you also keep somewhere else
```

| Place | `BACKUP_COPY` |
| --- | --- |
| A folder, for example on another disk | `/mnt/backup/forum`. The user the forum runs as must be allowed to write there |
| WebDAV, for example Nextcloud | `https://name:password@host/folder/`. The folder has to exist |
| Storage that speaks S3 | `s3://key:secret@host/bucket/folder?region=eu-central-1` |

Write special characters in names and passwords as in web addresses, for example `%40` for `@` and `%2F` for `/`.

**Keep the password from `BACKUP_COPY_KEY` somewhere else, too.** It needs at least 16 characters. Without it, nobody can read the copies, not even you.

The copy is made after each daily backup. **Admin → System** shows when the last one was made, and has a button to make one now. If it fails, the reason is in the list of errors on the same page, and after two days the checks there warn, too. The other place keeps the same backups as the forum, and older ones are removed there as well.

Not included are your own extensions, themes and languages, the settings of the server, and the copies of pictures from other sites. With S3, a single file can have up to 5 GB.

### Getting it back

On a new machine, install Denofy, set the same `BACKUP_COPY` and `BACKUP_COPY_KEY`, and stop the forum. Without a name, the command lists what is there:

| | |
| --- | --- |
| With the installer | `sudo denofy fetch-copy latest` |
| Docker | `docker compose run --rm forum node src/fetch-copy.ts latest` |
| By hand | `npm run fetch-copy -- latest`, as the user of the forum and with its settings |

It fetches the backup, the uploaded files and the list of deleted accounts, and puts them where they belong. Then restore the backup as below.

## Restoring

Try this once before you need it, on another machine.

With the installer. Without a file name, this lists the backups:

```bash
sudo denofy restore forum-2026-12-24-030000.jsonl.gz
```

With Docker:

```bash
docker compose stop forum
```

```bash
docker compose run --rm forum node src/restore.ts forum-2026-12-24-030000.jsonl.gz
```

```bash
docker compose start forum
```

By hand, stop the service and run the command as the user the forum runs as, with the same settings:

```bash
sudo systemctl stop denofy
```

```bash
sudo systemd-run --pipe --wait --uid=denofy --working-directory=/opt/denofy --property=EnvironmentFile=/etc/denofy.env /usr/bin/env node src/restore.ts forum-2026-12-24-030000.jsonl.gz
```

```bash
sudo systemctl start denofy
```

Without a file name, the command lists the available backups. A path to a file elsewhere works, too.

What happens:

1. The backup is checked. If it is damaged, or the forum is still running, nothing changes.
2. The current database is kept as `forum-…-before-restore.jsonl.gz`. If it is so broken that this fails, add `--without-copy`.
3. Everybody is logged out. Password links and emails that were waiting back then are dropped. Messages to members that were being sent are stopped.

If you restore on a new machine, put your copy of the folder `files` in `DATA_DIR`, too. On the same machine nothing has to be done: deleted files stay in `files/trash` for 35 days, as long as the oldest backup, and Denofy brings them back at the next start.

Backups from before 0.10, which end in `.db`, can be restored in the same way.

**Deleted accounts stay deleted.** Beside the backups lies `deleted-accounts.jsonl`. It says which accounts were deleted in the last year, by number and without names. At the next start, the forum deletes those again that the backup has brought back. Copy this file together with the backups. Without it, for example on a new machine, delete these accounts again yourself.

Single posts and messages that were deleted after the backup was made are back. If someone had asked for the deletion, delete them again.

## Updating

Read [what has changed](https://github.com/Denofy/Denofy/blob/main/CHANGELOG.md) first. You can go from any version since 0.3 directly to the newest one. A test does this with every change: it updates a forum of each version, opens its pages and compares the database with a new one.

### In the administration

If you used the [installer](INSTALL.md#with-the-installer), **Admin → System** shows new versions and what is in them. **Install** asks for your password, and about a minute later the new version runs. On the server, `sudo denofy update` does the same.

> Releases aren't signed yet, so for now the page says so and offers no button. Without a signature, nobody could tell a real version from a forged one. Until then: `git pull` in the folder with the source code, then `sudo sh install.sh`. That takes the same careful way.

What happens:

1. The forum itself can't change its program. It only leaves a note that somebody asked. A service that belongs to root gets the newest version and checks signature, checksum, size, and that it is really newer.
2. It tries whether the new version runs on this server. Up to here, visitors notice nothing.
3. It stops the forum, makes a backup, and starts the new version. With the Caddy of the installer, visitors see a short message meanwhile, and their page tries again by itself.
4. If the new version doesn't answer, the old one comes back, together with the database from the backup. The page then shows the reason and the log. After a power cut in the middle, the same happens at the next start.

**Looking for new versions** happens only when you press the button, or once a day if you say so on that page. GitHub then sees the address of your server, nothing else is sent. Administrators get a notification about every new version, and versions that close security holes stand out.

### With Docker or by hand

**Admin → System** shows the commands for your forum. In short: make a backup, get the new source code with `git pull`, then restart with `docker compose up -d --build`, or `npm ci --omit=peer --ignore-scripts` and `sudo systemctl restart denofy`. With Docker and without git, `sh install.sh --docker` gets the newest signed release. Nothing goes back by itself here.

### From SQLite to a database server

Before 0.10, Denofy kept everything in one file, `forum.db`. Now it needs PostgreSQL, MySQL or MariaDB. The forum moves by itself at the first start of the new version:

- **With the installer:** `git pull`, then `sudo sh install.sh`. It asks for your database, or installs PostgreSQL.
- **With Docker:** `git pull`, then `sh install.sh --docker`. PostgreSQL runs in a container of its own. If you do it yourself, first add `DB_PASSWORD` to `.env`, see [INSTALL.md](INSTALL.md#with-docker).
- **By hand, or on a hosting platform:** create an empty [database](SETTINGS.md#database) and set `DATABASE_URL`. Leave the folder with `forum.db` where it is, and `FORUM_DB` if you had set it. Then update and start.

The log says when it begins and when it is done. Until then the forum doesn't answer, with many posts for several minutes. If your platform stops programs that don't answer in time, allow more for this one start. If it is interrupted, it begins again at the next start.

Accounts, passwords, posts, settings and the tables of extensions come along, and everybody stays logged in. Copies of pictures from other sites are fetched again; the old ones in `files/outside` can be deleted.

**The old file isn't changed.** Keep it until you are sure that everything is there. To go back, start the old version again without `DATABASE_URL`: it continues with the file, without what was written since. If you then start the new version once more, it stops and asks which of the two forums is right:

- The one in the file: `restore` it like a backup, with the path to `forum.db`.
- The one on the database server: rename `forum.db`.

### Going back

If the database has to change, Denofy makes a copy at the start, named `forum-…-before-update-….jsonl.gz`. An older version refuses a database that a newer one has changed. So put the old source code back, then restore the copy that was made before the update. What was written since then is lost.

The installer keeps the last three versions in `/opt/denofy/releases`. To use an older one, stop the forum, point the link `current` to it, and restore the backup from before the update:

```bash
sudo denofy stop
```

```bash
sudo ln -sfn releases/1.0.0 /opt/denofy/current
```

```bash
sudo denofy restore forum-2026-12-24-120000-before-update.jsonl.gz
```
