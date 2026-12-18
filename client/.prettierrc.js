export default {
  singleQuote: false,
  trailingComma: "none",
  arrowParens: "avoid",
  proseWrap: "preserve",
  quoteProps: "as-needed",
  bracketSameLine: false,
  bracketSpacing: true,
  tabWidth: 2,
  plugins: ["@trivago/prettier-plugin-sort-imports"],
  importOrder: ["^react", "^@tanstack/", "^@?[a-z]", "^[./]"],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,
  // NestJS decorators in apps/example/backend
  importOrderParserPlugins: ["typescript", "jsx", "decorators-legacy"]
};
