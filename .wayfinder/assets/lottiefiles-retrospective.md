# LottieFiles Retrospective
 
**Ted Simonian Kordolia**
Senior Full Stack Developer, de facto Technical Lead of the Plugins Team
November 2024 to 10 August 2026 (21 months)
Remote, working from South Korea and Canada
 
> This document is for you, not for employers. It is the full inventory of what you built,
> with the dates, numbers, and decisions behind it, so nothing is lost now that repo access
> is gone. Use it for interview prep, for filling in application forms, and as the source
> the resume, CV, and LinkedIn were selected from.
 
---
 
## 1. At a glance
 
| Measure | Value |
|---|---|
| Tenure | Nov 2024 to Aug 2026, 21 months |
| Non-merge commits authored | 3,175 across 17 repositories |
| Merge commits authored | ~1,940 of ~2,517 ecosystem merges (77%) |
| Production releases shipped | 200+ (103 tags in Figma, 67 in After Effects, 27 in Canva) |
| Architecture Decision Records authored | 36 (Figma plugin alone) |
| Platforms owned | 10+ |
| Engineers led | 3 to 5 |
| Reported to | VP of Engineering, later an Engineering Manager |
 
### Outcomes
 
| Outcome | Result |
|---|---|
| Figma plugin installs | 800K to 1M during tenure (+25%) |
| Figma plugin likes | 10K to 15K during tenure (+50%) |
| After Effects render error rate | 4% to 0.3% (92.5% reduction) |
| Support ticket volume | Materially reduced through self-serve validation |
| Figma Motion support | Working converter 48 hours after Figma's announcement, production in 6 days |
 
### Repositories
 
| Repository | Commits | Range |
|---|---|---|
| plugin-figma | 1,047 | Nov 2024 to Jul 2026 |
| lottiefiles-plugins (Turborepo monorepo, 16 apps) | 854 | Nov 2024 to Jan 2026 |
| plugin-aftereffects | 557 | Dec 2024 to Jul 2026 |
| plugin-vectorizer | 203 | Nov 2024 to Jun 2026 |
| toolkit-js (core Lottie SDK) | 115 | Feb 2025 to Jul 2026 |
| plugin-framer | 109 | Dec 2024 to Jul 2026 |
| plugin-canva | 107 | Dec 2024 to Jul 2026 |
| plugin-webflow | 67 | Jan 2025 to Jul 2026 |
| creator-plugins | 57 | Dec 2025 to Apr 2026 |
| plugin-premierepro | 23 | Mar 2025 to Jun 2026 |
| plugin-gworkspace, wordpress, tracker, chatgpt, vscode, m365, figma-dev | 36 combined | Dec 2024 to Jul 2026 |
 
Note: zero commits in `creator` (15,457 commits) or `workflow` (23,530 commits), the two
largest LottieFiles products. Scope was cleanly the plugin and extension ecosystem plus the
toolkit SDK. That is a defensible ownership boundary, not a limitation.
 
---
 
## 2. Chronology
 
### Phase 1: Nov 2024 to Mar 2025, onboarding and ecosystem breadth
 
Joined and immediately went wide rather than deep. Work spread across the Figma plugin,
the Vectorizer, and the `lottiefiles-plugins` Turborepo monorepo consolidating 16 plugin
apps under shared tooling, plus early contributions to Canva, Framer, Webflow, Premiere
Pro, Google Workspace, M365, and WordPress.
 
Themes: shared workspace and folder navigation, feature flagging via GrowthBook, analytics
and event tracking, suspended-workspace handling, pricing and checkout flows, publish to
community, local storage fallbacks.
 
By the end of this phase you were the top committer in six of ten plugin repositories and
had become the integration point for the team's merges.
 
### Phase 2: Apr to Aug 2025, After Effects DAM and monetization
 
The largest sustained product build of the tenure. Turned the After Effects plugin from an
animation exporter into a Digital Asset Management client.
 
Built: nested folder navigation with lazy loading and breadcrumbs, workspace filters with
preserved pagination state, multi-format previews for AI, PSD, and AEP source files,
generic DAM upload hooks, workspace storage usage via Apollo, storage limit business logic,
storage upgrade modals with plan tiers and price bundles, quota limit banners with animated
progress, monthly upload limit modals, public animation quotas, sharing and publish-to-
community flows, and Typeform feedback integration.
 
