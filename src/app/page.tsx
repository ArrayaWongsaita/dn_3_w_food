import { prisma } from "@/lib/prisma";
import { fontVariables } from "./_prototype/fonts";
import { KEYS, type Key } from "./_prototype/choice";
import { PrototypeSwitcher } from "./_prototype/switcher";
import "./_prototype/theme.css";
import { ThemedMenu } from "./_prototype/themed-menu";

// Server-rendered on each request: never prerendered at build time.
export const dynamic = "force-dynamic";

// PROTOTYPE (#9): three pastel themes on the home page, switched by ?variant=A|B|C.
export default async function Home({ searchParams }: PageProps<"/">) {
  const params = await searchParams;
  const read = (name: string, fallback: Key) =>
    KEYS.find((key) => key === params[name]) ?? fallback;
  const variant = read("variant", "A");
  const choice = {
    variant,
    palette: read("palette", variant),
    type: read("type", variant),
    shape: read("shape", variant),
  };

  const categories = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: {
      menuItems: {
        orderBy: { name: "asc" },
      },
    },
  });

  // No Menu Item has a photo yet; give one a stand-in drawing to show the photo case.
  const withPhoto = categories.map((category) => ({
    ...category,
    menuItems: category.menuItems.map((item) =>
      item.id === "seed-pad-thai"
        ? { ...item, imageUrl: item.imageUrl ?? "/prototype-pad-thai.svg" }
        : item,
    ),
  }));

  return (
    <>
      <ThemedMenu categories={withPhoto} choice={choice} fonts={fontVariables} />
      <PrototypeSwitcher choice={choice} />
    </>
  );
}
