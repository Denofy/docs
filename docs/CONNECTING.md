# Connecting other software

## API

Every forum has its own documentation at `/developers`, and a description for tools at `/developers/openapi.json`. Members make keys under Settings, API keys, and choose what each may do. Keys act as their member, never reach the admin area, and only moderate if that is ticked.

The API has a version, which is part of its address: `/api/v1`. As long as it stays at 1, no call, field or answer goes away or changes its type. New ones can be added at any time, so ignore what you don't know. The same holds for the events and contents of webhooks. A test compares both with [the list of promises](https://github.com/Denofy/Denofy/blob/main/tests/contract.json) at every change.

### Pictures

Describe pictures for people who can't see them: `![What it shows](…)` in a text, and `captions` for an album, one for each of its `files` in the same order. A minus sign instead of a description marks a picture that is only decoration. If the forum [requires descriptions](admin/pictures.md#descriptions-of-pictures), new pictures without one are refused with status 422.

## Apps that act for members

An app doesn't have to ask members for a key. It sends them to a page of the forum where they agree, with OAuth 2: code flow with PKCE (S256). All addresses are at `/.well-known/oauth-authorization-server`.

An administrator adds the app under Admin, Logins and allows access to the API there. That is off for sites that only use the forum for their logins.

- **Scopes** are `read`, `write` and `messages`. Members agree to private messages separately, so look at `scope` in the answer. Moderating needs a key.
- **`resource`** says what the token is for: `https://forum.example/api/v1`, which is also the standard, or `https://forum.example/mcp`. A token for one doesn't work at the other.
- **Access tokens** work for an hour. Each refresh token works once and brings a new pair. If a used one comes back, the connection ends. After 60 days without use it ends, too.
- Apps without a secret ask the member at every new connection.

### Programs nobody has added

If the administration allows it, the client ID can be the https address of a JSON file in which the program describes itself (Client ID Metadata Document). It needs `client_id` with exactly this address, `client_name` and `redirect_uris`, and has to work without a secret (`"token_endpoint_auth_method": "none"`). The forum doesn't follow redirects, reads at most 20 KB and waits 5 seconds. For `http://localhost` and `http://127.0.0.1`, the port may differ from the one in the file.

## AI assistants

The address is `/mcp`. It speaks the Model Context Protocol in the versions 2026-07-28, 2025-11-25, 2025-06-18 and 2025-03-26, answers every request with JSON and keeps no sessions. Every tool uses the API, with the same checks and the same 120 requests a minute. [Connect an AI assistant](guide/assistants.md) shows how members and administrators use it.

## Webhooks

Admin, Webhooks. Denofy calls an address when something happens, as JSON or as a message for Discord and Slack. Every call is signed:

```
Denofy-Signature: t=1735000000,v1=<HMAC-SHA256 of "t.body" with the secret, in hex>
```

Compare the signature and refuse old times. Failed calls are repeated five times within about fifteen hours. A webhook only hears about public forums unless you choose otherwise.

If you keep copies elsewhere, follow `topic.removed`, `topic.restored`, `post.removed` and `post.restored`, so that what is taken down here also disappears there.

## Logging in here with other accounts

Admin, Logins. Works with any OpenID Connect service: enter its issuer, client ID and secret, and give the service the address shown afterwards. An existing account is never joined just because the email address is the same. Members connect it themselves, with their password.

## Logging in elsewhere with this forum

Also under Admin, Logins. Denofy is a complete OpenID Connect provider: issuer is the address of the forum, everything else is found at `/.well-known/openid-configuration`. It supports the code flow, with PKCE (S256), which is required for apps without a secret. Scopes are `openid`, `profile`, `email` and `groups`. Members agree once per site and can take it back under Settings, Security.

## Own network

Webhooks, login services and feeds can't reach addresses on your internal network, so that nobody can use the forum to look around there. If your Keycloak or chat runs next to the forum, start it with `PRIVATE_NETWORK=1`.