This is the commercial half of the story. Storage upgrade, quota limits, and upsell modals
are revenue surfaces, built against GraphQL subscription and plan-tier queries, gated by
GrowthBook flags, and instrumented for conversion tracking.
 
### Phase 3: Sep to Dec 2025, the Figma export validation system
 
Designed and built the export validation and feature-checker system that made Lottie export
failures self-diagnosing instead of support tickets.
 
Built: an advanced feature-checker foundation (PLU-3535 through PLU-3542), individual
validators for transform groups and repeaters, beta API validators for TEXT_PATH, TEXTURE,
and GLASS effects, layer-order consistency checks, GIF/pattern/transition checks, and
player compatibility checks.
 
The hard part was identity. Figma nodes get renamed and moved between exports, so the system
needed rename detection using ID-based matching plus a heuristic fallback combining position
and name similarity.
 
The delivery half mattered as much as the detection: a ValidationProgressModal for live
feedback, an error banner plus accordion modal redesign, clickable suggestions that jump to
the offending layer, per-issue actions, and a centralized validation context. Users could
diagnose and fix their own export problems.
 
Outcome: support tickets materially reduced, and a self-serve resolution path replaced a
human one.
 
Also in this window: comprehensive analytics tracking across validation (PLU-3544) and error
and warning UI states (PLU-3543).
 
### Phase 4: Jan to Feb 2026, the After Effects 4.0 render crisis
 
157 commits in two months, the densest reliability work of the tenure.
 
After Effects plugin 4.0 shipped and render errors spiked. Average error rate sat at 4%.
You owned bringing it down and got it to 0.3%, a 92.5% reduction.
 
This is the single most quotable outcome you own. It is an engineering-quality metric about
your own work, it is unambiguous, and every hiring manager understands what it means to take
a production failure rate down by an order of magnitude.
 
Interview framing: this was not a single bug. It was a class of failures across an export
pipeline spanning an Adobe host application, a WASM rendering runtime, and a Lottie
serialization format, each with its own failure modes. The work was triage, instrumentation,
root-cause isolation, and systematic elimination, under live production pressure after a
major version launch.
 
### Phase 5: Mar to Apr 2026, Motion Tokens consumption
 
Shipped the consumption side of Motion Tokens (dotLottie slots) in the Figma plugin,
PLU-4054 onward. Users could apply themed token values to animations at insert time.
 
Built: the consumption UI, per-player session caching for theme data, color palette and
theme handling, Variable-mode resolution against Figma's variable system, and the
Save-to-Workspace injection path.
 
Also in this window: state machine interactions, multi-animation dotLottie support, MOV
export, and version control modal work with destination project and folder selection.
 
### Phase 6: May to Jul 2026, the compression phase
 
630 commits in three months across the Figma plugin. Three major systems shipped in parallel.
 
**Motion Tokens authoring.** Roughly 50 feature commits across PLU-4078 through PLU-4344.
A complete creation flow: a flag-gated Layers-door takeover authoring UI, a Recommended
door driven by Variable-keyed suggestions with Kind A and Kind B classification, lifecycle
clustering for multi-Variable animated properties, per-keyframe mode pickers, keyframe list
rendering, identical-value collapse, token rename and slot identity with existing-token
reuse, dirty-edit confirmation guards, a preview overlay with layer grounding, and a unified
save flow with theme override and match-by-id update paths.
 
Text tokens were their own subsystem (ADR-0016): a self-contained text model, font-mode-aware
token surfaces, bundled font handling, colour swatches for bundled text, and a pre-save
warning path for non-applying tokens.
 
**Font support.** Bundled font export, per-family upload, variable-font weight via
harfbuzz-subset WASM instancing, synthetic italic handling, AUTO line-height derived from
hhea metrics, gradient text via alpha matte, and point-text anchor correction.
 
**Figma Motion export.** Covered in full below.
 
Also shipped: validation issue integration into the Motion Tokens flow (PLU-4209 through
PLU-4212), Motion Tokens surfaced in State Machine mode (PLU-4308), and the Fallow code
health CI gate.
 
