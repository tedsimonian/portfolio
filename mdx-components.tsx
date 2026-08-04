import { type MDXComponents } from 'mdx/types'

/**
 * The components every MDX file in the app is compiled against.
 *
 * Deliberately empty of overrides. The only MDX on the site is the four
 * case-study bodies, and everything they need is already handled a layer down:
 * markdown elements are styled by the `.prose` block in `tailwind.css`, which
 * reads the palette tokens and so resolves per mode with no `dark:` anywhere,
 * and the two components a body may actually use are passed per render by the
 * case-study template. Those two are bound to the study being rendered — one of
 * them enforces that study's own metric ceiling — so they cannot be global,
 * which is most of why this file has nothing to add.
 *
 * Spreading `components` is what lets the per-render pair through: Next calls
 * this hook with the `components` prop the template passed, and whatever comes
 * back is what the body is compiled against.
 */
export function useMDXComponents(components: MDXComponents) {
  return {
    ...components,
  }
}
