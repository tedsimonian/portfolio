/**
 * Next's config, and there is deliberately almost nothing in it.
 *
 * It wrapped the config in `@next/mdx` until 8 Aug 2026, with `mdx` in
 * `pageExtensions` and `remark-gfm` named as a string because Turbopack
 * serialises this file. The four case-study bodies were the only MDX in the
 * repository, Ted removed them, and the whole toolchain went with them: the
 * wrapper, the loader, `mdx-components.tsx` and the four packages. Adding a
 * `.mdx` file back means bringing all of that back too.
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {}

export default nextConfig