---
 
## 3. Major systems
 
### 3.1 Figma Motion to Lottie export
 
**The crown achievement. Sole author. No other contributor.**
 
Figma announced Figma Motion on **24 June 2026**.
 
| Date | Milestone |
|---|---|
| 25 Jun 2026 | First commit: `get-motion-frame` plugin handler and `hasFigmaMotion` selection flag (PLU-4317) |
| 26 Jun 2026 | Motion keyframes converting to Lottie, 48 hours after the announcement |
| 30 Jun 2026 | v118.0.0 shipped to production, 6 days after the announcement |
| Jul 2026 | v119, v120, v121, v122, v123, v124. Seven production releases in five weeks |
 
**Scale:** 89 modules, roughly 23,655 lines of TypeScript. Approximately 40% of those files
are tests, including a dedicated `fidelity/` vision-diff harness and a maintained
`LIMITATIONS.md` documenting known coverage gaps honestly.
 
**What it does:** reads Figma's native Motion authoring data (keyframes, easing, transform
tracks) and converts it into valid Lottie animations that render correctly in ThorVG and
across Lottie players.
 
**Why it was hard:** Figma Motion and Lottie disagree about almost everything that matters.
Anchor and pivot semantics differ. Auto-layout has no Lottie equivalent and had to be
resolved through Figma's own layout engine. Boolean operations, ellipse arcs and rings,
trim paths, masks and track mattes, blend isolation, open-stroke caps, radial gradient
ellipses, outside strokes, and image precomps each needed their own conversion strategy and
their own fidelity tests. Spatial bezier motion paths had to be baked by arc length rather
than raw parameter, because ThorVG interpolates along arc length and raw parameterization
drifts by roughly 10 pixels.
 
**The part worth talking about in interviews:** you built a **vision-in-the-loop fidelity
oracle** (ADR-0029). Rather than trusting green unit tests, the harness captures Figma's
real rendered pixels through the Figma MCP server, renders the converted Lottie through
ThorVG, and produces side-by-side pixel diffs that get visually inspected before any fix is
declared done. The rule encoded in the project was explicit: an inconclusive verdict is not
a pass, and a green test run without an eyeballed Figma reference verifies nothing.
 
That is a genuinely unusual engineering instinct. Most engineers moving at that speed leave
no tests. You moved that fast and left a verification harness that distrusts its own tests.
 
**Business rationale:** a competitive land grab to be the first Lottie tooling to support
Figma Motion, and a retention play for the existing Figma plugin base.
 
**Architecture:** documented across ADRs 0023 to 0029, covering the hand-built toolkit
converter decision, effect fidelity bridge versus flag, source-of-truth instance scale,
auto-layout clone-and-read, transform anchor read gaps, animated boolean coverage gaps, and
the render fidelity harness itself.
 
**Related work not for external documents:** substantial R&D on the reverse direction
(Lottie into editable Figma Motion nodes) including an intermediate representation, a
converter port seam, a tracer, parenting composition, layer timing windows, trim path
semantics, and native mask clipping. This never shipped. Per your instruction it is excluded
from the resume, CV, and LinkedIn. Keep it in mind privately: it is where the deepest
architecture work lives, and you can discuss the general problem shape in an interview
without characterizing it as a LottieFiles product.
 
### 3.2 Motion Tokens
 
Both halves, consumption (Mar to Apr 2026) and authoring (May to Jul 2026). Sole engineering
author, working with the team designer.
 
Motion Tokens let a Figma user bind animation properties to Figma Variables, so a single
Lottie animation can be re-themed at insert time without re-export. The authoring side had
to inspect a Figma frame, detect which animated properties were driven by Variables, cluster
them by lifecycle, propose sensible tokens, and let the user edit and name them before
injecting them into a dotLottie.
 
Architecture captured in ADRs 0005 and 0009 through 0022: injection at export destination,
no synthetic themes, a two-surface model, reuse by rule type, preview overlay only,
suggestion clustering, mode picks on selection, a self-contained text model, identical-value
collapse, an engine rewrite with UI recovery, warning reuse through the existing validation
pipeline, and re-enabled text colour tokens.
 
