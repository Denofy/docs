# Writing extensions

An extension adds functions to the forum. It is a folder in `own/extensions/`, which updates never touch. Older forums may have theirs in `extensions/`, beside those of Denofy. That still works, and with Deno it is the only way:

```
own/extensions/my-extension/
  extension.json     who it is
  index.ts           what it does
  public/            files for browsers: styles, scripts, pictures (optional)
  languages/de.json  translations of its texts (optional), the same for fr.json, es.json …
```

Start with `npm run denofy -- extension:new my-extension`, then switch it on under Admin, Extensions. No restart is needed. After changing the code, restart the forum. With `npm run dev`, it does that by itself.

With `--example` you begin with more than a greeting. All of them are complete, small and yours to change:

| Example | What it is | Shows |
| --- | --- | --- |
| `simple` | A text above the forums | Settings and blocks. This is the usual one |
| `page` | A guestbook | Pages, forms, tables, limits, permissions, personal data and tests |
| `widget` | Days until a date | A widget with settings |
| `member` | A favourite tool beside posts | Settings for members, and who sees them |
| `events` | Thanks for solved topics | Events, reading topics and posts, telling members something |
| `script` | A button back to the top | Your own script and style sheet |

`npm run denofy -- extension:check my-extension` looks for the usual mistakes without running the code: missing files, wrong imports, texts without translation, forgotten permissions. `extension:pack` makes a ZIP file for others.

`npm run denofy -- extension:test my-extension` runs its files `*.test.ts` in an empty forum of their own. See [Testing](guide/testing.md).

> Extensions have full access to the server and the database. Only switch on code from a source you trust. The code of extensions that are off is never read.

If this is your first one, begin with [Create a plugin](guide/plugin.md). Short pieces to copy are in [Plugin recipes](guide/plugin-recipes.md).

If you only want to change how the forum looks, write a [theme](THEMES.md). Themes contain no programs.

## An example

`extension.json`:

```json
{ "denofy": 1, "name": "Rules reminder", "description": "Greets people above the forums.", "version": "1.0.0", "author": "You" }
```

`index.ts`:

```ts
import { html, type Extension } from "../../src/extension.ts";

export default {
  setup(api) {
    api.settings([{ name: "text", label: "Greeting", value: "Be kind to each other." }]);
    api.block("home.top", () => html`<p class="note">${api.option("text")}</p>`);
    api.on("post.created", ({ postId, pending }) => console.log("New post", postId, pending));
  },
} satisfies Extension;
```

`html` escapes every value you put in. Use `raw()` only for text that is safe already.

These extensions come with Denofy. They are marked **Official**, off until you switch them on, and updated together with the forum:

| Extension | Shows |
| --- | --- |
| [word-filter](https://github.com/Denofy/Denofy/blob/main/extensions/word-filter/index.ts) | Changing texts before they are saved |
| [info-box](https://github.com/Denofy/Denofy/blob/main/extensions/info-box/index.ts) | Settings and blocks |
| [copy-code](https://github.com/Denofy/Denofy/blob/main/extensions/copy-code/index.ts) | Your own script and style sheet |
| [minecraft](https://github.com/Denofy/Denofy/blob/main/extensions/minecraft/index.ts) | Bringing a theme along, with pictures and a font of its own, a widget, and regular work: the status of Minecraft servers |
| [plugin-page](https://github.com/Denofy/Denofy/blob/main/extensions/plugin-page/index.ts) | A large one: pages of its own, tables, uploads, topics, pages for administrators and statistics. It uses more of `src/` than this document promises, so take the small ones as a model. See [Plugins and themes](MANUAL.md#plugins-and-themes) |

## extension.json

| Field | Meaning |
| --- | --- |
| `denofy` | Version of this interface, currently `1` |
| `name`, `description` | Shown in the admin area |
| `version`, `author`, `homepage` | Optional. `homepage` has to begin with `https://` |
| `since` | Optional. The oldest Denofy it works with, e.g. `"0.11.0"`. Older forums from 0.11.0 on say so instead of starting it |
| `needs` | Folders of other extensions that have to run first, e.g. `["word-filter"]` |

## What `api` offers

| Function | Purpose |
| --- | --- |
| `settings(list)` | Questions for administrators. The forum builds the page and checks the answers |
| `option(name)` | The current answer, always as text. Yes is `"1"` |
| `block(place, fn, order?)` | Show something in a place of a page, see below. A lower `order` comes first |
| `widget(name, widget)` | A kind of widget that administrators can place themselves, see [Widgets](#widgets) |
| `on(event, fn)` | React to an event, see below |
| `filterText(fn)` | Change titles, posts, polls and messages before they are saved. Return the whole text, also if nothing changes. `fn` has to answer at once, so it can't be `async` |
| `check(fn)` | Refuse a post: return the reason, which the member sees. Can't be `async` either. `fn` gets the text, the member, and `{ forum, topic }` with the numbers of the place. `topic` is missing for a new topic, whose text also contains the title and the poll. It isn't asked about private messages |
| `get(path, fn)`, `post(path, fn)` | Your own addresses. **Check permissions yourself** with `c.need()`, `c.needAdmin()`, `c.needTeam(…)` or `c.access.can(…)`. Forms are protected against forged requests. If another server has to send something, for example a payment service, use `post(path, fn, { crossSite: true })` and **check its signature or a secret yourself**: anybody can call that address |
| `upload(c)` | Read a form with `enctype="multipart/form-data"`. Gives `text(name)` and `file` with `name` and `data`. See [Files and topics](#files-and-topics) |
| `topic(c, { forum, title, text })` | Start a topic as the member who is here |
| `reply(c, topicId, { text })` | Reply as the member who is here |
| `versions(topicId)` | What can be downloaded in a topic, newest first. Check yourself who may see the topic |
| `page(c, title, body)` | Show content as a page of the forum. Below `/admin/`, the menu of the administration stands beside it |
| `nav(href, label)` | An entry in the main menu |
| `admin(href, label)` | An entry in the menu of the administration, under “From extensions”. Use it for your own pages below `/admin/`. Only full administrators see it. Your page still has to call `c.needAdmin()` |
| `style(file)`, `script(file)` | Load a file from `public/` on every page. Other scripts, also inside the page, are blocked by the browser |
| `every(minutes, fn)` | Regular work |
| `tables(steps)` | Your own tables, as a list of SQL. Every step runs once, so only add new ones at the end. See [Tables and SQL](#tables-and-sql) |
| `topics(c, wanted)` | Topics that whoever is here may see. See [Reading what is there](#reading-what-is-there) |
| `sees(c, kind, id)` | Whether whoever is here may see a `"topic"`, `"post"` or `"forum"` |
| `allowed(c, name)` | Whether whoever is here belongs to a group chosen in a setting of the type `groups`. See [Who may do what](#who-may-do-what) |
| `memberSettings(list)` | Questions for every member, in their own settings. See [Settings for members](#settings-for-members) |
| `memberOption(userId, name)` | What this member has chosen there |
| `about(kind, id)` | A `"member"`, `"topic"`, `"post"` or `"forum"` by its number, or nothing. See [Reading what is there](#reading-what-is-there) |
| `personal({ export, erase })` | What you store about members. **Needed as soon as you do**, see [Personal data](#personal-data) |
| `tooOften(what, who, times, minutes)` | True if somebody did this too often. Otherwise this time counts. See [Limits](#limits) |
| `group(userId, groupId, on)` | Put a member into a group, or take them out. Tells whether they are in it now. Only an administrator can give groups of the team |
| `alert(userId, text, link)` | Tell a member something. `text` is a function, called in their language |
| `theme(id, theme)` | Bring a [theme](THEMES.md) along |
| `load(key)`, `save(key, value)` | Remember something that isn't a setting. The names `tables` and `personal.erased` are taken |
| `db` | The database. Its tables can change with any update; your own don't |
| `stop(fn)` | Clean up when the extension is switched off. Everything registered through `api` ends by itself |

In a `forum` setting, `none` is what the choice is called if no forum is chosen.

Types of settings: `text`, `long`, `number` (with `min` and `max`), `yesno`, `choice` (with `choices`), `forum` and `groups`.

## Who may do what

Let the administrators decide, with a setting of the type `groups`:

```ts
api.settings([{ name: "who", label: "Who may sign?", type: "groups", value: "2,3,4" }]);
api.post("/guestbook", async (c) => {
  c.needConfirmed();
  if (!api.allowed(c, "who")) throw new HttpError(403, "You can't sign here.");
  // …
});
```

- The value is a list of group numbers. Four are the same in every forum: 1 guests, 2 members, 3 moderators, 4 administrators.
- Every group of a member counts, not only the main one. Groups that administrators create themselves have to be ticked.
- Full administrators are always allowed. If no group is ticked, only they are.
- Hiding a button isn't enough. Ask again where the form arrives.

## Settings for members

```ts
api.memberSettings([{ name: "tool", label: "Your favourite tool", max: 40 }]);
api.block("post.author", (c, { post }) => {
  const tool = api.memberOption(post.user_id, "tool");
  return tool && html`<p class="hint">${tool}</p>`;
});
```

Members find them in their settings, under **Extensions**. The page is only there if an extension asks something. The forum builds the form, checks the answers and stores them. They are part of the export of a member and are deleted with the account, so you don't need `personal` for them.

All types except `forum` and `groups` are possible. Keep the names: answers are found by them.

## Files and topics

`topic` and `reply` do the same as the forms of the forum: they check permissions, rules against spam and limits, and new members may have to wait for a moderator. If something is wrong, they throw an `HttpError` with the reason, and nothing is stored.

```ts
api.post("/songs/new", async (c) => {
  const form = await api.upload(c);
  if (!form.file) throw new HttpError(422, "Choose a file.");
  const t = api.topic(c, { forum: Number(api.option("forum")), title: form.text("title"), text: form.text("body"), files: [form.file] });
  return c.redirect(t.pending ? "/songs" : `/topic/${t.topicId}`);
});
```

| Field | Meaning |
| --- | --- |
| `files` | List of files with `name` and `data`. They hang below the text, and whoever can read it can open them |
| `version` | Makes the files a version to download, for example `"1.0"`. Downloads are counted. In a reply, only the author of the topic and moderators may do this |
| `types` | Endings that are fine although the settings don't allow them, for example `["json"]`. Only for files you have checked. Programs and web pages are always refused |

Both give `topicId`, `postId` and `pending`, which is true if a moderator has to approve it first. Areas for galleries and databases need more than a text, so `topic` refuses them. The questions of a forum are not asked.

## Tables and SQL

The forum runs with PostgreSQL, MySQL and MariaDB. You write one SQL, and Denofy translates it. It looks like the one of PostgreSQL, with these rules:

- Keywords in capitals, names in small letters. Values are always `?`, never part of the text: `db.all("SELECT name FROM garden WHERE user_id = ?", id)`.
- Create tables only with `tables`. Then they are part of backups. Types are `ID` for a number the database gives, `INTEGER`, `REAL`, `TEXT`, `BLOB`, and `VARCHAR(100)` for text in an index or a key, which `TEXT` can't be.
- `INSERT OR IGNORE`, and `ON CONFLICT (…) DO UPDATE SET …` with `excluded.x` for the new value.
- `LIKE` doesn't care about capitals.
- Without `ORDER BY`, rows come in any order.
- Don't read a table in the statement that changes it. In `UPDATE … SET a = …, b = …`, b must not use a.

```ts
api.tables([
  "CREATE TABLE garden (id ID, name VARCHAR(100) NOT NULL, user_id INTEGER REFERENCES users(id) ON DELETE CASCADE)",
  "CREATE INDEX garden_user ON garden(user_id)",
]);
```

A table with `user_id` also needs `personal`, see below.

Steps written for SQLite still work if they are as simple as these. Test yours with both kinds of databases.

## Personal data

Members can download everything the forum knows about them, and delete their account. Your extension has to take part in that, as soon as it stores anything with the number of a member:

```ts
api.personal({
  export: (userId) => api.db.all("SELECT name FROM garden WHERE user_id = ?", userId),
  erase: (userId) => { api.db.run("DELETE FROM garden WHERE user_id = ?", userId); },
});
```

- Call it once, after `tables`.
- What `export` returns becomes part of the file, under the folder of your extension. Return nothing if there is nothing.
- `erase` can be called again for the same member. If it fails, the account is deleted anyway, and it is tried again when your extension starts.
- Accounts that were deleted while your extension was off are caught up on at its next start.
- While your extension is off, the export only says that it is off and may know more. Administrators can delete everything it has stored under **Admin → Extensions**: its tables, settings, and what members have chosen.
- `ON DELETE CASCADE` alone is not enough. The forum keeps an empty account without a name, so that posts stay where they are.

## Reading what is there

The tables of the forum can change with any update. `about` doesn't: it returns the same as the [API](CONNECTING.md), so everything promised there also holds here.

```ts
api.on("topic.published", ({ topicId }) => {
  const t = api.about("topic", topicId);
  if (t) console.log(t.title, t.author.name, t.url);
});
```

It doesn't check who may see it. Before you show something to somebody, ask `api.sees(c, "topic", id)`. That also knows about private topics, and about those that were removed or still wait for approval.

For lists, there is `topics`. It leaves out everything whoever is here may not see, or has muted:

```ts
api.block("home.bottom", (c) => html`<ul>${api.topics(c, { forum: 3, sort: "new", limit: 5 }).map((t) => html`<li><a href="/topic/${t.id}">${t.title}</a></li>`)}</ul>`);
```

| Field | Meaning |
| --- | --- |
| `forum`, `author`, `label` | Only from this forum, by this member, or with this label, by their numbers |
| `sort` | `active` for the latest replies, `new` or `votes`. Without it, `active` |
| `limit` | How many, up to 50. Without it, 10 |

## Limits

`api.topic` and `api.reply` already know the limits of the forum. For your own forms, `tooOften` does it:

```ts
if (api.tooOften("sign", c.user.id, 5, 60)) throw new HttpError(429, "That was a lot at once. Try again later.");
```

That allows five in 60 minutes. `what` is a name of your choice, one for each thing you limit. For guests, use `c.net` instead of the number of the member. It counts in memory, so a restart begins again.

## What you can import

From `../../src/extension.ts`:

| Name | Purpose |
| --- | --- |
| `html`, `raw` | Text for pages. `html` escapes every value, `raw` marks text that is safe already |
| `tr` | Translate a text |
| `render(markdown)` | Turn Markdown into safe HTML |
| `plain(html)` | The text of finished HTML, for example for a list. `html` escapes it again |
| `parseTheme(object)`, `themeFile(theme)` | Check a [theme](THEMES.md), or throw an error with the reason, and write it as a file |
| `HttpError` | Stop with an error page: `throw new HttpError(404, "This doesn't exist.")` |
| `field`, `select`, `editor`, `problem` | Parts of forms: a line of text, a choice, the editor for posts, the box with an error |
| `avatar`, `userLink`, `when`, `icon` | A member's picture, a link to a member, a time, a symbol |
| `API` | The version of this interface as a number |

The types `Extension`, `Api`, `Ctx`, `Events`, `Personal`, `Slots`, `Setting`, `MemberSetting`, `Wanted`, `Writing` and `Upload` help your editor.

## Places for blocks

| Place | Where | Data |
| --- | --- | --- |
| `page.top`, `page.bottom` | Above and below the content of every page | |
| `side` | Below the forums at the side. With the menu at the top, beside the forums on the first page | |
| `menu` | In the member's own menu | |
| `footer` | Among the links at the bottom | |
| `home.top`, `home.aside`, `home.bottom` | First page | |
| `forum.top`, `forum.bottom` | Forum | `forum` |
| `topic.top`, `topic.bottom` | Topic | `topic` |
| `post.author`, `post.bottom` | Beside the author, below the text | `post`, `topic` |
| `member.top`, `member.bottom` | Profile | `member` |

The function gets the request (`c`, with `c.user`) and the data. Return nothing to show nothing. On a page of posts, `post.bottom` runs for each of them, so keep it quick.

## Widgets

A block always stands in the same place. A widget is placed by the administrators, under **Admin → Widgets**: on which pages, in which order, for which groups, and as often as they like.

```ts
api.widget("plant", {
  label: "Plant of the day",
  description: "Shows one plant.",
  settings: [{ name: "plant", label: "Plant", value: "Fern" }],
  show: (c, option) => html`<p>${option("plant")}</p>`,
});
```

- `settings` works like that of `api.settings`, but every widget has answers of its own. `option` reads them.
- In a topic, `show` gets that topic as its fourth value: `show: (c, option, others, topic) => …`. With `pages: ["topics"]`, administrators can only choose topics for the widget. `place` is where a new one stands at first: `"top"`, `"left"`, `"side"` (at the right, also without an answer) or `"below"`.
- The forum draws the box and the heading. Return nothing to hide both.
- Show only what `c.user` may see, for example with `c.access.can("view", forumId)`.
- Keep the `name`. Widgets that are in use are found by it.

## Events

| Event | When | Data |
| --- | --- | --- |
| `topic.created`, `post.created` | Somebody wrote a topic or a reply, perhaps still waiting for approval | `topicId`, `postId`, `userId`, `pending` |
| `topic.published`, `post.published` | Others can see it now | `topicId`, `postId` |
| `topic.removed`, `post.removed` | Others can't see it any more: removed, or hidden after reports | `topicId`, `postId`, `byId`, which is `null` if nobody decided it |
| `topic.restored`, `post.restored` | It is back after that | `topicId`, `postId` |
| `topic.moved` | A topic is in another forum | `topicId`, `from`, `to` |
| `topic.merged` | All posts of a topic went into another one | `topicId`, `into` |
| `post.reacted` | Somebody reacted, or took it back | `topicId`, `postId`, `userId`, `type`, which is empty if it was taken back |
| `post.edited`, `topic.solved` | A post that can be read was changed, a solution was chosen | `topicId`, `postId`, and `byId` for `post.edited` |
| `report.created` | A post was reported | `postId` |
| `user.registered` | There is a new member | `userId` |
| `user.renamed` | A member has another name | `userId`, `from`, `to` |
| `user.banned`, `user.unbanned` | A member was banned, or somebody lifted the ban. Nothing is told when a ban ends by itself | `userId`, `byId`, and `until` for `user.banned`, which is `null` if it has no end |
| `user.deleted` | An account was deleted, its name is gone already. To delete what you store, use [`personal`](#personal-data) | `userId` |
| `file.downloaded` | Somebody downloaded a file of a version. Counts once a day per person, and never for its author or known programs | `fileId`, `postId` |

Events come after saving, and nobody waits for them. A copy of posts somewhere else, for example in a chat, should also follow `removed` and `post.edited`, or it keeps what was taken down here.

## Texts

Write them in English and add `languages/de.json` with the English text as the key. Texts directly in `html` and all names of settings are translated by themselves, others through `tr("…")`. See [Translating](TRANSLATING.md).

## When something goes wrong

- An error in a block, event or regular work is noted under Admin, System. The rest of the page still appears.
- An extension that fails while starting is shown with its error and leaves nothing behind.
- If one takes the server down while starting, it stays off at the next start.
- With `SAFE_MODE=1`, the forum starts without extensions, themes and own CSS. Switch the guilty one off, then restart without it.

## What stays the same

Everything on this page keeps working as long as `denofy` stays at 1. A test compares it with [the list of promises](https://github.com/Denofy/Denofy/blob/main/tests/contract.json) at every change. New functions can be added at any time. If something has to be removed or work differently, the number goes up, and older extensions are refused with a clear message instead of failing somewhere.

`src/testing.ts` is for your tests. It grows with the forum, but can change a little. Other files in `src/`, the names of CSS classes and the tables of the forum are not part of this promise.
