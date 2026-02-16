module.exports = {
  root: true,
  extends: [
    "next/core-web-vitals",
    "plugin:jsx-a11y/recommended"
  ],
  plugins: ["jsx-a11y"],
  rules: {
    // Example: enforce accessible anchor text
    "jsx-a11y/anchor-is-valid": "warn",
    "jsx-a11y/no-static-element-interactions": "warn",
  },
};
