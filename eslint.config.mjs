import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const nearMaxLinesRule = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Warn when file approaches max allowed lines of code threshold.",
    },
    schema: [
      {
        type: "object",
        properties: {
          warnAt: { type: "number" },
          hardMax: { type: "number" },
          skipBlankLines: { type: "boolean" },
          skipComments: { type: "boolean" },
        },
        additionalProperties: false,
      },
    ],
  },
  create(context) {
    const sourceCode = context.sourceCode;
    const {
      warnAt = 250,
      hardMax = 300,
      skipBlankLines = true,
      skipComments = true,
    } = context.options[0] ?? {};

    const commentLineNumbers = new Set();
    if (skipComments) {
      for (const comment of sourceCode.getAllComments()) {
        for (
          let line = comment.loc.start.line;
          line <= comment.loc.end.line;
          line += 1
        ) {
          commentLineNumbers.add(line);
        }
      }
    }

    const countableLineCount = sourceCode.lines.reduce(
      (count, lineText, index) => {
        const lineNumber = index + 1;

        if (skipBlankLines && lineText.trim() === "") {
          return count;
        }

        if (skipComments && commentLineNumbers.has(lineNumber)) {
          return count;
        }

        return count + 1;
      },
      0
    );

    return {
      Program(node) {
        if (countableLineCount >= warnAt && countableLineCount < hardMax) {
          context.report({
            node,
            message: `File has ${countableLineCount} lines of code, approaching the ${hardMax}-line limit.`,
          });
        }
      },
    };
  },
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    plugins: {
      local: {
        rules: {
          "near-max-lines": nearMaxLinesRule,
        },
      },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "max-lines": [
        "error",
        {
          max: 300,
          skipBlankLines: false,
          skipComments: false,
        },
      ],
      "local/near-max-lines": [
        "warn",
        {
          warnAt: 250,
          hardMax: 300,
          skipBlankLines: false,
          skipComments: false,
        },
      ],
    },
  },
  {
    files: [
      "src/components/settings/SettingsSkeleton.tsx",
      "src/components/ui/sidebar.tsx",
    ],
    rules: {
      "max-lines": "off",
      "local/near-max-lines": "off",
    },
  },
]);

export default eslintConfig;
