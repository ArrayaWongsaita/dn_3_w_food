import { prisma } from "@/lib/prisma";

// Server-rendered on each request: never prerendered at build time.
export const dynamic = "force-dynamic";

function formatBaht(satang: number): string {
  return `฿${(satang / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default async function Home() {
  const categories = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: {
      menuItems: {
        orderBy: { name: "asc" },
      },
    },
  });

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Food Ordering</h1>
        <p className="text-lg text-zinc-600">
          Order online, then collect and pay at the restaurant.
        </p>
      </header>
      {categories.map((category) => (
        <section key={category.id} className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold tracking-tight">
            {category.name}
          </h2>
          <ul className="flex flex-col gap-3">
            {category.menuItems.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-1 rounded border border-zinc-200 p-4"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-medium">
                    {item.name}
                    {!item.isAvailable && (
                      <span className="ml-2 text-sm font-normal text-red-600">
                        Unavailable
                      </span>
                    )}
                  </span>
                  <span className="whitespace-nowrap tabular-nums">
                    {formatBaht(item.priceSatang)}
                  </span>
                </div>
                {item.description && (
                  <p className="text-sm text-zinc-600">{item.description}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
