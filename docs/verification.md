# Site verification

The record for [Verify the whole site](https://github.com/tedsimonian/portfolio/issues/18), the last ticket on the rebuild map.

First run on 2026-08-04 against `6d8af72` and against the live site at <https://tedsimonian.dev>, which was byte-for-byte the same build.
Re-run on 2026-08-08 against the case-study removal, locally only.
Re-run again on 2026-08-09 against the second copy round, locally only.
Re-run once more on 2026-08-09 against the restored part 7, locally only.
Re-run on 2026-08-10 against the 404 page's copy move, locally only.
Re-run on 2026-08-14 against the contact page, the booking widget, the builds/work split and the LinkedIn address, locally only.
Re-run again on 2026-08-14 against the new résumé and the copy it settles, locally only.
Local checks ran on the production build served by `next start`, not the dev server, so what was inspected is what deploys.

Re-run this file's checks after any change that touches copy, routing, dependencies or the motion tokens.

## Gates

Re-run repo-wide on 2026-08-14, after the contact page, the booking widget and the builds/work split, and again the same day after the new résumé.

| Gate                | Result                                  |
| ------------------- | --------------------------------------- |
| `pnpm build`        | clean, 19 static pages                  |
| `pnpm typecheck`    | clean                                   |
| `pnpm lint`         | clean                                   |
| `pnpm format:check` | clean                                   |
| `pnpm test`         | 15 modules checked, 3 icons matched     |
| `fallow audit`      | no introduced findings                  |
| `pnpm audit`        | **0 vulnerabilities**, as of 2026-08-14 |

The résumé run added no dependency and no route, so `pnpm audit` was not re-run for it and the route list is unchanged.
The static-page count moved anyway, from 18 to 19, because the 18 was an undercount rather than a different route set: `/contact` brought its own `/og/contact` sharing card and the run that added it recorded only the route.
19 is what `next build` prerenders for the route set both runs share, counted off the build's own manifest.

The module count went from 13 to 15 with `booking.ts` and `contact.ts`, and the page count from 17 to 19 with `/contact` and its sharing card; both are covered by the parts already there rather than by a part written for them.
`@calcom/embed-react` is the run's one new dependency and `pnpm audit` was re-run because of it.

`fallow audit` reports no introduced findings against `f3d2fdd` and excludes four inherited ones: the unused `projects` export, the unused `motion` dependency, and `puppeteer-core` and `tailwindcss` used in production from `devDependencies`.
The advisory `/styleguide` styling finding the 2026-08-09 run had to explain away does not arise here, because this change leaves that page alone.
Two advisory `css-token-drift` lines in `HexBoard.tsx` do come back as introduced rather than inherited, and neither is new: both are byte-identical to `f3d2fdd` and moved ten lines down when the doc block above them grew, which the line-shift heuristic reads as drift.
That exclusion list belongs to the `f3d2fdd` run and is not the current one.
The résumé run was audited against `5fe5cd8` and reports no introduced findings in its twelve changed files, over eight inherited ones rather than four: five in `roles.ts`, on the `timeline` and `detailedRoles` exports plus the type export and private type leaks beside them, and the three dependency findings already named above.

`pnpm typecheck` fails in a worktree that has never been built, on two unresolved imports of `@/images/ted-portrait.png`.
That is `next-env.d.ts` missing rather than a type error: the file declares the image modules, Next generates it, and `.gitignore` keeps it out of the tree.
`pnpm build` writes it and the gate is clean afterwards, which is worth knowing before the same two errors are diagnosed as real.

`pnpm check:content` caught the copy round's one generated artefact on the first run: part 11 failed on a stale `about` sharing card and named the fix.
`pnpm og` was re-run and all four cards recaptured; only `about.png` changed, which is the freshness check and the capture agreeing about what moved.
Neither 2026-08-09 change added a dependency - the first touched copy only, the second only the checker and a comment - and neither did the 2026-08-10 copy move, so `pnpm audit` was not re-run for any of the three.

The rebuild opened at 22 vulnerabilities, one critical and ten high, and ended at zero on the first run.
`puppeteer-core@25.5.0`, added hours earlier for the sharing-card capture, introduced none.
The 2026-08-08 change only removed dependencies, so the vulnerability count cannot have risen and `pnpm audit` was not re-run.

`pnpm test` reports fewer subjects than the first run because it has fewer to check: the four MDX bodies are gone with the studies.
The part that read them is back and reads all of `src/` outside the content layer instead; see "The styleguide figures, and part 7 restored" below.
The module count went from 12 to 13 on 2026-08-10, which is `not-found.ts` arriving: parts 4 and 5 read every `.ts` at the top of `src/content/`, so a new module is covered by the parts already there rather than by one written for it.

**No Pixi anywhere.**
No game engine appears in `package.json`, in `pnpm-lock.yaml`, in `node_modules` or as a script tag on any live route.
The string `PixiJS` survives only as prose, in Wildermarch's stack list on `/builds`.

## Every route, three ways

Five routes, each in light parchment, dark ink, and at 320px.
No route overflows horizontally at any width: `documentElement.scrollWidth` equals the viewport on all 15 combinations, in both themes.

| Route      | Light | Dark | 320px |
| ---------- | ----- | ---- | ----- |
| `/`        | ok    | ok   | ok    |
| `/work`    | ok    | ok   | ok    |
| `/builds`  | ok    | ok   | ok    |
| `/about`   | ok    | ok   | ok    |
| `/contact` | ok    | ok   | ok    |

`/contact` is the fifth, as of 2026-08-14, and the page-height column is dropped rather than left stale: three of the five moved in the same change and the numbers were a record of one run rather than a budget anything is held to.
The header's four-link nav wraps to its own line at 320px, as `Header.tsx` says it should.

The four `/work/[slug]` rows are gone with the route.
`/work/wildermarch` and its three siblings answer 404 through the site's own not-found page, which carries the header, the footer and a link home.
Nothing on the site links to them, and the sitemap no longer offers them: it is five URLs, and the five are the rows above.

`/styleguide` and `/og/[card]` are internal and out of the five on purpose.
Both carry `noindex, nofollow` and neither is in the sitemap.

`/` and `/work` are shorter than they were after the case-study removal: `/` lost the featured strip under the timeline, and `/work` lost the study index above the career section.
`/builds` and `/about` were unchanged in height by that removal; `/builds` lost one link on each of two cards.

The 2026-08-09 copy round moved two of these heights back up, and both are the second strip paragraph and the two Builds cards getting longer rather than anything moving.
`/` gained 63px at 1440x900 and 157px at 320px, all of it in the strip's second paragraph.
`/builds` gained 29px at 320px and nothing at desktop width, where the longer card prose still fits the column it had.
No route overflows at any width after the change, and no console error appeared on any of the four.

No console errors on any route.
No broken images, no image without an `alt`, no link without an accessible name, one `h1` per page, `lang="en"` throughout.

### Long-form legibility

The light parchment mode is the tighter of the two, and it clears WCAG AA everywhere.
Measured on the longest page, across every distinct colour, size and weight combination on it.
That page was `/work/owning-the-plugin-ecosystem` on the first run and is `/work` now; the numbers are identical because they are the same tokens at the same sizes, and no colour token was touched.

|                                               | Light   | Dark    |
| --------------------------------------------- | ------- | ------- |
| Body paragraph, 17px                          | 6.27:1  | 7.35:1  |
| Section heading, 26px                         | 14.52:1 | 17.56:1 |
| Eyebrow, 13px, the tightest thing on the page | 4.5:1   | 5.08:1  |

The 13px eyebrow sits exactly on the 4.5:1 threshold in light mode.
Nothing on the page is below it.

## The 60-second test

The landing page paints in about a quarter of a second: TTFB 138ms, DOMContentLoaded 192ms, first contentful paint 264ms, measured 2026-08-04.

The first concrete figure a reader reaches is `10+`, in the impact strip.
Re-measured on 2026-08-08 and unchanged to the pixel at all four viewports: everything the case studies took out of this page was below the strip, so nothing above it moved.
Re-measured again on 2026-08-09 and still unchanged, for the same kind of reason: the paragraph that grew is the strip's second, and `10+` is in the first.
The page below that figure is longer, which is a cost to the scroll rather than to the test this section measures.

| Viewport | First figure at | Screens down | Where the board sits   |
| -------- | --------------- | ------------ | ---------------------- |
| 1440x900 | 1000px          | 1.11         | beside the headline    |
| 1366x768 | 1000px          | 1.30         | beside the headline    |
| 390x844  | 1209px          | 1.43         | stacked under the hero |
| 320x640  | 1245px          | 1.95         | stacked under the hero |

**The board passes.**
On a desktop or laptop it occupies the column next to the headline and costs no vertical distance at all, so the gap to the first figure is the hero's own height and nothing else.
On a phone the board stacks and adds roughly 300px, which is one extra thumb swipe.
In every case a concrete figure is one or two scroll gestures away, and the page keeps scrolling into conventional sections underneath, so nothing is gated behind reading the board.

## Reduced motion

Verified in a browser launched under `--force-prefers-reduced-motion`, not by reading the stylesheet.

Every token in the §9 degrade lands: `--lift-tile`, `--rise-reveal` and `--drift-amplitude` all go to `0px`, `--scale-in` to `1`, `--duration-reveal` to `90ms`, every stagger to `0s`, `scroll-behavior` to `auto`.
The two idle loops, `animate-drift` and `animate-glow-pulse`, stop, and drift drops its compositing layer with them.

It degrades to something designed rather than to nothing.
All 15 animated elements settle at opacity 1 with no residual displacement, so nothing is left invisible or half-moved.
The board renders complete: six tiles, all labels legible, the portrait glow frozen at the 0.55 midpoint the registered property was given for exactly this reason.

**Not re-run on 2026-08-08**, and here is the argument for why that is safe rather than skipped.
The removal touched no motion token, `pnpm check:content` part 9 still holds the stylesheet and `src/lib/motion.ts` equal in both directions including the degrade, and the animated elements were counted again: still exactly 15, all on `/`, running the same four keyframes.
The other three routes animate nothing and never did.

## Keyboard

All five routes traversed with real Tab presses, on 2026-08-04, again on 2026-08-08 and again on 2026-08-14.
**Every stop on every route shows a focus outline.** Nothing is skipped and nothing unreachable is reachable.

The landing page is 19 stops, in five parts: the header, then the board, then the one section link, then the footer, then the booking button.
The observed order is the header's 6 (Home, Work, Builds, About, Contact, then the theme toggle), the board's 6, the section link, the footer's 5 (Copy address, Contact, LinkedIn, GitHub, Resume), and the booking button last.
The board is traversed clockwise from the top, matching how it is drawn: Work, Builds, GitHub, About, Resume, Contact.
A focused tile carries four redundant indicators: the outline, a 2px offset, a 6px lift, and the hexagon stroke turning brand magenta.

Three of the additions land on every route: Contact in the header nav, Contact in the footer rail, and the booking button, which is mounted from the layout and is therefore the last stop everywhere.
Two other changes swapped a control without moving a count: the footer's email link became a Copy address button, and the About page's Elsewhere rail swapped its email link for a Contact link.
That is why the arithmetic comes out even below.
Every route gains exactly three, and `/work` and `/builds` then differ only by the two strip links that moved between them.

| Route      | Stops | Was | What changed                                                           |
| ---------- | ----- | --- | ---------------------------------------------------------------------- |
| `/`        | 19    | 16  | the three site-wide additions                                          |
| `/work`    | 14    | 9   | the three, plus the two links on the strip that arrived from `/builds` |
| `/builds`  | 16    | 15  | the three, less the two strip links that left                          |
| `/about`   | 17    | 14  | the three                                                              |
| `/contact` | 17    | new | the route itself                                                       |

Every stop the 2026-08-08 removal took out was a link to a page that no longer exists, and that round added no stop anywhere.
The `each case study | 10` row is gone with the route it counted.

On `/about` the tab order reaches the inline Wildermarch link before the Elsewhere rail, because the prose column precedes the sidebar in the DOM.
That is the correct reading order for the page and is left alone.

On `/contact` the order is the header's 6, then the page's own channels in content order (Copy address, Book a call, LinkedIn, GitHub, Resume), then the footer's 5, then the booking button.
So the page offers the address twice, and LinkedIn, GitHub and the resume twice, once in the body and once in the footer, because the footer is on every route and this page is the long form of it.
That is a second route to the same destination rather than a trap: every stop is reachable and every one is outlined, so it is left alone.

**Not re-traversed on 2026-08-09.**
The copy round added and removed no link, button or control anywhere, and the counts above were re-taken from the four rendered pages and still read 16, 9, 15 and 14.
That is a count rather than a traversal, so it proves the stops are the same stops and not that each one still shows its outline; nothing in a copy change can move an outline, which is why the cheaper check is the right one here.

**Re-traversed on 2026-08-14**, all five routes, against a `next start` build of the branch head driven through Chrome with real Tab presses.
No number in the table above is derived from the markup and none is estimated.
Focus was followed into the Cal floating button's shadow root, which is where its real `button` element lives, and each route was tabbed until focus wrapped back to that route's first stop, so each count is the whole cycle rather than the first run of stops.
The counts were taken twice, before and after the focus-ring fix below, and were identical both times.

The booking button needed that fix before the outline claim at the top of this section was true of it.
Cal renders the button inside a shadow root and ships it with `outline: none`, and a selector stops at a shadow boundary, so `tailwind.css` §7's own `:focus-visible` rule could never reach it.
Measured on the focused element: `outline-style` was `none`, with no box shadow, no border and no transform, and the only shadow present was the resting drop shadow the button also carries unfocused.
Putting the ring on the host element instead does not work either, and that was measured too: the host's box is zero width and offset from the button it contains, so an outline there paints where the button is not.
The ring is now installed inside the shadow root by `BookingWidget`, written against `--focus`, `--focus-ring-width` and `--focus-ring-offset`, because a custom property crosses a shadow boundary even though a selector does not.
That is also why this one colour is not read off the page the way the booker's three are: there is no iframe in the way, so the token resolves and follows the theme on its own.
After the fix all five routes were traversed again: the counts were unchanged at 19, 14, 16, 17 and 17, no stop was left without an outline, and the ring resolved to the light and the dark value of `--focus`, read off the focused element in each mode.

## External links

Every destination was opened in a real browser, not status-checked.

| Destination                           | Result                                                                          |
| ------------------------------------- | ------------------------------------------------------------------------------- |
| `github.com/tedsimonian`              | real profile                                                                    |
| `github.com/tedsimonian/equity-agent` | real, and marked **Public**                                                     |
| `wildermarch.vercel.app`              | the live demo, a working game lobby                                             |
| `racingedge.com`                      | real marketplace                                                                |
| `www.classedup.com`                   | real, and a music theory practice app since the rescued blurb was captured      |
| Adobe Exchange, LottieFiles publisher | real publisher page listing the After Effects and Premiere Pro extensions       |
| Figma Community, LottieFiles plugin   | real plugin page, and it independently shows 1m users                           |
| `linkedin.com/in/ted-simonian`        | Ted's profile, reached through the expected logged-out sign-in wall. See below. |

**No link to a private repository.**
Wildermarch links its demo and nothing else.
Necromaster and Fractured Isles appear nowhere on the site.

**The LinkedIn address changed on 2026-08-14** and was checked before it shipped, because an unclaimed vanity address answers with somebody else's page or with nothing.
The logged-out sign-in wall LinkedIn serves is identical for a real profile, for a profile that does not exist and for Ted's old id-form URL, so it proves nothing on its own and was not treated as proof.
What settles it is LinkedIn's own redirect: `linkedin.com/in/ted-simonian-kordolia-51426465`, the address this site carried and which is known to be Ted's, now answers `301` to `kr.linkedin.com/in/ted-simonian`, and the new address answers the same `301` to the same target.
A vanity address that is not claimed answers `404` instead, which was confirmed against a made-up one as a control.
So the two spellings are the same profile by LinkedIn's own reckoning rather than by ours.
All three responses were read with an ordinary link-preview user agent; a browser and a plain `curl` both get the wall or a `999`, which is the same class of trap the Figma link below sets.

The Figma Community link is worth a note for whoever checks these next.
It returns `403 Request blocked` from CloudFront to a headless browser and `200` with the real plugin page to an ordinary user agent.
A status code alone would have called a live link dead, the same way a status code once called a dead Adobe link live.

## Stale facts

Swept across the source, the built output and the live HTML.

| Looked for                      | Found                                                                                                           |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Vancouver as a current location | none; it survives only as the employment location on four historic roles, which is what `roles.ts` keeps it for |
| Yudae Labs                      | absent                                                                                                          |
| Fundmeister                     | absent                                                                                                          |
| Old LinkedIn URLs               | both absent; only `in/ted-simonian` appears. `check-content.mjs` part 5 pins all three spellings                |
| `mailto:`                       | **nowhere in `src/`**; the address is text with a copy control on `/contact` and in the footer                  |
| Old CargoSprout end date        | absent; the site says Nov 2023                                                                                  |
| A current place name            | none; the site never says where Ted is now                                                                      |
| Ted's phone number              | **nowhere**, including inside the PDF                                                                           |

The résumé check went through the PDF's content streams rather than its metadata: the file is ASCII85 and Flate encoded, which was decoded and read.
Re-done on 2026-08-14 against the replacement PDF, which is two pages and four streams rather than one page and one.
It carries an email address, a LinkedIn URL and this site's own address, and no telephone number of any kind.
The shipped `public/ted-simonian-resume.pdf` and the vaulted `resume-2026.pdf` are the same bytes as the file Ted supplied, checked by MD5, so this holds in production.

## What changed

Two things, both bookkeeping rather than site behaviour.

The four structural fallow rules went back to blocking, which `.fallowrc.jsonc` and the README both said would happen at this ticket.
The commit gate stays green: it enforces what a change introduces and excludes what it inherits, which was verified by touching a file with inherited findings and watching `fallow audit` still pass.

The README's script table had drifted from `package.json` and is corrected.

### Since this run

**The case studies are gone, on Ted's instruction of 8 Aug 2026.**
All four bodies, `src/content/case-studies.ts`, the `/work/[slug]` route and its template, `mdx-components.tsx` and the four sharing-card PNGs were deleted, along with every link that reached a study: the landing page's featured strip, the index above `/work`'s timeline, and the second destination on the Wildermarch and plugin-ecosystem cards on `/builds`.
Nothing is commented out or held behind a flag.

Three things went with them that only existed to serve them.
The MDX toolchain, since the four bodies were the only `.mdx` in the repository: `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `remark-gfm` and `@types/mdx` are removed and `next.config.mjs` is now empty of configuration.
`@tailwindcss/typography` and the `.prose` block that configured it, since the four bodies were the only long-form surface it dressed.
The `/styleguide` specimen panel that demonstrated `.prose` went with it, which is what leaves no `prose` class anywhere in the tree.
And `check-content.mjs` part 7 with its `SPELLED_FIGURES` table, which held the bodies to the five-part shape, to §10 and to never spelling an approved figure as a word.
That last one was a mistake, corrected on 9 Aug 2026; see the section below.
Part 11's assertion that the card list derives the studies went for the same reason.
No check was loosened to let the deletion through; each was removed together with the thing it was checking, and the header doc block records the numbering gap rather than closing it.

`/work` stays and is the career section Ted asked to keep.
`APPROVED_METRICS` keeps all eight rows although four are now unrendered, because that table is §10's approved list rather than an inventory of what the site draws.

`pnpm og` was re-run, so `public/og/` and `public/og/cards.json` hold four cards rather than eight and the freshness digest matches the design in the tree.

**The spelled-out plugin count is gone**, and so was the check that closed the hole it came through, until 9 Aug 2026.
`owning-the-plugin-ecosystem.mdx` had written "ten" in five sentences where §10 approves `10+`, which is a floor rather than a count.
That was fixed, then part 7 was written so prose could not do it again, and the prose was deleted with the studies.
Deleting the check alongside it was wrong, for the reason the next section gives.

## The styleguide figures, and part 7 restored

Checked on 2026-08-09, against Ted's ruling the same day that the figures on `/styleguide` are real analytics numbers and do not change.

`/styleguide` demonstrates two typography styles with figures about Ted: `.marked` wraps `+20%` and `2.07 → 3.08`, and `.tnum` sets `1,000,000 · 200 · 0.3%`.
Both specimens need a real figure to demonstrate anything, so the values were never the problem.
The problem was that nothing checked them.
They are written into `src/app/styleguide/page.tsx` by hand, and parts 4 and 5 only ever read `src/content/`.

Removing part 7 with the case studies is what left that unwatched, and the removal reasoned from the wrong premise.
Only its five-part-shape check was about the studies.
Its other three were about figures, and it was the one part willing to read a file outside the content layer.
Prose was never the only place a figure can be typed by hand; `/styleguide` had been doing it the whole time.

**Part 7 is back, with its subject widened from one MDX directory to all of `src/` outside `src/content/`.**
It restores the out-of-ceiling term search, the spelled-figure search and the coverage check that holds `SPELLED_FIGURES` to §10's table, and adds a numeral search built the same way, from `APPROVED_METRICS` rather than from a list somebody maintains.
The three styleguide strings are pinned verbatim in `PINNED_FIGURES`, on the shape part 3 and part 12 already use for a shipped string that departs from its source.

Widening the directory rather than naming files is what stops the same removal twice: a directory of one feature empties when the feature goes, and `src/` does not.
A component added tomorrow arrives inside the check rather than beside it.

Two guards decide where a written figure begins and ends, and the pin and the numeral search share them so the two cannot come to disagree about it.
A figure is not found when a digit runs into it from the left, which is what keeps `1,000,000` from being read inside `11,000,000`.
It is not found when a digit runs into it from the right either, but a period or a comma with nothing but prose after it ends a sentence rather than the number, so those no longer hide a figure from the search.
The pin is matched under the same two guards rather than as a bare substring, and that is what makes "character for character" true of it.
Without them, a digit added at either end of a pinned line left the pinned string still present and still there exactly once, and the search then skipped the longer number for the same reason it skips the tail of any other.

The content layer is excluded from this part by the list of files parts 4 and 5 actually read, not by its directory name.
Those two read the top level of `src/content/` and only its `.ts` files, so excluding the directory recursively would have left a module in a subdirectory read by neither part.
`src/content/case-studies/` is the shape AGENTS.md contemplates coming back, which would have landed a returning study in exactly the gap this part exists to close.

Verified by breaking it seven ways, each of which failed loudly and named the file and line:
editing a digit inside a pin, deleting a pinned line, editing only the `200` that no search looks for, typing an approved figure into `Footer.tsx`, spelling one out there, emptying a spelling row, and adding a rendering row for a figure §10 does not approve.

Five more cases were added after a review found the two boundary holes, and all five now fail as they should.
`11,000,000 · 200 · 0.3%` and `2.07 → 3.085` fail the pin's exactly-once check instead of passing it, and `Render errors fell to 0.3%.`, `Exports rose 20%,` and `shipped in 48 hours.` typed into `Footer.tsx` are found instead of being read as punctuation and let through.
The two false positives the guards exist to prevent were checked in the same round and stay silent: `2.078` is not the approved `2.07`, and `1,000,0000` is not `1,000,000`.
A `.ts` module dropped into `src/content/case-studies/` is now read by this part and its figure caught, where before the narrower exclusion left it read by nobody.

**The rendered page is unchanged.**
`/styleguide` was built before and after; the prerendered HTML is identical once the per-build id and the content-hashed asset URLs are normalized, RSC payload included.
The only edit to the page is a source comment pointing at the pin.

**The Classed Up blurb now describes the product the link actually reaches, and the claims system grew a fourth source to say so honestly.**
`www.classedup.com` was opened in a browser on 4 Aug 2026 and reads as a music theory practice and ear training app for iPad and Mac, with quizzes, note and chord trainers, a metronome, a tuner, and packages mapped to the RCM and Faber piano syllabus.
The blurb was rewritten to match and the link kept.
Nothing in it says anything about Ted's part in what the product became; the strip's claim is that he shipped it, which the repositioning does not touch.

The rewrite is not in any vault and never will be, so calling it a public artifact of Ted's would have been a false provenance.
It is a `fromLiveSite()` claim instead, which records the URL, the date it was read and the page's own title, and `check-content.mjs` part 12 pins all four values against a one-entry table.
The pin was watched to fail on six separate tampers: the sentence edited alone, the pinned date edited alone, the shared URL constant edited alone, the link unpicked from the reading, the recorded title edited alone, and a second unpinned live-site claim added.
No existing check was loosened to let the new sentence through.
That pin is deliberately weaker than the vault comparisons and says so: it proves nobody edited half a pair, not that the page still says this.
Re-opening the page is a human job, and this file is where the answer goes.

`/builds` was read in a real browser in both themes at 1440px and at 320px.
The strip's geometry is unchanged: the blurb wraps to the same two lines as Racing Edge at desktop width and clamps to the same two-line height at 320px, with no horizontal overflow.

**The second copy round landed on 2026-08-09**, on Ted's per-passage verdicts.
Seven passages were put to him and he answered each one: five were taken as drafted, and two he kept.
The five are Equity Agent's first paragraph, all three of Wildermarch's strings on `/builds`, and the About page's search-result description.
The two he kept are the About page's agent-infrastructure paragraph and, as a passage, the landing page's second strip paragraph.

The strip paragraph is the one thing here that was written rather than chosen, and it took two rounds and a measurement to settle.
Ted kept the passage but answered the question behind it with "do both": name each term of art and then explain it.
Neither the shipped sentence nor the drafted replacement does that, so a third version was written to his ruling.
That first attempt gave every term its own colon and its own definition, and it was measured before it was offered rather than after: 82 words against the shipped 36, seven rendered lines against the shipped four, and 94px added to the landing page at 1440x900.
On the page it read as a glossary rather than as prose, so it went back to him with those numbers instead of being shipped on the strength of satisfying the ruling.

**He chose the shorter one on 9 Aug 2026, with all three in front of him**, and it is what ships.
It keeps all five terms on the page and searchable and glosses three of them inline, leaving the skills library and the definition of done to the sentence around them.
Measured the same way as the version it beat: 66 words, six rendered lines against the first paragraph's four and the third's three, and 63px added at 1440x900 and 157px at 320px.
The `10+` in the paragraph above is untouched at 1000px and 1245px, so the growth is all below the first figure a reader reaches.

Two things are worth saying plainly about that sequence.
The seven-line version was never shipped and never seen by anyone but him, which is what raising the trade before resolving it bought.
And the cost of doing both at all is real and is now on the page: the strip's middle paragraph is its longest, by two lines.

Two things were deliberately not changed and are worth recording as decisions rather than omissions.
The About page's agent paragraph keeps its unexplained terms, because the question was scoped to the landing page and that page has a reader who already chose to be there.
The landing hero, the six tiles and the section headings are untouched.

**Wildermarch's gameplay line no longer calls the win conditions secret**, and that is recorded here rather than absorbed.
The README it was decoded from says "secret win conditions" and the shipped sentence says "win conditions", so `/builds` no longer tells a reader the objectives are hidden from the other players.
Ted was given the choice on 2026-08-09 and chose to record the drop rather than restore the word, keeping copy he had already approved intact.
It belongs in this record because it is a published claim that is narrower than its source by decision, alongside the two adjectives the same pass dropped, and `src/content/projects.ts` sets it apart from them because a mechanic is a larger thing to lose than a qualifier.

**The site description is in the past tense now**, which is a claim change rather than a copy one.
It read "a full-stack engineer and technical lead" from issue #17 until now, while the hero, the About page and `roles.ts` were all careful to say he acted as one.
It reads "Ted Simonian is a full-stack engineer working remotely, who acted as technical lead for a plugins team."
Ted narrowed it himself on the grounds that the description travels furthest, so it is the worst surface to be loose on, and settled the tense the same way on 9 Aug 2026: the present tense here asserted a role `roles.ts` ends in Aug 2026, on the one sentence a stranger meets before any page.
He settled the clause order on the same day, with three candidate sentences in front of him: "working remotely" is the only present-tense fact the snippet carries, so it leads rather than trailing the past clause, at the named and accepted cost of putting the relative clause further from the noun it modifies.
It is also a `Claim` now rather than a bare template literal, which is what the site's own machinery uses to make a widening cost an explicit provenance call; being a plain string is how the loose version survived this long.

`pnpm og` was re-run, and `about.png` is the only card that changed: it is the only one whose standfirst is a route description, and the new sentence still sets to two lines inside the card.

## The 404 page speaks in the first person

Changed on 2026-08-10, on Ted's instruction the same day.

The page read "Sorry, we couldn’t find the page you’re looking for." and now reads "Sorry, I couldn’t find the page you’re looking for."
Every other sentence on this site is one person talking, and `we` put a company behind a portfolio at the moment a reader is least sure they are in the right place.
Nothing else on the page changed: the `404` label, the "Page not found" heading and the "Go back home" button are the strings they were, and the markup and the classes are untouched apart from the four literals leaving them.

**The four strings moved into `src/content/not-found.ts` rather than being edited where they sat.**
AGENTS.md and `src/content/index.ts` both carry the rule that site copy lives in the content layer, and this page was still holding its own copy in JSX, so editing it in place would have shipped the fix and left behind the reason the page could drift in the first place.
That matters more here than the page's traffic suggests, because this is where the four removed case-study URLs land: an old link or a stale search result reaches this page and no other.

The claim ceiling does not reach these strings.
None of the four is a metric or an assertion about Ted's record, so none is a `Claim` and no provenance source applies.
`404` moving into the content layer is safe twice over: part 7's figure rules read `src/` outside the content layer rather than inside it, and `404` is not an approved figure in §10 either way.

Checked rather than assumed.
Parts 4 and 5 read every `.ts` at the top of `src/content/`, so the new module landed inside the checks already there and needed no new one, and `pnpm test` reads 13 modules where it read 12.
The old sentence was searched for across the tree before it was changed and appeared only in the component, so no test, snapshot or manifest pinned it.
Part 11 still passes, which is the sharing cards agreeing they are unaffected: the 404 page has no card.
The page itself is unchanged in every other respect, and the route note above still holds: it carries the header, the footer and a link home.

**Two components still write strings of their own**, and moving them is a separate call.
`Header.tsx` types the nav labels "Home", "Work", "Builds", "About" and "Contact", four of which already exist as `boardTiles` labels, and its theme toggle builds its own `aria-label`, "Switch to light theme" once hydrated and "Toggle theme" before that.
`HexBoard.tsx` types `alt="Ted Simonian"` where `profile.name` holds it, and labels the tile list `aria-label="Sections"`.
Only the nav labels are visible; the alt text and the two `aria-label`s surface to a screen reader and nowhere else, which is how they stayed out of a copy pass that read the page.
`/styleguide` types its panel titles too and is left out of the list on purpose: it is internal, out of the five routes above and `noindex` besides.
They are recorded here so the move above is not read as the rule now being kept everywhere.

## The 2026-08-14 run: contact, booking, and the builds split

Four changes Ted asked for, in one branch.

**`/contact` exists, and `mailto:` does not.**
The address is text with a copy control on the new page and in the footer; `src/` contains no `mailto:` anywhere, and `src/lib/contact.ts` lost the `SAME_TAB_SCHEME` rule that existed only to serve one.
That rule was traced before it was deleted: it had one reader, `opensInNewTab`, and `mailto:` appeared in exactly one href on the site.
The page offers email, a booking button, LinkedIn, GitHub and the resume, and deliberately offers nothing else - no handle for any other channel exists in this repository, and a contact page is the worst place to guess at one.
`profile.links` lost its `email` entry and gained `contact`, so the board tile, the footer rail and the About rail all reach the page rather than a scheme.
That is also the first internal entry the array has held, so every surface rendering a destination now goes through `src/components/DestinationLink.tsx`, which picks `next/link` for a page of this site and an anchor for everything else.
An anchor pointed at `/contact` reloaded the document, which dropped the prefetch and re-fetched Cal's embed script, and the copy control's failure message stayed up for two seconds rather than until the next attempt; both were found in review and both are fixed.
The prerendered markup was read back to confirm the first: `/work`, `/builds`, `/about` and `/contact` come out as same-tab links on the board, in the footer and on both rails, while GitHub, LinkedIn and the resume keep `target="_blank"` and `rel="noreferrer"`.
Contact joined the header nav as well: it is the one page a reader goes looking for from wherever they are, and the board only exists on `/`.

**The booking widget follows the site's theme, in both directions.**
Ted's snippet asks Cal for `theme: "auto"`, which means "follow the OS"; this site has its own toggle, so the widget is handed `next-themes`' resolved value instead, with `auto` kept as the answer for the moment before that resolves.
Verified by opening the booker from both controls in both modes: the panel is dark over the dark site and white over the light one, and the selected date is the site's magenta in both.
The colours are read off the live stylesheet rather than typed: `src/lib/brand-colors.ts` reads `--brand`, `--brand-hover` and `--on-brand` and converts them through a canvas pixel, which resolved to `#ff7bf9` on brand and `#06070a` on text - `magenta-400` and `obsidian-975`, which is what `tailwind.css` §2 assigns.

Two defects were found by looking rather than by reasoning, and both are fixed.
Cal reuses a floating button it can find by id but does **not** refresh that element's `data-cal-config`, so the theme was pinned to whichever mode the page first loaded in; `BookingWidget` writes the attribute back after the instruction.
The write-back waits for the button rather than testing for it, which review caught: `getCalApi()` resolves against the queueing stub Cal's loader installs, so an instruction issued before `embed.js` arrives is queued and no element exists on the next line, and a reader toggling the theme inside that window would have reached the same defect by another road.
And React does not diff attributes while hydrating, so a `data-cal-config` rendered on the server could never be corrected on the client - `BookingButton` opens the booker from an event handler instead of wearing Cal's click attributes, which is the same evasion `Header.tsx` already uses for its own label.
A third defect in the same widget, the floating button reaching keyboard focus with no visible ring, was found by the traversal instead and is recorded under Keyboard.

**The floating button covers the copyright line.**
At the bottom of any page, at 1440px and at 375px, the button's box overlaps `© 2026 Ted Simonian` in the footer's bottom-right corner and hides its last few characters.
Nothing interactive is covered: the overlap was measured against every link, button, heading and paragraph in the footer and in `main`, and the copyright is the only hit.
**It has not been moved**, because bottom-right is Ted's own choice and the position is his to change, not ours.
If he wants it fixed, the cheap answers are extra bottom padding on the footer's last row or moving the copyright off the right edge; both are edits to the footer rather than to the widget.

**The client-work strip moved from `/builds` to `/work`.**
`content/work.ts` carries the argument in full, and the short version is that the strip is not what was removed from `/work` on 8 Aug 2026: that was four pieces of long-form writing in a voice Ted judged not good enough to publish, and this is four product names with one line each in the timeline's own register, every one of them an employer already named in `roles.ts`.
`ProjectCard.tsx` has described tier 2 as "a list of employers, not a gallery" since it was built, which is a description of the career record.
A route of its own was the alternative and was rejected: it would be a four-row page absent from every nav, splitting the employment record across two URLs.

## The 2026-08-14 résumé run

Ted supplied a new résumé and asked for the site to be read against it.

**The PDF was replaced under its own filename**, which `profile.ts` requires so links already in the wild keep working.
`public/ted-simonian-resume.pdf` and `.wayfinder/assets/resume-2026.pdf` are both the file he supplied, by MD5, and `.wayfinder/assets/resume-2026.txt` was re-extracted to match.
The served file was checked rather than assumed: `next start` answers `/ted-simonian-resume.pdf` with `200`, `application/pdf`, 6976 bytes and an MD5 equal to the source, and the file was opened in Chrome, where it renders as two pages under the title the PDF itself carries.

**The extracted text was not taken on trust.**
The supplied `.txt` was checked against an independent decode of the PDF's own content streams, done here: ASCII85, then Flate, then the text-showing operators in page order.
The two agree, so the résumé quoted below is the PDF rather than a convenience file.

**Four things the résumé settles, all fixed.**

The role's dates are confirmed rather than changed: it prints "November 2024 - August 2026 (1 year 10 months)", which is exactly what `roles.ts` already carried and what `durationOf` derives from it.
`/work` renders `Nov 2024 – Aug 2026` and `1 yr 10 mos`, which was read off the running site.

The LinkedIn address is confirmed too: the contact rail prints `www.linkedin.com/in/ted-simonian`, the vanity form the site shipped earlier the same day, where the previous résumé printed the id form.
§21's spelling is now superseded on §21's own artifact.

**"One page, PDF" was false and is gone**, on Ted's instruction and in his own words.
The board tile now reads `my career record, PDF`, cut from his own "My career record in PDF format" to the lowercase-fragment shape that slot takes beside "how I got here" and "what I push in public".
`/contact`'s resume row briefly carried the full sentence and then lost it with every other row, per the change below.
Neither surface says how long the résumé is, and neither should: a count that is right today is wrong at the next revision, and nobody rereads a tile hint to check.
Nothing else in `src/` states the résumé's length, page count or file size; the sweep covered every shipped string.

**"Two years" at LottieFiles is gone as well.**
The hero sub-paragraph and the About page's career paragraph both said Ted spent two years there.
The résumé closes the role at 1 yr 10 mos, so the round number was never going to become true, and `period.ts` floors durations for exactly that reason.
The duration was deleted rather than corrected to an exact one: issue #8 ruled that every number on the landing page lives in the impact strip, and a figure spelled as a word is still a figure, so replacing it would have put a number back in the one sentence that ruling took it out of.
`/work` prints the dates and the derived duration for any reader who wants the length.

**`/contact` lost its per-row descriptions**, on Ted's instruction while this branch was open: _"lets remove all descriptions in the contact page, they are useless"_.
The booking, LinkedIn, GitHub and resume rows are now a name apiece.
The field went with the copy rather than being blanked: `blurb` is off both halves of `ContactChannel`, `ChannelRow` no longer takes it and renders no `<p>`, so a row cannot ship with an empty line under it.
`booking.blurb` was traced before it was deleted at the source - `contact.ts` was its only reader, and `BookingWidget.tsx` takes `action` and nothing else.
The lead and the address's line stay, both Ted's: the lead unchanged, and the address's line replaced with his own `The fastest way to get a response`.
Nothing here is a `Claim` and nothing here ever was, so `claims.ts` is untouched; `contact.ts`'s own doc block has always argued that this page is a signpost rather than an assertion about Ted.

The rhythm of the list was checked rather than assumed, since four rows losing a line each was the risk Ted named.
At 1440px and at 320px, in both themes, the list reads as a tidy index: `py-6` is padding on the row rather than a height, so it closed up by exactly the line that went and the rules stay evenly spaced.
No spacing was adjusted, and nothing reads cramped or airy.
One thing worth Ted's eye rather than a fix: the section is now four bare names, which is closer to the "directory" reading `contact.ts` was written to avoid, and what holds it back is the lead paragraph above it.

**Everything the résumé does not settle was left alone** and is listed under "Open for Ted" below.
The rule applied throughout: silence is not a correction.
A two-page résumé drops material for space, and four roles and a career break are missing from this one, so deleting them from the site would have destroyed real history on a guess.

**Read by eye**, on the production build at 1440px and at 320px, in both themes.
The landing hero, the board's Resume tile, `/contact`'s Elsewhere rows, `/about`'s career paragraph and `/work`'s timeline all render the new strings without wrapping badly or overflowing.
At 320px the board hides its hints entirely and shows labels only, so the tile hint's length does not bind there.
The booking widget still follows the theme and still sits bottom-right over the copyright line, unchanged by this branch.

## Open for Ted

Nothing here is a defect, and none of it was changed unilaterally.

**The floating booking button overlaps the footer's copyright line.** See the run above. The position is Ted's choice and was left alone.

**A number of exports are exported but never imported**, in `roles.ts`, `projects.ts`, `claims.ts`, `fonts.ts` and elsewhere.
Each was traced and the finding holds, but several look like deliberate API surface rather than accidents: `src/content/index.ts` describes itself as the barrel a page imports from, so `timeline` and `projects` being exported and not yet consumed may be the design.
Narrowing that surface is a decision about the content layer's interface, not a cleanup.
The removal on 8 Aug 2026 introduced none of these; `fallow audit` reports no introduced findings.

**The `motion` package is a production dependency that nothing imports.**
`src/lib/motion.ts` exists to feed it and `motionFor` is never called, so the library and the seconds-and-beziers mirror are both currently unused.
Removing the dependency would remove that module's reason to exist, which the AGENTS.md motion contract treats as deliberate, so it is a design call.
`remark-gfm`, `@mdx-js/loader` and `@mdx-js/react` were flagged alongside it as false positives and are no longer flagged at all: they were removed on 8 Aug 2026 with the MDX bodies they served.

**`puppeteer-core` and `tailwindcss` are flagged as `devDependencies` used in production**, and both are build-time and script-only: `puppeteer-core` runs the browser in `scripts/capture-og.mjs`, and `tailwindcss` is what `src/styles/tailwind.css` imports for `@tailwindcss/postcss` to compile.
Neither ships a byte the browser loads at runtime, so neither may move into `dependencies`, whatever the finding's own advice says.

**The résumé states a current location** that the site deliberately does not, and states two of them: the header says "Goyang, Gyeonggi, South Korea" and the summary six lines below says "I am based in Seoul".
Both survive into the 2026-08-14 replacement, so the PDF disagrees with itself as well as with the site.
Nothing was picked and nothing was changed: the site names no current place, per §21 and issue #35, and which of the two the résumé should say is Ted's call on his own document.

**The résumé's name is "Ted Simonian Kordolia" and the site's is "Ted Simonian".**
That is §21's standing correction and it is untouched: `profile.ts` is the one place either spelling is written down, and the difference is Ted's own presentation choice on his own name rather than a discrepancy to reconcile.

**The résumé no longer carries the patent.**
The version before it had a `Patents` rail reading "MEDICAL DEVICE FOR HEART STIMULATIONS"; the 2026-08-14 one has no such section.
`roles.ts` still carries `patent` as an unrendered claim, and it was **not** deleted: the export's justification said "it is real, it is on the résumé", and only the second half of that has stopped being true.
A two-page document that also drops four roles and a career break is trimming for space, and deleting a true credential on that reading would be the site disowning something Ted has not disowned.
The comment is corrected and says what to do if he confirms otherwise.

**The résumé carries three roles; the site carries eight and a career break.**
Missing from the résumé: the 2021-2022 self-employed consultancy, the 2019 freelance stint, RingPlusMedia / Level Ads, Agreement Express, the 2013-2014 freelance work, and the relocation break.
All six stay on `/work`, decoded from `linkedin-experience.md` as before.
A résumé cut to two pages is not a disavowal, and §11 keeps the break on the site deliberately because omitting it reads worse.

**The résumé's LottieFiles title is "Senior Full Stack Engineer"; the site's is "Senior Full Stack Engineer - Plugins Team".**
The site's is the vault's, pinned field by field by `check-content.mjs` part 3.
The résumé drops the team qualifier rather than contradicting it, which is the same trimming as everything above, so nothing was changed.
If LinkedIn's own title has changed, the vault entry is what needs updating and the site follows from it.

**The résumé adds specifics the site does not carry**, and none of them were adopted.
Among them: a team of 4 reporting to the VP of Engineering, a Turborepo monorepo of 16 plugin apps, a 30% ticket-resolution velocity figure, a team of 3 maintaining the ecosystem, roughly 65 hours a week saved at CargoSprout, and operating costs cut from ~600 to ~140 CAD a month.
Every one is a new checkable specific, `APPROVED_METRICS` is closed at §10's eight, and the ceiling in `AGENTS.md` says copy may develop what the record already asserts and may never introduce a new number.
Adding any of these is a §10 decision and a ninth metric row, not an edit.
None of them contradicts anything the site says.

**`classedup.com` had repositioned to music theory practice** since the blurb on `/builds` was written, and that is now settled rather than open.
Ted's call on 2026-08-04 was to rewrite the blurb and keep the link; dropping the link was the alternative and was not taken.
The rewrite is recorded under "Since this run" above.
