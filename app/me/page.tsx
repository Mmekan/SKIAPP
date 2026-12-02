import { BackButton } from "@/components/back-button";

// shortcut: every device is treated as new; swap for a device/user check once the DB exists.
export default function MePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-16">
      <BackButton />

      <div className="mx-auto mt-6 max-w-md rounded-[var(--radius)] border border-border bg-card p-8 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] opacity-55">Me</p>
        <h1 className="mt-4 text-2xl font-bold tracking-[-0.03em]">
          Haven&apos;t seen you around.
        </h1>
        <p className="mt-3 text-sm leading-relaxed opacity-75">
          Sign up to keep your level, courses and progress — or log in if you already have an
          account.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            className="rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95 active:scale-[0.98]"
          >
            Sign up
          </button>
          <button
            type="button"
            className="rounded-full border border-border px-8 py-3 text-sm font-semibold transition hover:bg-muted"
          >
            Log in
          </button>
        </div>
      </div>
    </main>
  );
}
