// Rendered for each request so the page can show current data; it must not be
// prerendered at build time.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Food Ordering</h1>
      <p className="text-lg text-zinc-600">
        Order online, then collect and pay at the restaurant.
      </p>
      <p className="text-sm text-zinc-500">The menu will be listed here.</p>
    </main>
  );
}
