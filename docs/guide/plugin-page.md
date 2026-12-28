---
title: A plugin with a page and a form
description: Build a guestbook step by step. Pages, forms, tables, permissions, limits and personal data.
---

# A plugin with a page and a form

In [Create a plugin](plugin.md) you made your first one. Now you build something people use: a guestbook. Members leave a greeting, everybody can read it, and only those who may can delete one.

It is short, but has everything a larger plugin needs, too.

## 1. Begin with the example

The finished guestbook comes with Denofy. Create your own copy, and read along while it runs:

```bash
npm run denofy -- extension:new my-guestbook --example page
```

Start the forum with `npm run dev`, switch on **Guestbook** under **Admin → Extensions**, and open **Guestbook** in the menu. Leave a greeting.

The next steps explain `own/extensions/my-guestbook/index.ts` from top to bottom. The pieces are shortened.

## 2. A table

```ts
api.tables([
  "CREATE TABLE guestbook (id ID, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, text TEXT NOT NULL, created_at INTEGER NOT NULL)",
  "CREATE INDEX guestbook_user ON guestbook(user_id)",
]);
```

- Every line runs once, when the plugin starts for the first time. If you need another column later, add a new line at the end. Never change an old one: it has already run on other forums.
- Give your tables a name nobody else uses. The name of your plugin in front is a good start.
- You write one SQL, and Denofy translates it for PostgreSQL, MySQL and MariaDB. What to look out for is in the [reference](../EXTENSIONS.md#tables-and-sql).

## 3. Personal data

A greeting belongs to a member. So it has to be in the file when they download their data, and it has to go when they delete their account:

```ts
api.personal({
  export: (id) => api.db.all("SELECT text, created_at FROM guestbook WHERE user_id = ? ORDER BY id", id),
  erase: (id) => { api.db.run("DELETE FROM guestbook WHERE user_id = ?", id); },
});
```

These two lines are all it takes. Every plugin that stores something about members needs them.

## 4. Show the page

```ts
api.nav("/guestbook", "Guestbook");
api.get("/guestbook", (c) => {
  const list = api.db.all("SELECT g.*, u.username FROM guestbook g JOIN users u ON u.id = g.user_id ORDER BY g.id DESC LIMIT 20");
  return api.page(c, tr("Guestbook"), html`<h1>Guestbook</h1>
    ${c.user && html`<form method="post" action="/guestbook" class="panel form">
      ${field({ label: tr("Your greeting"), name: "text", attrs: 'required maxlength="300"' })}
      <button class="btn">Sign</button>
    </form>`}
    ${list.map((g) => html`<article class="panel box">
      <p>${userLink(g.user_id, g.username)} · ${when(g.created_at)}</p>
      <p>${g.text}</p>
    </article>`)}`);
});
```

- `html` makes every value safe. If somebody signs with `<script>`, it appears as text.
- `c.user && …` shows the form only to members. For guests, that place stays empty.
- `field`, `userLink`, `when` and `avatar` look like everywhere else in the forum. You import them from `../../src/extension.ts`.
- The classes `panel`, `form`, `box` and `btn` give you boxes and buttons that fit every theme.

## 5. Receive the form

```ts
api.post("/guestbook", async (c) => {
  const me = c.needConfirmed(), text = (await c.form()).str("text", 300);
  if (text.length < 3) throw new HttpError(422, "Please write a little more.");
  if (api.tooOften("sign", me.id, 5, 60)) throw new HttpError(429, "That was a lot at once. Try again later.");
  api.db.run("INSERT INTO guestbook (user_id, text, created_at) VALUES (?, ?, ?)", me.id, text, Date.now());
  return c.redirect("/guestbook", "Thank you for your greeting!");
});
```

Go through these questions for every form:

1. **Who may do this?** `c.needConfirmed()` stops guests and members whose email address isn't confirmed. Hiding the form isn't enough, because anybody can send one without your page.
2. **Is it right?** Check everything again here, also what the browser checked already.
3. **How often?** `tooOften` allows five in 60 minutes here.
4. **What then?** `c.redirect` leads back to the page and shows the message on top. If somebody reloads the page, nothing is sent twice.

Forms that other websites send in the name of your members are refused by the forum. You don't have to do anything for that.

The full example shows the page again with the error and what was typed, instead of an error page. That is kinder.

## 6. Delete, but only your own

```ts
api.post("/guestbook/:id/delete", (c) => {
  const me = c.need(), entry = api.db.get("SELECT user_id FROM guestbook WHERE id = ?", c.id);
  if (!entry || (entry.user_id !== me.id && !c.access.isAdmin)) throw new HttpError(404, "This greeting doesn't exist.");
  api.db.run("DELETE FROM guestbook WHERE id = ?", c.id);
  return c.redirect("/guestbook", "Deleted.");
});
```

`:id` in the address becomes `c.id`. Whoever may not delete an entry gets the same answer as if it didn't exist. That way, nobody learns more than they should.

## 7. Let administrators decide who

Not every forum wants everybody to sign. One setting asks which groups may:

```ts
api.settings([{ name: "who", label: "Who may sign?", type: "groups", value: "2,3,4" }]);
```

The numbers are the groups that are ticked at first: 2 are members, 3 moderators, 4 administrators. Ask in both places, for the form and where it arrives:

```ts
${c.user && api.allowed(c, "who") && html`<form …>`}
```

```ts
if (!api.allowed(c, "who")) throw new HttpError(403, "You can't sign here.");
```

## 8. Translate it

Your texts are in English. `languages/de.json` has the German ones, with the English text as the key:

```json
{ "Your greeting": "Dein Gruß", "Sign": "Eintragen" }
```

Texts directly in `html` and those in `HttpError` and `c.redirect` are found by themselves. Everywhere else, write `tr("…")`.

## 9. Look for mistakes

```bash
npm run denofy -- extension:check my-guestbook
```

This names missing translations, forgotten permissions and more. See [Check, pack and share](sharing.md).

The example also has tests, in `page.test.ts`. They sign, delete and look whether the wrong people are stopped. How to run them is in [Test your plugin](testing.md).

## Make it yours

A few ideas to practise with:

- Let administrators choose how many greetings are on a page, with `api.settings`
- Show the latest greeting on the first page, with `api.block("home.bottom", …)`
- Tell a member when somebody answers their greeting, with `api.alert`

## Where to go from here

- [Plugin recipes](plugin-recipes.md): short answers to “How do I …?”
- [Plugin reference](../EXTENSIONS.md): everything there is