### 3.3 Export validation and feature checking
 
See Phase 3. The system that cut support tickets by making export failures self-diagnosing.
 
### 3.4 After Effects DAM and monetization
 
See Phase 2. Storage quotas, upgrade funnels, plan tiers, and asset management, built on
Apollo GraphQL with GrowthBook gating and conversion instrumentation.
 
### 3.5 Multi-animation dotLottie, ecosystem-wide
 
Shipped multi-animation dotLottie support across the Figma, Canva, Framer, Webflow, and
VS Code plugins. Browsing, preview, insertion, theme application, state machine selection,
animation counts, error boundaries, and loading skeletons. A single capability landed
consistently across five independent platform SDKs.
 
### 3.6 Toolkit SDK contributions
 
115 commits to `toolkit-js`, the core Lottie SDK. AEP to Lottie layer style conversion
(Stroke, Color Overlay, Drop Shadow to Lottie `sy`), blend mode parsing from AEP into the
Layer model and scene, and numeric precision handling.
 
### 3.7 Agentic development infrastructure
 
Built the AI-assisted engineering system the Plugins team worked inside.
 
- `CLAUDE.md` architecture and instruction files per repository, encoding project structure,
  commands, conventions, and agent workflow directives
- A custom skills library covering code review, planning, root cause analysis, changesets,
  conventional commits, PR authoring, and the export-to-Lottie flow
- "Ralph": AFK and loop scripts wrapping autonomous issue-driven development runs
- MCP integration for Figma design and motion context
- `docs/agents/` workflow specifications covering issue tracking, triage labels, and domain
  documentation
- The vision fidelity oracle, an AI-in-the-loop verification step wired into the definition
  of done
**Adoption:** teammates used these workflows to accelerate their own development, including
the team designer. You ran Google Meet sessions, answered Slack huddles, debugged colleagues'
AI workflows directly, and advised leadership on models, libraries, and tooling choices.
 
### 3.8 Code health and engineering process
 
- Fallow code health gates: dead code and duplication CI-gated, complexity advisory
- CI/CD pipelines and release automation via changesets
- Testing pipelines and render-fidelity harnesses
- PR templates and conventional commit enforcement
- Notion release runbooks
- Linear swimlanes and labels for development progress tracking
- The ADR practice itself, 36 records in the Figma plugin
---
 
## 4. Leadership
 
**Formal position:** Senior Full Stack Developer. No lead title, no lead compensation.
 
**Actual role:** technical lead of the Plugins team. There was no lead, so you became one.
 
Reported directly to the VP of Engineering, and to an Engineering Manager near the end. Team
members (Maddie, Javier, Leo, Hyo, Tito) reported to the VP or the EM formally, but came to
you for tasks, priorities, and direction. Team size 3 to 5, larger at the start, scaled down
toward the end.
 
**Owned:**
 
- Sprint planning, roadmaps, milestone planning, prioritization
- Architecture decisions across 10+ platforms
- Code review: every pull request
- Release ownership: every release, 200+ of them
- Leadership communication and expectation management, direct to VP level
- Onboarding multiple engineers onto the plugin team
- 1:1s during the period when you managed the team
- Development workflow design
**Evidence of the integration role:** 1,940 of 2,517 ecosystem merge commits, 77%. In the
Canva plugin, 86 of 88. In the Vectorizer, 201 of 223. In the Figma plugin, 427 of 524.
Everything the team shipped went through you.
 
**Cross-functional operating model:** discovery, design, design iteration, ticket writing,
implementation, engineering QA, designer QA, leadership communication, release.
 
---
 
## 5. Team
 
Engineers active in plugin repositories during the tenure: Wijayanto A.P (Tito), Yolohyo
(Hyo), Leonid Kuznetsov (Leo), Javier Ocañas, Naaish Adam, Maddie Nobel, Nattu, Ahmed Ali.
 
Core Plugins team: Maddie, Javier, Leo, Hyo, Tito.
 
---
 
## 6. Technical inventory
 
**Languages and core:** TypeScript (strict), JavaScript, GraphQL, HTML, CSS
 
