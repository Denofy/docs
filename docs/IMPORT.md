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

Use one of these names: `phpbb`, `mybb`, `flarum`, `discourse`, `xenforo`, `woltlab`, `smf`, `vbulletin`.

**Profile pictures** are in a folder of their own in most programs. Name it with `--pictures`: `images/avatars/upload` for phpBB, `public/assets/avatars` for Flarum, `data/avatars` for XenForo, `custom_avatar` for SMF, `customavatars` for vBulletin. With MyBB, Discourse and WoltLab they are in the folder for `--files`. If one is missing, the command says so at the end.

1. Stop Denofy, or turn on maintenance mode.
2. Run the command. It makes a backup first, then takes over everything or nothing.
3. Only the team can see the imported forums at first. Look around, then give the other groups access under Admin, Forums. With `--open`, everybody sees them at once.

If something is wrong, restore the backup with `npm run restore`, and try again.

## What comes along

- Members with name, email address, date of joining, place, title, text about themselves, signature, profile picture and bans. Nobody gets team rights: add your moderators yourself.
- Categories and forums. Up to five levels of forums stay as they were, deeper ones move up. In Flarum, main tags become forums and the others labels.
- Topics with pins, locks, views and solutions, and posts with their dates. Text becomes Markdown. Underlining, colours and sizes have no counterpart and disappear.
- Attached files, if you give the folder and their type is allowed under Admin, Settings.
- Polls with their votes. A topic has one poll, the one of its first post.
- Private messages with everyone who took part and still has an account.
- Likes from Flarum, Discourse and XenForo.

**Passwords** keep working for all of these programs in their usual forms (bcrypt, phpass, salted MD5 and SHA-1, PBKDF2). After the first login, Denofy stores them in its own, stronger form. Members whose password uses something else, such as Argon2, choose a new one with “Forgotten password”. The command says how many there are.

**Names** in Denofy have 3 to 24 letters, digits, `_` and `-`. Others are changed, and the command lists them. These members can also log in with their email address. An old account with the same email address as one that already exists here is joined with it. If that address isn't confirmed here, the private messages stay behind, so that nobody can read those of somebody else.

**Old links** lead to the right place if Denofy runs at the same address as the old forum. If the address changes, let your old web server redirect every request to the new one with the same path. `--url` corrects links to the old address inside posts.

## What stays behind

IP addresses, hidden, deleted and unapproved posts, and most of what extensions stored. From Flarum, messages and polls come along if they were made with its own extension for messages, with Byobu, or with FoF Polls.

- Files attached to private messages.
- Polls in replies. In Discourse, those and polls with a ranking or only for the team stay as text.
- Files that vBulletin keeps in its database instead of a folder.
- Whoever got a private message as a hidden recipient has a conversation of their own with the sender. A message that somebody had only deleted for themselves can appear for them again.

Nobody gets an email about the move.

The importer was tested with small, handmade dumps in the format of each program, not yet with a real large forum. Compare a few topics, polls and private messages before you switch off the old one.
