// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import js from "@eslint/js";
import ts from "@typescript-eslint/eslint-plugin";
import headers from "eslint-plugin-headers";

export default [
  { ignores: ["dist/**"] },
  js.configs.recommended,
  ...ts.configs["flat/recommended"],
  {
    plugins: { headers },
    rules: {
      "max-len": ["error", { code: 200 }],
      "headers/header-format": ["error", {
        source: "string",
        style: "line",
        content: "Copyright (c) Microsoft Corporation.\nLicensed under the MIT License.",
      }],
    },
  },
];
