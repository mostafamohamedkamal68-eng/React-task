import { colorTokens } from "../../designTokens.js";

export default function AuthCard({ eyebrow, title, description, children, footer }) {
  return (
    <div className="w-full">
      <header className="mb-8 flex flex-col gap-3">
        <p className={`text-xs font-semibold uppercase tracking-widest ${colorTokens.brandText}`}>
          {eyebrow}
        </p>
        <h2 className={`text-2xl font-bold leading-tight ${colorTokens.ink} sm:text-3xl`}>
          {title}
        </h2>
        <p className={`text-base leading-relaxed ${colorTokens.muted}`}>
          {description}
        </p>
      </header>

      {children}

      <footer className={`mt-8 flex flex-col gap-3 border-t ${colorTokens.border} pt-6 text-center text-sm ${colorTokens.muted}`}
      >
        {footer}
      </footer>
    </div>
  );
}
