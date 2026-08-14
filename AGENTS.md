# Portfolio

## Agent skills

### Issue tracker

Issues live as GitHub issues in `tedsimonian/portfolio`, managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five canonical triage roles use their default label strings. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` and one `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Claim ceiling

Ted's LinkedIn bounds every published claim about the LottieFiles role.
The approved metrics and the do-not-use list are `.wayfinder/assets/design-decisions.md` §10; read it before writing any copy about that role.
`.wayfinder/assets/lottiefiles-retrospective.md` is far richer than what may be published and is context only, never a source to quote.
Ted's phone number appears nowhere, not on the site and not in the résumé (§21).
No page names where Ted lives now either (#35), and `Profile` has no field for it, for the same reason it has none for a phone number; `src/content/profile.ts`'s doc block has the argument.
The per-role `location` in `src/content/roles.ts` is employment history, not a current place, and stays.

Six LinkedIn bullets cannot literally supply a page of prose, so the working rule any long-form copy is written under is this: **copy may develop, explain and take a position on what LinkedIn already asserts, and may never introduce a new checkable specific about the record.**
No new number, system, date, count, version, ticket, tool or person.
Method, reasoning and cost carry no independent check, which is what makes them safe to write and also means only Ted can confirm they are true, so list them for him rather than settling them yourself.

A figure spelled out in words ("four percent") is still a figure and evades a metric reference entirely, and so does one typed into a component instead of the content layer.
Reference the table instead, so a change to §10 cannot leave a figure behind.
`check-content.mjs` part 7 enforces both halves over every source file parts 4 and 5 do not already read, which is all of `src/` bar the content layer's own modules: no approved figure spelled as a word, and no approved figure written as digits unless `PINNED_FIGURES` there pins it.
`/styleguide` is the only pin, because a `.marked` and a `.tnum` specimen need real figures to demonstrate anything; Ted supplied those from analytics and ruled on 9 Aug 2026 that the values stay exactly as written.
Read that part's header before adding a figure anywhere outside `src/content/`: the answer is almost always `<MetricProse />`, and a second pin is a decision rather than a new row.

## The hexagon

The motif's geometry exists twice, on purpose, and neither copy is the odd one out.
`src/styles/tailwind.css` §5 holds it as CSS custom properties, for anything the browser lays out; `src/lib/hex.ts` holds it as viewBox constants, for anything drawn as SVG.
The lattice belongs to the second of those too: the cell transform, the gutter and the framing viewBox are all in `hex.ts`, so a component that draws an arrangement of tiles positions them rather than deriving where they go.
Read §5's header before touching either, and add to one of those two rather than writing the hexagon's arithmetic a third time.

## Motion

The motion tokens also exist twice, but here one copy owns and the other mirrors.
`src/styles/tailwind.css` §6 owns all seventeen, easings included, and §9 owns the reduced-motion degrade; `src/lib/motion.ts` restates them in seconds and bezier arrays because `motion` cannot read a custom property.
Change the stylesheet first and the module second, and never put a literal duration, easing or distance in an animation.
`pnpm check:content` part 9 holds the pair equal in both directions, degrade included, so editing either file alone fails; that part's own doc block carries the argument for where ownership sits.

## Site content

All site copy lives in `src/content/`, never inside a component, and the few strings that still do not are recorded in `docs/verification.md` rather than listed again here.
Start at `src/content/claims.ts`, which encodes the ceiling as types: the approved metric table is closed, and prose references it rather than containing numbers.
Nothing in `src/content/` contains JSX or imports React, so the barrel is usable from `generateMetadata`, a route handler and a server component alike.
`pnpm check:content` verifies all of it against the vault it was decoded from.
Four of the eight approved metrics are currently unrendered, because the case studies were where they were quoted; the table is §10's approved list rather than an inventory of what the site draws, so do not prune it.

Ted answered a per-passage copy review on 9 Aug 2026, and three of its rulings outlive the pass.
`docs/verification.md` is the record for all three: the versions he was shown, the measurements and the argument live there and nowhere else, and `src/content/landing.ts` and `src/content/metadata.ts` keep only the prohibitions, beside the strings they bind.
Terms of art on the landing page get named **and** explained, which is why the second impact-strip paragraph is now the only landing string whose wording is no longer issue #8's.
What ships names all five terms and glosses three of them inline, leaving the custom skills library and the definition of done unglossed on purpose: Ted rejected the longer version that defined all five after a colon, so glossing the remaining two completes the paragraph into the shape he turned down.
The strings issue #8 never reached are the section headings in `landingSections`, not this paragraph.
The ruling is scoped to the landing page, so the About page's agent-infrastructure paragraph keeps its terms unexplained on purpose.
`siteDescription` says Ted _acted_ as technical lead, past tense like every other surface, and is a `Claim` rather than a plain string, so widening it back costs a provenance call rather than an edit nobody notices.
Rewriting a tier-1 blurb on `/builds` for readability is allowed and changing a specific in one is not, which is the limit `fromPublicArtifact()` sets and `src/content/projects.ts` spells out.

The timeline's plain strings are checked too, not only its `Claim`s: `check-content.mjs` part 3 compares every title, employer, employment type, location and arrangement against the vault entry it was decoded from, per entry.
A shipped string that deliberately departs from the vault needs an entry in `NORMALIZED_DECODES` there, which pins both the vault's wording and the site's.
The comparison itself is never loosened, and editing either half of a pinned pair fails the test.

## The case studies are gone

Ted removed all four on 8 Aug 2026, on the grounds that the writing was not good enough to publish and wants revisiting rather than patching.
Out with them went the MDX bodies, `src/content/case-studies.ts`, the `/work/[slug]` route and its template, `mdx-components.tsx`, the four sharing-card PNGs, every link that reached a study, the whole MDX toolchain (`@next/mdx`, `@mdx-js/*`, `remark-gfm`, `@types/mdx`), and `@tailwindcss/typography` with the `.prose` block that configured it.
`check-content.mjs` part 7 went too and should not have: only its five-part-shape check was about the studies, and the figure rules were the one thing reading a file outside `src/content/`.
It is back, widened to all of `src/`, and its header records what the removal got wrong.
`/work` stays and is the career record; only the per-study pages under it were removed.
Do not read that removal as "nothing may be added to `/work`": §13's tier-2 strip of client products moved there from `/builds` on 14 Aug 2026, when Ted ruled that `/builds` holds his own projects and nothing else, and `src/content/work.ts` argues why a list of employers in the timeline's register is the career record rather than a return of what was removed.
Nothing is commented out or feature-flagged - `git show 3484827` is where the old copy lives, and bringing a study back means bringing all of the above back with it.

The four URLs they had (`/work/owning-the-plugin-ecosystem`, `/work/agentic-development-infrastructure`, `/work/after-effects-render-crisis` and `/work/wildermarch`) answer 404 on purpose, and are out of the sitemap on purpose too, for the reason `src/app/sitemap.ts` gives.
Ted decided on 9 Aug 2026 that they stay dead and are never redirected, to `/work` or anywhere else: a redirect promises the reader the page they clicked and hands them a career timeline instead, and it keeps a dead URL alive in search results long after the page is gone.

`claims.ts` has a fourth source, `fromLiveSite()`, for a claim read off a third party's live website rather than a vaulted file.
It exists because `classedup.com` repositioned after `original-site-copy.md` was captured and Ted chose on 2026-08-04 to rewrite the blurb and keep the link; the constructor requires the URL, the date it was read and the page's own title.
It cannot promise what the other three promise, since the artifact behind it moves without anybody editing this repository, so `check-content.mjs` part 12 pins the four values instead of comparing them to a source, on `NORMALIZED_DECODES`' shape.
A second such claim is a second pin entry and a second decision, never a relaxed rule.
Do not use it for anything about Ted's own record, and note that an ISO date in `src/content` trips part 5's phone-number scan, which is why `readOn` is spelled the way the vault spells a date.

## Wildermarch

The game reaches this site as a link and nothing else.
Ted removed `/play` and its captured board on 2026-08-04 (#14 shipped it, then was reversed), so the surviving route to the game is the demo link on the Wildermarch card on `/builds`, whose URL is `WILDERMARCH_DEMO` in `src/content/projects.ts` and is also what the About page uses.
No game code has ever entered this bundle (#13) and no game data does now.
If a board ever comes back, `git log -- src/content/wildermarch-board.ts` has the capture recipe and the history of `scripts/check-content.mjs` has the check that held it to the game's own spectator redaction; a board somebody drew would be the worst thing this repository could ship.

## Sharing cards

The PNGs under `public/og/` are generated, not drawn.
`pnpm og` builds the site, screenshots `/og/[card]` in a real browser and rewrites them together with `public/og/cards.json`; never hand-edit either, and re-run it after changing card copy or anything in `DESIGN_INPUTS` in `scripts/capture-og.mjs`.
`check-content.mjs` part 11 fails when they have gone stale, which is the only thing keeping a committed image honest.
Satori was measured and rejected, so there is no `opengraph-image.tsx`: `scripts/capture-og.mjs` carries the three reproductions and the argument.
Ted picked the nameplate on obsidian on 2026-08-04 and the portrait treatment is not coming back; `src/lib/og-cards.ts` records that.

The manifest route is `/og-manifest.json` and must never move under `/og`, where its own output file at `public/og/cards.json` served itself in its place and silently froze the freshness digest.

## Outbound links

Open a URL in a browser before shipping it; a status code alone proves nothing, in either direction.
One guessed Adobe URL was a soft 404 served as `200`, and `agreementexpress.com` 301s onto the acquirer's site.
The Figma Community link fails the other way: CloudFront answers a headless browser with `403 Request blocked` and an ordinary user agent with the real page, so set a normal UA before calling it dead.
`design-decisions.md` §21 governs what may be linked at all, and no private repository ever may be.
Its claim that `tedsimonian/equity-agent` is private is stale; that repository is public and its link is allowed.
Every outbound link was opened and recorded in `docs/verification.md` on 2026-08-04.
A link that resolves can still be wrong: `classedup.com` answered fine while the copy beside it described the product that URL used to reach, so read the page against what the site says about it, not just for a pulse.

## Contact

`design-decisions.md` §19's block is the footer, on every page, and the landing page has no contact section: Ted moved it there on 2026-08-04 and the reasoning is in `src/components/Footer.tsx`'s doc block.
Read that before concluding §19 was dropped, and do not add a contact section back to `src/app/page.tsx`; two copies of one address within a screen is what removing it bought.
The About page's "Elsewhere" rail is a different thing on a different page and stays.
Every address, URL and label comes from `profile.links`, the new-tab rule from `src/lib/contact.ts`, and the lead-in and legal line from `src/content/footer.ts`; nothing about reaching Ted is written into a component.

**There is no `mailto:` on this site, and `/contact` is the page that replaced it.**
Ted removed the scheme on 14 Aug 2026; `src/content/profile.ts` carries the argument and `src/content/contact.ts` carries the page.
The address is rendered as text beside `CopyAddress` on `/contact` and in the footer, which is what §19 asked for in the first place.
`profile.links` has no `email` entry any more, it has `contact`, so every surface reaching a channel reaches a route rather than a scheme; `src/lib/contact.ts` lost the exemption that existed only for `mailto:`.
The page lists exactly the channels this repository already knew about, and its doc block says which ones were deliberately left out.
`design-decisions.md` §21's LinkedIn URL is superseded too: Ted supplied the vanity address `/in/ted-simonian` on the same day, `docs/verification.md` records how it was checked against LinkedIn's own redirect, and `check-content.mjs` part 5 pins all three spellings.
The résumé Ted supplied later that day prints the same vanity address, which is §21's own artifact agreeing with the correction.

**The rows under "Elsewhere" on `/contact` are names and nothing else.**
Ted cut every per-row description on 14 Aug 2026 as useless, so `ContactChannel` has no `blurb` field and `app/contact/page.tsx` renders no line under a row; `booking.blurb` went with them at the source, having had no other reader.
The address keeps its one line, which is his wording, and the page keeps its lead.
Adding a description back means adding the field, the rendering and a decision, in that order.

## The résumé

`public/ted-simonian-resume.pdf` keeps that filename forever, so links already in the wild keep working; `src/content/profile.ts` has the argument.
`.wayfinder/assets/resume-2026.pdf` is the same bytes, with `resume-2026.txt` beside it as the decoded text, and both are replaced together whenever Ted supplies a new one.
Read the PDF's own content streams rather than trusting a supplied text file: it is ASCII85 then Flate, and the streams are the source of truth.

**The site never says how long it is.** Ted removed "one page, PDF" from the board tile and `/contact` on 14 Aug 2026, when the résumé went to two pages, and his instruction was to drop the claim rather than to correct it.
Do not write a page count, a file size or a reading time anywhere.

The résumé is **not** a claim source: `ClaimSource` in `claims.ts` is closed at four, and every timeline string is still decoded from `linkedin-experience.md` and pinned by `check-content.mjs` parts 1 and 3.
What the résumé is good for is corroboration and contradiction.
Where it contradicts the site unambiguously the site is wrong; where it is silent, ambiguous or disagrees with itself, nothing changes and the difference is reported to Ted.
It is trimmed to two pages, so it carries three roles against the timeline's eight and drops the patent, and none of that is a disavowal.
`docs/verification.md`'s "Open for Ted" holds the current list of what it leaves open.

## Booking a call

The Cal.com floating button is on every page, mounted from `src/components/Layout.tsx`.
Every literal in Ted's own embed snippet lives in `src/content/booking.ts` and is marked as his; nothing else about the snippet survived.
Three things are worth knowing before touching `src/components/BookingWidget.tsx`, because all three were found by running it rather than by reading the docs.
Cal reuses a floating button it can find by id but never refreshes that element's `data-cal-config`, so the theme has to be written back after the instruction.
React does not diff attributes while hydrating, so anything theme-dependent must be produced by an effect or an event handler rather than by render - which is why `BookingButton` opens the booker itself instead of wearing Cal's click attributes, and why `Header.tsx` reaches for `useSyncExternalStore`.
And Cal's button lives in a shadow root with `outline: none`, so the stylesheet's focus rule cannot select it and the widget installs the site's own ring inside that root; `docs/verification.md` under Keyboard has the measurements.
Colour is never typed: `src/lib/brand-colors.ts` reads the site's own tokens off the live document, except where a custom property already crosses the boundary on its own, which is why that ring reads `--focus` rather than a palette.

## Header navigation

`src/components/Header.tsx` carries the routes that exist, in `boardTiles` order, and each new route's ticket adds its own link.
The nav is the routes only: two of `boardTiles`' six destinations leave the site and neither belongs here.
Contact joined on 14 Aug 2026 when it became a route, making four.
The row no longer has a width to run out of: the nav wraps to its own line when it stops fitting beside the wordmark, so a fifth and sixth destination need no spacing decision.
Check 320px anyway when you add one.

## Gate policy

Ted decided on 4 Aug 2026 that the three checks (the `fallow` audit, typecheck, then lint and format) run once over the whole branch before it merges, not before every commit.
The bar here is that nothing unchecked reaches `main`, because every merge to `main` deploys straight to production on a live domain; commits stay cheap while the work is in progress.

## Commit gate

The four structural fallow rules went back to `error` at #18, so new dead code fails the gate.
The gate only enforces what a change _introduces_: `fallow audit` excludes inherited findings, which is why it passes while `fallow dead-code` reports far more.
That wider report is expected, not a regression. A number of exports are exported and never imported, and `motion` is a dependency nothing imports; both are known, traced, and listed under "Open for Ted" in `docs/verification.md`.
`remark-gfm` used to be flagged there as a false positive that must not be removed, because `next.config.mjs` named it as a string that no static analysis could see.
That no longer applies: the case studies were the only MDX and the whole toolchain went with them on 8 Aug 2026.

`docs/verification.md` is the whole-site verification record, per route and per gate. Re-run its checks after changing copy, routing, dependencies or the motion tokens, and update it in place.

## Maintaining this file

Keep this file for knowledge useful to almost every future agent session in this project.
Do not repeat what the codebase already shows; point to the authoritative file or command instead.
Prefer rewriting or pruning existing entries over appending new ones.
When updating this file, preserve this bar for all agents and keep entries concise.