**Frontend:** React, Zustand, React Router, Radix UI, Tailwind CSS, Vite, vanilla-extract,
Floating UI, react-colorful
 
**Data:** Apollo Client, URQL, GraphQL Code Generator, graphql-ws subscriptions
 
**Platform SDKs:** Figma Plugin API, Adobe CEP and UXP, Canva Apps SDK, Framer Plugin API,
VS Code Extension API, Webflow Designer API, Google Workspace add-ons, Microsoft 365 add-ins
 
**Graphics and media:** Lottie and dotLottie, ThorVG, FFmpeg WASM, Web Workers, SVG to
Lottie conversion, AEP parsing, harfbuzz-subset font instancing, canvas rendering
 
**Infrastructure:** Turborepo, pnpm, changesets, GitHub Actions, ESLint flat config,
Prettier, Vitest, Jest
 
**Observability and growth:** Bugsnag, GrowthBook feature flags and experiments, custom
analytics and event tracking
 
**AI and agentic:** Claude Code, Model Context Protocol, agent skills and subagents,
CLAUDE.md instruction design, autonomous development loops, vision-in-the-loop verification
 
**Process:** Linear, Notion, ADRs, conventional commits, trunk-adjacent branching with
develop and main
 
---
 
## 7. Interview material
 
### "Tell me about a hard technical problem"
 
Figma Motion to Lottie conversion. Two animation systems with incompatible models for
anchors, layout, masking, and interpolation. Lead with the arc-length spatial path insight:
ThorVG interpolates bezier motion paths by arc length, so baking tangent handles by raw
parameter drifts roughly 10 pixels. Finding that required pixel-diffing against Figma's own
render, not reasoning about the spec.
 
### "Tell me about shipping under pressure"
 
Figma announced Figma Motion on 24 June. Working converter in 48 hours, production release
in 6 days, seven releases in five weeks. Sole author. The point to make is that speed and
rigor were not traded against each other: 40% of the module is tests, plus a vision-diff
fidelity harness and an honest LIMITATIONS.md.
 
### "Tell me about a production incident"
 
After Effects 4.0 render errors at 4%, driven to 0.3%. Talk about triage under live
production pressure across a three-runtime pipeline (Adobe host, WASM renderer, Lottie
serialization), and the shift from firefighting individual reports to instrumenting and
eliminating failure classes.
 
### "Tell me about leadership"
 
De facto lead with no title. Owned roadmap, prioritization, every code review, every release,
and the VP relationship, while remaining the highest-output individual contributor. 77% of
ecosystem merges. Onboarded engineers, ran 1:1s. The honest and interesting version includes
that the title never followed the responsibility.
 
### "Tell me about a technical decision you made"
 
Any of the 36 ADRs. Strong candidates: ADR-0029 (vision-in-the-loop fidelity harness, and
why green tests were insufficient), ADR-0023 (building a converter by hand instead of
extending the existing toolkit), ADR-0018 (rewriting an engine while recovering the UI),
ADR-0003 (single-file HTML distribution for CSP-compliant offline plugin use).
 
### "Tell me about improving how a team works"
 
The agentic development infrastructure. Not "I used AI," but: encoded architecture and
conventions into machine-readable instructions, built a skills library for repeated
workflows, wired code-health gates into CI, made verification part of the definition of
done, and taught the practice to teammates and leadership. The measure is that a designer
adopted it.
 
### "What would you do differently"
 
Worth thinking about honestly before an interview. Candidate answers: pushing earlier for
the lead title to match the responsibility; the tension between shipping Figma Motion in six
days and the coverage gaps that shipped with it; whether the breadth across 10+ platforms
came at the cost of depth in any one.
 
---
 
## 8. Notes for the job search
 
- `equity-agent` is private. Making it public is the highest-value single action available,
  since it is the only browsable artifact that supports the AI-native positioning.
- `tedsimonian.dev` is stale. Refresh it or omit it, but do not link it as-is.
- Excluded from all external documents by your instruction: the unreleased Lottie to Figma
  Motion insert direction.
- Internal metrics in use, approved by you: 4% to 0.3% render error rate, support ticket
  reduction. Public metrics: 1M installs, 15K likes.