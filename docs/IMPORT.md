# Moving from another forum

Denofy reads a database dump of your old forum. The old forum doesn't have to run, and nothing in it is changed.

| From | How to make the dump | Folder for `--files` |
| --- | --- | --- |
| phpBB 3.0 to 4.0 | `mysqldump --default-character-set=utf8mb4 database > dump.sql` | `files` |
| MyBB 1.8 | same | `uploads` |
| Flarum 1.x and 2.x | same | none, Flarum itself has no attachments |
| XenForo 1.x and 2.x | same | `internal_data/attachments` |
| WoltLab Suite, Burning Board | same | its main folder, with `attachments`, `images` and `_data` in it |
| Simple Machines (SMF) | same | `attachments` |
| vBulletin 3 and 4 | same | the folder for attachments, if they are stored as files |
| Discourse | the `dump.sql.gz` inside a backup from the admin area | `public` from a backup with uploads |

Exports from phpMyAdmin and files ending in `.gz` work too.

```bash
npm run denofy -- import phpbb dump.sql.gz --files old/files --url https://old.example.org/forum
```

If you used the [installer](INSTALL.md#with-the-installer), write `sudo denofy import …` instead, and `sudo denofy stop` before it.

Use one of these names: `phpbb`, `mybb`, `flarum`, `discourse`, `xenforo`, `woltlab`, `smf`, `vbulletin`.

**Profile pictures** are in a folder of their own in most programs. Name it with `--pictures`: `images/avatars/upload` for phpBB, `public/assets/avatars` for Flarum, `data/avatars` for XenForo, `custom_avatar` for SMF, `customavatars` for vBulletin. With MyBB, Discourse and WoltLab they are in the folder for `--files`. If one is missing, the command says so at the end.

1. Stop Denofy.
2. Try it with `--dry-run`. This does the whole import, shows the same report and takes everything back. Stop the forum for this, too.
3. Run the command without it. It makes a backup first, then takes over everything or nothing. The folder for data needs enough space for the unpacked database of the old forum.
4. Start Denofy.
5. Only the team can see the imported forums at first. Look around, then give the other groups access under Admin, Forums. With `--open`, everybody sees them at once. Forums that were closed in Discourse, Flarum or Simple Machines stay closed even then, and the command lists them. For the other programs it can't tell, so areas of the old team would be open to everybody.

**Several forums in one file:** the command stops and lists their prefixes. Choose one with `--prefix`, for example `--prefix phpbb_`. For WoltLab it is the number of the installation, such as `--prefix 2`. If two databases in one file have tables with the same names, export only one.

If something is wrong, restore the backup with `npm run restore`, and try again.

## With Docker

The command only sees files in the volume of the forum. Copy the dump there first, and the folder with the files as well, if you have one:

```bash
docker compose stop forum
docker compose cp dump.sql.gz forum:/data/dump.sql.gz
docker compose cp old/files forum:/data/old-files
docker compose run --rm forum node src/cli.ts import phpbb /data/dump.sql.gz --files /data/old-files --dry-run
```

If the report looks right, run the last line again without `--dry-run`, then `docker compose start forum`. Delete the copies afterwards, because they contain addresses and passwords of all members:

```bash
docker compose exec forum rm -r /data/dump.sql.gz /data/old-files
```

These steps haven't been tried with a real container yet. Please [tell us](https://forum.denofy.com) if something doesn't work.

## What comes along

- Members with name, email address, date of joining, place, title, text about themselves, signature, profile picture and bans. Nobody gets team rights: add your moderators yourself.
- Categories and forums. Up to five levels of forums stay as they were, deeper ones move up. In Flarum, main tags become forums and the others labels.
- Topics with pins, locks, views and solutions, and posts with their dates. Text becomes Markdown. Underlining, colours and sizes have no counterpart and disappear.
- Attached files, if you give the folder and their type is allowed under Admin, Settings.
- Polls with their votes. A topic has one poll, the one of its first post.
- Private messages with everyone who took part and still has an account.
- Likes from Flarum, Discourse and XenForo.

**Passwords** keep working for all of these programs in their usual forms (bcrypt, phpass, salted MD5 and SHA-1, PBKDF2), also the combined ones of phpBB 3.3. Argon2 works if the import runs with Node.js 24.7 or later. After the first login, Denofy stores them in its own, stronger form. Members whose password uses something else choose a new one with “Forgotten password”. The command says how many there are.

**Names** in Denofy have 3 to 24 letters, digits, `_` and `-`. Others are changed, and the command lists them. These members can also log in with their email address. If several old accounts share an address, the first one keeps it. The others stay accounts of their own without an address, log in with their name, and are listed in the report. An old account with the same email address as one that already exists here is joined with it. If that address isn't confirmed here, the private messages stay behind, so that nobody can read those of somebody else.

**Old links** lead to the right place if Denofy runs at the same address as the old forum. If the address changes, let your old web server redirect every request to the new one with the same path. `--url` corrects links to the old address inside posts.

## What stays behind

IP addresses, hidden, deleted and unapproved posts, and most of what extensions stored. From Flarum, messages and polls come along if they were made with its own extension for messages, with Byobu, or with FoF Polls.

- Files attached to private messages.
- Polls in replies. In Discourse, those and polls with a ranking or only for the team stay as text.
- Files that vBulletin keeps in its database instead of a folder.
- Whoever got a private message as a hidden recipient has a conversation of their own with the sender. A message that somebody had only deleted for themselves can appear for them again.

Nobody gets an email about the move.

If an import was stopped by force, some uploaded files can remain that belong to no post. With versions up to 0.10, a folder `denofy-import-…` can also remain in the system's folder for temporary files. It holds the old database, so delete it.

The importer was tested with small, handmade dumps in the format of each program, and with a generated one of 500,000 posts, not yet with a real large forum. Compare a few topics, polls and private messages before you switch off the old one.
