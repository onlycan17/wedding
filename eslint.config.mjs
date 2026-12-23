// Next.js 16 에서 `next lint` 가 제거되어 ESLint 9 flat config 로 전환
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  {
    ignores: [".next/**", "out/**", "build/**", "functions/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
