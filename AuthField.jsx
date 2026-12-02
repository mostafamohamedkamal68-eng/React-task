import { useField } from "formik";
import { colorTokens } from "../../designTokens.js";

export default function AuthField({ label, name, ...props }) {
  const [field] = useField(name);

  return (
    <label className="flex flex-col gap-2" htmlFor={name}>
      <span className={`text-sm font-semibold ${colorTokens.ink}`}>{label}</span>
      <input
        {...field}
        {...props}
        id={name}
        className={`w-full rounded-xl border ${colorTokens.border} ${colorTokens.surface} px-4 py-3 text-base ${colorTokens.ink} outline-none transition-colors ${colorTokens.placeholder} ${colorTokens.inputFocus} focus:ring-2`}
      />
    </label>
  );
}
