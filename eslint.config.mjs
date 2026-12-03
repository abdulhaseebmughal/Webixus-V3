import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// eslint-config-next 16 ships native flat configs, so FlatCompat is no longer needed.
const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    // New in eslint-plugin-react-hooks 7 (the React Compiler checks). The existing components use these
    // patterns on purpose (reading matchMedia after mount, keeping latest props in a ref), so they are
    // reported as warnings rather than errors.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/immutability": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/preserve-manual-memoization": "warn",
    },
  },
  { ignores: [".next/**", "node_modules/**", "backup/**", "next-env.d.ts"] },
];

export default eslintConfig;
