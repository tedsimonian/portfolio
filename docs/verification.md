# Site verification

The record for [Verify the whole site](https://github.com/tedsimonian/portfolio/issues/18), the last ticket on the rebuild map.

Run on 2026-08-04 against `6d8af72` and against the live site at <https://tedsimonian.dev>, which was byte-for-byte the same build.
Local checks ran on the production build served by `next start`, not the dev server, so what was inspected is what deploys.

Re-run this file's checks after any change that touches copy, routing, dependencies or the motion tokens.

## Gates

| Gate                | Result                                           |
| ------------------- | ------------------------------------------------ |
| `pnpm audit`        | **0 vulnerabilities** across 595 dependencies    |
| `pnpm build`        | clean, 25 static pages                           |
| `pnpm typecheck`    | clean                                            |
| `pnpm lint`         | clean                                            |
| `pnpm format:check` | clean                                            |
| `pnpm test`         | 13 modules and 4 bodies checked, 3 icons matched |
| `fallow audit`      | no issues                                        |

The rebuild opened at 22 vulnerabilities, one critical and ten high, and ends at zero.
`puppeteer-core@25.5.0`, added hours earlier for the sharing-card capture, introduced none.

**No Pixi anywhere.**
No game engine appears in `package.json`, in `pnpm-lock.yaml`, in `node_modules` or as a script tag on any live route.
The string `PixiJS` survives only as prose, in Wildermarch's stack list and one sentence of its case study.

## Every route, three ways

Eight routes, each in light parchment, dark ink, and at 320px.
No route overflows horizontally at any width: `documentElement.scrollWidth` equals the viewport on all 24 combinations.

| Route                                      | Light | Dark | 320px | Page height, desktop / 320px |
| ------------------------------------------ | ----- | ---- | ----- | ---------------------------- |
| `/`                                        | ok    | ok   | ok    | 2767 / 4402                  |
| `/work`                                    | ok    | ok   | ok    | 3885 / 6117                  |
| `/builds`                                  | ok    | ok   | ok    | 3097 / 4619                  |
| `/about`                                   | ok    | ok   | ok    | 1764 / 3494                  |
| `/work/owning-the-plugin-ecosystem`        | ok    | ok   | ok    | 5114 / 9063                  |
| `/work/after-effects-render-crisis`        | ok    | ok   | ok    | 4046 / 6665                  |
| `/work/agentic-development-infrastructure` | ok    | ok   | ok    | 4398 / 7403                  |
| `/work/wildermarch`                        | ok    | ok   | ok    | 4071 / 6779                  |

`/styleguide` and `/og/[card]` are internal and out of the eight on purpose.
Both carry `noindex, nofollow` and neither is in the sitemap, which the live site confirms.

No console errors on any route.
No broken images, no image without an `alt`, no link without an accessible name, one `h1` per page, `lang="en"` throughout.

### Long-form legibility

The light parchment mode is the tighter of the two, and it clears WCAG AA everywhere.
Measured on the longest page, `/work/owning-the-plugin-ecosystem`, across every distinct colour, size and weight combination on it:

|                                               | Light   | Dark    |
| --------------------------------------------- | ------- | ------- |
| Body paragraph, 17px                          | 6.27:1  | 7.35:1  |
| Section heading, 26px                         | 14.52:1 | 17.56:1 |
| Eyebrow, 13px, the tightest thing on the page | 4.5:1   | 5.08:1  |

The 13px eyebrow sits exactly on the 4.5:1 threshold in light mode.
Nothing on the page is below it.

## The 60-second test

The landing page paints in about a quarter of a second: TTFB 138ms, DOMContentLoaded 192ms, first contentful paint 264ms.

The first concrete figure a reader reaches is `10+`, in the impact strip.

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

## Keyboard

All eight routes traversed with real Tab presses.
**Every stop on every route shows a 2px focus outline.** Nothing is skipped and nothing unreachable is reachable.

The landing page is 21 stops: header, then the board, then the two section links, the four featured cards, and the footer.
The board is traversed clockwise from the top, matching how it is drawn: Work, Builds, GitHub, About, Resume, Contact.
A focused tile carries four redundant indicators: the outline, a 2px offset, a 6px lift, and the hexagon stroke turning brand magenta.

| Route           | Stops |
| --------------- | ----- |
| `/`             | 21    |
| `/work`         | 13    |
| `/builds`       | 17    |
| `/about`        | 14    |
| each case study | 10    |

On `/about` the tab order reaches the inline Wildermarch link before the Elsewhere rail, because the prose column precedes the sidebar in the DOM.
That is the correct reading order for the page and is left alone.

## External links

Every destination was opened in a real browser, not status-checked.

| Destination                                      | Result                                                                                                |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `github.com/tedsimonian`                         | real profile                                                                                          |
| `github.com/tedsimonian/equity-agent`            | real, and marked **Public**                                                                           |
| `wildermarch.vercel.app`                         | the live demo, a working game lobby                                                                   |
| `racingedge.com`                                 | real marketplace                                                                                      |
| `www.classedup.com`                              | real, and a music theory practice app since the rescued blurb was captured                            |
| Adobe Exchange, LottieFiles publisher            | real publisher page listing the After Effects and Premiere Pro extensions                             |
| Figma Community, LottieFiles plugin              | real plugin page, and it independently shows 1m users                                                 |
| `linkedin.com/in/ted-simonian-kordolia-51426465` | sign-in wall that preserves the profile path in its redirect, which is the expected logged-out result |

**No link to a private repository.**
Wildermarch links its demo and nothing else.
Necromaster and Fractured Isles appear nowhere on the site.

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
| Old LinkedIn URL                | absent; only the new URL appears                                                                                |
| Old CargoSprout end date        | absent; the site says Nov 2023                                                                                  |
| A current place name            | none; the site never says where Ted is now                                                                      |
| Ted's phone number              | **nowhere**, including inside the PDF                                                                           |

The résumé check went through the PDF's content stream rather than its metadata: the file is a single ASCII85 and Flate encoded stream, which was decoded and read.
It carries an email address and a LinkedIn URL and no telephone number of any kind.
The shipped `public/ted-simonian-resume.pdf`, the vaulted `resume-2026.pdf` and the file the live site serves are all the same bytes, so this holds in production.

## What changed

Two things, both bookkeeping rather than site behaviour.

The four structural fallow rules went back to blocking, which `.fallowrc.jsonc` and the README both said would happen at this ticket.
The commit gate stays green: it enforces what a change introduces and excludes what it inherits, which was verified by touching a file with inherited findings and watching `fallow audit` still pass.

The README's script table had drifted from `package.json` and is corrected.

### Since this run

**The spelled-out plugin count is gone, and the hole it came through is closed.**
`owning-the-plugin-ecosystem.mdx` wrote "ten" in five sentences where §10 approves `10+`, which is a floor rather than a count, so each one asserted something narrower than the record supports.
Four now carry the quantity without a figure and the fifth references the metric table, and `check-content.mjs` part 7 fails any case-study body that spells an approved figure as a word outside a `<Metric />`.
The assertion was watched to fail on a reintroduced "ten" and to pass once it was reverted.
Every gate above was re-run repo-wide and the route was read back in a browser at reading width.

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

## Open for Ted

Nothing here is a defect, and none of it was changed unilaterally.

**Twenty-one exports are exported but never imported**, in `roles.ts`, `projects.ts`, `claims.ts`, `period.ts`, `fonts.ts`, `Container.tsx` and `motion.ts`.
Each was traced and the finding holds, but several look like deliberate API surface rather than accidents: `src/content/index.ts` describes itself as the barrel a page imports from, so `timeline` and `projects` being exported and not yet consumed may be the design.
Narrowing that surface is a decision about the content layer's interface, not a cleanup.

**The `motion` package is a production dependency that nothing imports.**
`src/lib/motion.ts` exists to feed it and `motionFor` is never called, so the library and the seconds-and-beziers mirror are both currently unused.
Removing the dependency would remove that module's reason to exist, which the CLAUDE.md motion contract treats as deliberate, so it is a design call.
`remark-gfm`, `@mdx-js/loader` and `@mdx-js/react` are flagged alongside it and are false positives: the first is named as a string in `next.config.mjs` because Turbopack serialises that config, and the other two are peers of `@next/mdx`.

**"Ten thousand bot games" in `wildermarch.mdx`** is a checkable specific about Ted's own project that only he can confirm.
Ted was asked on 2026-08-04 and kept the line, on the grounds that it reads as rhetoric rather than as a measurement.
It is settled, and part 7's spelled-figure check leaves it alone: ten thousand is not the number `10+` spells.

**The résumé states a current location** that the site deliberately does not: "Goyang, Gyeonggi, South Korea" and "I am based in Seoul".
The résumé is settled and out of scope, but the linked PDF says what the pages are careful not to.

**`classedup.com` had repositioned to music theory practice** since the blurb on `/builds` was written, and that is now settled rather than open.
Ted's call on 2026-08-04 was to rewrite the blurb and keep the link; dropping the link was the alternative and was not taken.
The rewrite is recorded under "Since this run" above.
