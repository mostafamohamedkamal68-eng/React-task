import { ShoppingBag } from "lucide-react";
import { Link, Outlet } from "react-router-dom";
import { colorTokens } from "../designTokens.js";

export default function AuthLayout() {
  return (
    <main className={`min-h-screen ${colorTokens.page} px-4 py-4 font-sans ${colorTokens.ink}`}>
      <div className={`mx-auto grid w-full max-w-7xl overflow-hidden rounded-3xl ${colorTokens.surface} shadow-xl lg:grid-cols-2`}>
        <aside className={`flex flex-col justify-between gap-10 ${colorTokens.brand} px-6 py-8 ${colorTokens.whiteText} lg:px-12 lg:py-12`}>
          <Link to="/auth/login" className="flex items-center gap-3 text-lg font-semibold">
            <span className={`grid size-12 place-items-center rounded-xl ${colorTokens.surface} ${colorTokens.brandText}`}>
              <ShoppingBag className="size-5" />
            </span>
            Marketly
          </Link>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest">A better way to shop</p>
            <h1 className="text-3xl font-bold leading-tight lg:text-6xl">
              Good things are closer than you think.
            </h1>
            <p className={`mt-5 max-w-lg text-base leading-relaxed ${colorTokens.whiteMuted}`}>
              Sign in to make every visit feel a little more like yours.
            </p>
          </div>

          <Link to="/auth/register" className="text-sm font-semibold underline underline-offset-4">
            Create an account
          </Link>
        </aside>

        <section className="flex items-center justify-center px-6 py-12 lg:px-12">
          <div className="w-full max-w-xl">
            <Outlet />
          </div>
        </section>
      </div>
      <p className={`mx-auto mt-5 max-w-7xl text-center text-xs ${colorTokens.muted}`}>
        © Marketly · Your shopping, thoughtfully organized
      </p>
    </main>
  );
}
