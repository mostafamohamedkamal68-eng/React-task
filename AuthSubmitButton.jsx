import { colorTokens } from "../../designTokens.js";

export default function AuthSubmitButton({ children }) {
  return (
    <button type="submit"
      className={`w-full rounded-xl ${colorTokens.brand} px-5 py-4 text-base font-semibold ${colorTokens.whiteText} shadow-lg transition-colors ${colorTokens.brandHover} focus-visible:outline-2 focus-visible:outline-offset-2 ${colorTokens.focusOutline}`}
    >
      {children}
    </button>
  );
}
