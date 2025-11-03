import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // 继承 Next.js 和 TypeScript 的推荐配置
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  //  👇 新增的配置对象：用于解决未使用的下划线变量问题
  {
    rules: {
      // 告诉 ESLint 忽略所有以 '_' 开头的参数 (args) 和局部变量 (vars)
      "@typescript-eslint/no-unused-vars": [
        "error", // 或者设置为 "warn"
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          "@typescript-eslint/no-explicit-any": "off",
          "no-unused-vars": "warn",
          "no-unused-expressions": "off",
        },
      ],
    },
  },

  // 忽略文件配置
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
];

export default eslintConfig;
