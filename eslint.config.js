import js from "@eslint/js";

export default [
  {
    files: ["public/**/*.js"],
    languageOptions: {
      globals: {
        document: "readonly",
        console: "readonly",
        setTimeout: "readonly",
        $: "readonly",
      },
    },
  },
  js.configs.recommended,
];
