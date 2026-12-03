# Client Voices: how to publish a new update

The page `/client-voices` is built from one data file: `src/data/client-voices.ts`. To add a client update you add one
object to the `VOICES` array. No page or component needs to change. The feed, the filters and "Load more" pick it up.

## Before you add anything

1. The client has agreed to it being shown here (or it is their own public post and you link to it).
2. You have the original: the LinkedIn post, the review, or the document it came from.
3. You copied any quote **word for word**. Do not shorten, polish or combine statements.
4. You know the publishing date, or you leave `publishedAt` out. Never guess a date.

Then set `approvedForPublication: true`. Entries with `false` (or missing the flag) are never shown.

## The fields

| Field | Required | Notes |
|---|---|---|
| `id` | yes | Unique, lowercase with dashes. Also the anchor: `/client-voices#<id>` |
| `clientName` | yes | |
| `clientRole`, `businessName` | no | Shown under the name |
| `profileImage` | no | A path under `/public`. Photo or logo |
| `serviceCategories` | yes | One or more of `web-solutions`, `ai-solutions`, `content-solutions`, `brand-solutions` |
| `contentType` | yes | `recommendation`, `video`, `post`, `partnership` or `review` (decides the card design) |
| `sourcePlatform` | yes | `LinkedIn`, `Google`, `Client review` or `Partnership declaration` |
| `publishedAt` | no | `2026-08-25` or `2026-04`. Unknown? leave it out: the entry is listed last |
| `quote` | for written content | The client's words |
| `description` | for videos, posts, partnerships | A short neutral line about the content |
| `mediaType` + `mediaUrl` | no | `linkedin-embed` with the embed address, or `image` with an image path |
| `embedHeight` | no | Height of the embedded post, px |
| `originalPostUrl` | for embeds | The original. Shown as "View original" |
| `caseStudyUrl` | no | Adds "Read the case study" |
| `featured` | no | One entry only: it gets the large block at the top |

## LinkedIn embeds

LinkedIn posts can be embedded with the address `https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:<id>?collapsed=1`
(or `urn:li:share:<id>`). Use the `<id>` from the post's own address. Posts do not load until the visitor presses the
button, and the original link is always shown, so a post that cannot be embedded still works.

The date of a LinkedIn post is inside its id: `new Date(Number(BigInt(id) >> 22n))`.

## Filters

The service filter shows only services that have at least one published entry, and the type filter only the types
that exist. Adding the first AI or Content entry makes that filter appear on its own.

## Checks

The file validates itself: an entry that is missing required parts, has a bad date, a duplicate `id`, or an embed
without `originalPostUrl` is skipped, and in development the reason is printed in the terminal
(`[client-voices] "<id>" skipped: ...`).
