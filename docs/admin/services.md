---
title: Analytics and ads
description: Google Analytics, Matomo, Plausible, Umami, Cloudflare, Google Ads and AdSense, each with its own switch.
---

# Analytics and ads

Google Analytics, Matomo, Plausible, Umami, Cloudflare, Google Ads and AdSense, each with its own switch.

![The settings for analytics, with Matomo turned on](../images/services.webp#gh-light-mode-only)![The settings for analytics, with Matomo turned on](../images/services-dark.webp#gh-dark-mode-only)

Everything here is off at first, and you may not need it: under **Admin → General → Statistics**, the forum counts views by itself, without names and without any other company.

## Turn a service on

1. Open **Admin → Technology → Analytics and ads**. Only full administrators can.
2. Open the service, fill in its details and turn on its switch.
3. Save, then look at the forum in a private window and allow the service there. Your own visits as an administrator are never counted.
4. Name the service in your privacy policy. The starting text under **Admin → Pages** does that by itself, but a text you have already saved stays as it is.

To stop, turn the switch off. The details stay saved.

## Analytics

| Service | What you need | Cookies |
| --- | --- | --- |
| **Google Analytics** | The measurement ID, it starts with `G-` | Yes |
| **Matomo** | The address of your Matomo and the number of the website | No |
| **Plausible** | The address of the script, from the code Plausible shows you | No |
| **Umami** | The address of the script and the website ID | No |
| **Cloudflare Web Analytics** | The token from the code Cloudflare shows you | No |

Matomo, Plausible and Umami can also run on your own server. Their addresses have to start with `https://`.

At Cloudflare, turn the automatic setup off. Denofy doesn't let scripts into its pages that others add on the way.

## Google Ads and AdSense

These two are often mixed up:

- **Google Ads** is for ads that *you* pay for. It measures which of them brought visitors. With a conversion label, it also counts new accounts. It shows no ads in your forum. The tag ID starts with `AW-`.
- **Google AdSense** shows ads *in* your forum, and you earn money with them. You need the publisher ID, it starts with `ca-pub-`. With the number of an ad unit, the ad stands above the content, below it or both. Without a number, Google chooses the places (auto ads); turn those on at AdSense, too.

The file `/ads.txt`, which AdSense asks for, is made for you.

Ads are never personalised. For that, Google demands a certified consent tool in the EEA, the United Kingdom and Switzerland, and Denofy has none.

## What visitors see

- Before anything is loaded, a notice asks for consent. **Only necessary ones** and **Allow all** look the same.
- Google services always wait for a yes. For services without cookies you can turn the question off, under **Consent**. Whether you may do that depends on your country.
- With **Cookie settings** at the bottom of every page, visitors can change their mind.
- If you turn on another service later, everybody is asked again.

## Where it runs

Only on pages that everybody can read. Not in the administration, in private messages, at the login, in private forums or on the forms for contact and reports. Administrators and moderators are left out everywhere, because a script from elsewhere could do on a page what its reader may do.

AdSense needs looser rules for scripts than the other services. They only apply to pages with ads, and only after a yes. If you don't need the income, leave it off.

## If nothing arrives

- Look in a private window, not with your own account, and allow the service there.
- Blockers in the browser stop most of these services. Try without one.
- New accounts at AdSense have to be approved by Google first. Until then, the places stay empty.
- In [safe mode](trouble.md), none of these services are loaded.

See also [Data protection](../DATA-PROTECTION.md) and, against programs that sign up, [Against spam and trouble](order.md).
