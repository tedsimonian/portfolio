/** @type {import('prettier').Options} */
module.exports = {
  singleQuote: true,
  semi: false,
  plugins: ['prettier-plugin-tailwindcss'],
  // Tailwind 4 has no JS config; the class sorter reads the CSS entry point.
  tailwindStylesheet: './src/styles/tailwind.css',
}
