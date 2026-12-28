---
title: Test your plugin
description: Write automatic tests for a Denofy plugin. They run in an empty forum of their own, with members who click through it.
---

# Test your plugin

You change one line, and something else breaks without you noticing. Tests find that: they click through your plugin in a few seconds, as often as you like.

Every run gets an empty forum of its own. Your real one isn't touched, and afterwards everything is gone.

## 1. A database for tests

Tests need a database server, and a user there who may create databases. With Docker:

```bash
docker run -d --name denofy-tests -e POSTGRES_PASSWORD=test -p 5432:5432 postgres:18
```

Tell the tests where it is:

```bash
export TEST_DATABASE_URL=postgres://postgres:test@127.0.0.1:5432/postgres
```

Do that again in every new terminal window. Addresses that begin with `mysql://` or `mariadb://` work, too.

> Never use the server of a forum that people visit.

## 2. Run the first tests

The example `page` comes with tests:

```bash
npm run denofy -- extension:new my-guestbook --example page
```

```bash
npm run denofy -- extension:test my-guestbook
```

At the end, it says `pass 4` and `fail 0`. If something fails, you see what was expected and what came instead.

## 3. Write your own

Tests are in files that end in `.test.ts`, beside `index.ts`. This is `own/extensions/my-plugin/hello.test.ts`, for the plugin from [Create a plugin](plugin.md):

```ts
import test from "node:test";
import assert from "node:assert/strict";
import { forum } from "../../src/testing.ts";

const f = await forum();
const anna = await f.member("Anna");

test("The page greets members by name", async () => {
  const page = await anna.get("/hello");
  assert.equal(page.status, 200);
  assert.match(page.text, /Hello Anna/);
});

test("Guests are greeted, too", async () => {
  assert.match((await f.guest.get("/hello")).text, /Hello guest/);
});
```

- `forum()` starts an empty forum with your plugin switched on. Call it once in every file.
- `anna` is a member who is logged in. `get` opens a page, `post` sends a form: `anna.post("/guestbook", { text: "Hello" })`.
- The answer has `status`, `text` and `location`, which says where a redirect leads. After a form that worked, `status` is usually 303.

## What there is

| | |
| --- | --- |
| `f.guest`, `f.admin` | Somebody without an account, and an administrator |
| `await f.member("Anna")` | A new member. Has `id` and `name`. With a second value, the number of their main group: `f.member("Mara", 3)` is a moderator |
| `f.area("Wood")` | A new forum. Returns its number. `f.area("Secret", true)` can only be seen by administrators |
| `await f.topic(anna, area, "Title", "Text")` | Anna starts a topic. Returns its number |
| `await f.reply(ben, topic, "Text")` | Ben replies. Returns the number of the post |
| `await f.solve(topic, post)`, `await f.react(ben, post)` | Choose a solution, and react to a post |
| `f.set({ text: "Hi" })` | Answers to your settings |
| `await f.jobs()` | Runs everything from `api.every` now |
| `f.alerts(anna)` | What Anna was told with `api.alert`, newest first |
| `f.exported(anna)` | What `personal` adds to the export of Anna |
| `await f.deleteAccount(anna)` | Deletes her account |
| `await f.restart()` | Switches your plugin off and on again |
| `f.db` | The database, to look what is stored |
| `await f.settled()` | Waits until events have arrived. `topic`, `reply`, `solve`, `react` and `deleteAccount` do that by themselves |

`topic` and `reply` write directly, without the rules for forms. That is meant for preparing something.

## What is worth a test

Not everything. Begin with what would hurt:

1. **Who may do it?** Send the form as a guest and as the wrong member. Both have to fail.
2. **Is text safe?** Write `<b>x</b>` and look for `&lt;b&gt;` on the page.
3. **Does personal data go?** After `deleteAccount`, nothing about the member should be left.
4. **What was broken before.** Whenever you repair something, write a test for it. Then it stays repaired.

```ts
test("Only the author deletes", async () => {
  await anna.post("/guestbook", { text: "Mine" });
  const id = f.db.value("SELECT MAX(id) FROM guestbook");
  assert.equal((await ben.post(`/guestbook/${id}/delete`)).status, 404);
  assert.equal((await anna.post(`/guestbook/${id}/delete`)).status, 303);
});
```

## If something doesn't work

| Problem | What helps |
| --- | --- |
| `Tests need a database server` | `TEST_DATABASE_URL` is missing in this terminal window, see above |
| `ECONNREFUSED` | The database server isn't running, or has another port |
| `… doesn't start` | The reason stands behind it. `extension:check` often finds it, too |
| A status of 403 or 404 | The page exists, but this member may not see it. Often that is just what you wanted to know |
| A status of 500 | Your code stopped with an error. It is printed above the results |

## Good to know

- `extension:pack` leaves tests out. Others don't need them.
- Tests need Node.js. They don't run with Deno.

## Where to go from here

- [Check, pack and share](sharing.md)
- [If something goes wrong](debugging.md) while you write your plugin
