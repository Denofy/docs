# Data protection: what operators should clarify

Whoever runs a forum is responsible for the data in it. In the EU, the GDPR applies. Software can help, but none makes a forum comply by itself. This page is a list of what to clarify, not legal advice.

## What the forum does for you

- Members download their data and delete their account themselves, under **Settings**
- No tracking and only necessary cookies, unless you turn on [analytics or ads](admin/services.md). Then visitors are asked first. The IP addresses of visitors are not written to the database, except those you block yourself
- Videos from other sites load after a click. Pictures can come through your server, see **Admin → Pictures**
- News by email only with consent, and the time of it is stored
- Members learn why something was decided and can object
- Old data goes by itself, if you want: **Admin → Settings → Stored data**

## Before you open

- [ ] **Privacy policy and imprint:** fill in the starting texts under **Admin → Pages**. They follow your settings, so set those first
- [ ] **Contracts with those who process data for you** (Art. 28 GDPR): hosting, email, and a service such as Cloudflare if visitors pass through it. If data leaves the EU, also check on what basis
- [ ] **Logs of the web server and the hosting provider:** they often contain IP addresses. Find out what is logged, set a time after which it is deleted, and write that in your privacy policy
- [ ] **Records of processing activities** (Art. 30 GDPR): what data you process, why, who gets it and how long you keep it. A short table is often enough
- [ ] **Minors:** if you rely on consent, younger children need that of their parents. The age is 16, and some countries have lowered it to as little as 13. You can ask for a minimum age at sign-up
- [ ] **Analytics and ads:** if you turn them on, clarify the contract with each service, how long it keeps data, and whether data leaves the EU. Name each one in your privacy policy
- [ ] **reCAPTCHA or Turnstile:** if you turn one on, data about everyone who signs up goes to Google or Cloudflare. Clarify on what basis, and name it in your privacy policy. The calculation in the browser does without that
- [ ] **Risks:** think about what could go wrong for your members, for example in a forum about health, and whether you need a data protection impact assessment (Art. 35 GDPR) or a data protection officer
- [ ] **Who has access:** give team members only the rights they need, and ask them to use two-factor login

## While it is running

- [ ] **Backups** contain personal data. Encrypt copies elsewhere, delete old ones, and copy `deleted-accounts.jsonl` with them. Denofy can do [all of this by itself](BACKUPS.md#a-copy-in-another-place). Whoever stores the copies processes data for you
- [ ] **Requests by members** need an answer within a month. Members can do most of it in their settings. Titles, and text in the posts of others such as quotes, have to be changed by hand
- [ ] **Data breach:** decide beforehand who does what. If there is a risk for people, the authority has to know within 72 hours (Art. 33 GDPR), and with a high risk also the members (Art. 34 GDPR)
- [ ] **Extensions and webhooks** can send data to others. Look at what they do before you switch them on, and name it in your privacy policy
- [ ] **AI assistants and other programs:** if you let members connect them under **Admin → Logins**, say so in your privacy policy. What such a program reads, including posts of other members, reaches its provider, see [Connect an AI assistant](guide/assistants.md)
- [ ] **After changing settings,** read your privacy policy again

## Reports of illegal content

The Digital Services Act asks for a way to report illegal content, decisions with reasons, and a point of contact. The form at `/report` takes reports without an account, and members learn the reasons for decisions. The point of contact belongs in your imprint.
