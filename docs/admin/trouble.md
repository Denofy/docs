---
title: If something breaks
description: Common problems and what helps.
---

# If something breaks

Common problems and what helps.

| What happens | What to do |
| --- | --- |
| The forum doesn't start after an extension was installed | Start with `SAFE_MODE=1`, which leaves out all extensions, and switch it off |
| Something is broken, and you don't know which extension it is | **Admin → Extensions → Look for the extension** switches all of them off, then on again step by step, and asks you every time whether the problem is still there. Settings and data stay |
| Your own CSS hides everything | **Admin → Style** doesn't use it, so you can repair it there |
| Emails don't arrive | **Admin → Email** sends a test and shows the answer of the mail server. If only some members get none, choose “Email doesn't arrive” under **Admin → Members**. The page of each one shows what their mail server said |
| Pages fail | **Admin → System** lists errors with the time and place |
| Numbers or search are wrong | `npm run denofy -- rebuild` |
| An update didn't work | The old version is back. **Admin → System** says why and shows the log |
| The database is damaged | `npm run denofy -- check`, then restore a backup, see [BACKUPS.md](../BACKUPS.md) |
