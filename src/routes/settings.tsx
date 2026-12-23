import { createFileRoute } from "@tanstack/react-router";
import { useTheme } from "@/components/chrome";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="mx-auto max-w-xl px-4 pt-12 pb-16 md:pt-20">
      <h1 className="cx-display text-5xl md:text-7xl">Settings.</h1>
      <section className="mt-10">
        <h2 className="text-sm text-muted">Appearance</h2>
        <div className="mt-4 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Theme">
          {(["light", "dark"] as const).map((option) => {
            const selected = theme === option;
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setTheme(option)}
                className={
                  selected
                    ? "h-20 rounded-card border border-fg bg-surface text-sm font-medium"
                    : "h-20 rounded-card border border-line bg-surface text-sm text-muted"
                }
              >
                {option === "light" ? "Light" : "Dark"}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-muted">This choice stays on this browser.</p>
      </section>
    </div>
  );
}
