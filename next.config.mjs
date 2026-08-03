import nextMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
}

const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    // Turbopack serialises this config, so plugins are named, not imported.
    remarkPlugins: [['remark-gfm']],
    rehypePlugins: [],
  },
})

export default withMDX(nextConfig)
