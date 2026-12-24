import "dotenv/config";
import assert from "node:assert/strict";
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { fileURLToPath } from "node:url";
import { after, before, test } from "node:test";
import pg from "pg";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const NEXT_BIN = fileURLToPath(
  new URL("../node_modules/next/dist/bin/next", import.meta.url),
);
const PORT = 3101;
const BASE_URL = `http://127.0.0.1:${PORT}/`;

const DEV_URL =
  process.env.DATABASE_URL ?? "postgresql://food:food@localhost:5434/food";

function withDatabase(rawUrl: string, database: string): string {
  const url = new URL(rawUrl);
  url.pathname = `/${database}`;
  return url.toString();
}

const DEV_DB = new URL(DEV_URL).pathname.slice(1);
const TEST_DB = `${DEV_DB}_test`;
const TEST_URL = withDatabase(DEV_URL, TEST_DB);
const ADMIN_URL = withDatabase(TEST_URL, "postgres");
const testEnv = { ...process.env, DATABASE_URL: TEST_URL };

type SeededMenuItem = {
  name: string;
  price: string;
  description: string | null;
  isAvailable: boolean;
};

const SEEDED_CATEGORIES: { name: string; menuItems: SeededMenuItem[] }[] = [
  {
    name: "อาหารจานหลัก",
    menuItems: [
      {
        name: "ผัดไทยกุ้งสด",
        price: "฿80.00",
        description: "เส้นจันทน์ผัดซอสมะขามกับกุ้งสด",
        isAvailable: true,
      },
      {
        name: "ข้าวผัดปู",
        price: "฿120.50",
        description: "ข้าวผัดเม็ดสวยกับเนื้อปู",
        isAvailable: true,
      },
      {
        name: "แกงเขียวหวานไก่",
        price: "฿95.00",
        description: null,
        isAvailable: true,
      },
    ],
  },
  {
    name: "อาหารเรียกน้ำย่อย",
    menuItems: [
      {
        name: "ปอเปี๊ยะทอด",
        price: "฿65.00",
        description: "ปอเปี๊ยะไส้ผักทอดกรอบ",
        isAvailable: true,
      },
      {
        name: "ปีกไก่ทอดน้ำปลา",
        price: "฿75.00",
        description: "ปีกไก่หมักน้ำปลาทอดกรอบ",
        isAvailable: false,
      },
      {
        name: "ส้มตำไทย",
        price: "฿60.00",
        description: null,
        isAvailable: true,
      },
    ],
  },
  {
    name: "เครื่องดื่ม",
    menuItems: [
      {
        name: "ชาน้ำผึ้งมะนาว",
        price: "฿45.00",
        description: "ชาดำเย็นผสมน้ำผึ้งและมะนาว",
        isAvailable: true,
      },
      {
        name: "กาแฟโบราณ",
        price: "฿35.00",
        description: "กาแฟไทยคั่วเข้มใส่นมข้น",
        isAvailable: true,
      },
    ],
  },
];

let server: ChildProcess | undefined;
let serverLog = "";

function runCommandOrThrow(
  command: string,
  args: string[],
  env = testEnv,
): void {
  const result = spawnSync(command, args, { cwd: ROOT, env, encoding: "utf8" });
  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(
      [
        `Command failed (status ${result.status}): ${command} ${args.join(" ")}`,
        result.stdout,
        result.stderr,
      ].join("\n"),
    );
  }
}

async function execAdminSql(sql: string): Promise<void> {
  const client = new pg.Client({ connectionString: ADMIN_URL });
  await client.connect();
  try {
    await client.query(sql);
  } finally {
    await client.end();
  }
}

async function waitForServer(timeoutMs = 30_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (server?.exitCode != null) {
      throw new Error(
        `next start exited with code ${server.exitCode}\n${serverLog}`,
      );
    }
    try {
      const response = await fetch(BASE_URL);
      if (response.status === 200) {
        return;
      }
    } catch {
      // Not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Server did not become ready at ${BASE_URL}\n${serverLog}`);
}

async function stopServer(): Promise<void> {
  if (!server || server.exitCode != null) {
    return;
  }
  const exited = new Promise<void>((resolve) =>
    server!.once("exit", () => resolve()),
  );
  server.kill("SIGTERM");
  const timeout = new Promise<"timeout">((resolve) =>
    setTimeout(() => resolve("timeout"), 5000),
  );
  if ((await Promise.race([exited, timeout])) === "timeout") {
    server.kill("SIGKILL");
    await exited;
  }
}

function mainRegion(html: string): string {
  const match = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  assert.ok(match, "the home page should render a <main> region");
  return match[1];
}

function countOccurrences(haystack: string, needle: string): number {
  let count = 0;
  let index = haystack.indexOf(needle);
  while (index !== -1) {
    count += 1;
    index = haystack.indexOf(needle, index + needle.length);
  }
  return count;
}

function assertAppearsOnce(html: string, label: string): void {
  assert.equal(
    countOccurrences(html, label),
    1,
    `"${label}" should appear once on the home page`,
  );
}

async function fetchHome(): Promise<string> {
  const response = await fetch(BASE_URL);
  assert.equal(response.status, 200, "the home page should respond with 200");
  return mainRegion(await response.text());
}

function categorySlice(html: string, index: number): string {
  const category = SEEDED_CATEGORIES[index];
  const start = html.indexOf(category.name);
  assert.notEqual(
    start,
    -1,
    `Category "${category.name}" should appear on the home page`,
  );
  const next = SEEDED_CATEGORIES[index + 1];
  if (!next) {
    return html.slice(start);
  }
  const end = html.indexOf(next.name, start + category.name.length);
  assert.notEqual(
    end,
    -1,
    `Category "${next.name}" should appear after "${category.name}"`,
  );
  return html.slice(start, end);
}

function itemRow(html: string, itemName: string): string {
  const rows = [...html.matchAll(/<li\b[^>]*>[\s\S]*?<\/li>/g)]
    .map((match) => match[0])
    .filter((row) => row.includes(itemName));
  assert.equal(rows.length, 1, `Expected one list row for "${itemName}"`);
  return rows[0];
}

before(async () => {
  assert.notEqual(
    DEV_DB,
    TEST_DB,
    "test database must differ from the development database",
  );
  assert.match(
    TEST_DB,
    /^[A-Za-z0-9_]+_test$/,
    "test database name must end with _test",
  );
  assert.notEqual(
    TEST_URL,
    DEV_URL,
    "test database URL must differ from the development database URL",
  );

  await execAdminSql(`DROP DATABASE IF EXISTS "${TEST_DB}" WITH (FORCE)`);
  await execAdminSql(`CREATE DATABASE "${TEST_DB}"`);

  runCommandOrThrow("pnpm", ["exec", "prisma", "migrate", "deploy"]);
  runCommandOrThrow("pnpm", ["exec", "prisma", "db", "seed"]);
  runCommandOrThrow("pnpm", ["build"]);

  server = spawn(process.execPath, [NEXT_BIN, "start", "-p", String(PORT)], {
    cwd: ROOT,
    env: testEnv,
    stdio: ["ignore", "pipe", "pipe"],
  });
  server.stdout?.on("data", (chunk: Buffer) => {
    serverLog += chunk.toString();
  });
  server.stderr?.on("data", (chunk: Buffer) => {
    serverLog += chunk.toString();
  });
  await waitForServer();
});

after(async () => {
  await stopServer();
  await execAdminSql(`DROP DATABASE IF EXISTS "${TEST_DB}" WITH (FORCE)`).catch(
    (error: unknown) => {
      console.error("Failed to drop test database:", error);
    },
  );
});

test("home page lists Categories in their configured order", async () => {
  const html = await fetchHome();

  let previousIndex = -1;
  for (const { name } of SEEDED_CATEGORIES) {
    assertAppearsOnce(html, name);
    const index = html.indexOf(name);
    assert.ok(
      index > previousIndex,
      `Category "${name}" should appear after the previous Category`,
    );
    previousIndex = index;
  }
});

test("seeding twice leaves each Category and Menu Item on the home page once", async () => {
  runCommandOrThrow("pnpm", ["exec", "prisma", "db", "seed"]);
  const html = await fetchHome();

  for (const { name, menuItems } of SEEDED_CATEGORIES) {
    assertAppearsOnce(html, name);
    for (const menuItem of menuItems) {
      assertAppearsOnce(html, menuItem.name);
    }
  }
});

test("unavailable Menu Items are listed and marked", async () => {
  const html = await fetchHome();

  SEEDED_CATEGORIES.forEach((category, index) => {
    const slice = categorySlice(html, index);
    for (const menuItem of category.menuItems) {
      const row = itemRow(slice, menuItem.name);
      if (menuItem.isAvailable) {
        assert.ok(
          !row.includes("Unavailable"),
          `available Menu Item "${menuItem.name}" should not be marked unavailable`,
        );
      } else {
        assert.ok(
          row.includes("Unavailable"),
          `unavailable Menu Item "${menuItem.name}" should be marked unavailable`,
        );
      }
    }
  });
});

test("Menu Items appear under their Category", async () => {
  const html = await fetchHome();

  SEEDED_CATEGORIES.forEach((category, index) => {
    const slice = categorySlice(html, index);
    for (const menuItem of category.menuItems) {
      itemRow(slice, menuItem.name);
    }
  });
});

test("Menu Items show their price in baht", async () => {
  const html = await fetchHome();

  SEEDED_CATEGORIES.forEach((category, index) => {
    const slice = categorySlice(html, index);
    for (const menuItem of category.menuItems) {
      const row = itemRow(slice, menuItem.name);
      assert.ok(
        row.includes(menuItem.price),
        `Menu Item "${menuItem.name}" should show its price as ${menuItem.price}`,
      );
    }
  });
});

test("Menu Items show their description only when present", async () => {
  const html = await fetchHome();

  SEEDED_CATEGORIES.forEach((category, index) => {
    const slice = categorySlice(html, index);
    for (const menuItem of category.menuItems) {
      const row = itemRow(slice, menuItem.name);
      if (menuItem.description) {
        assert.ok(
          row.includes(menuItem.description),
          `Menu Item "${menuItem.name}" should show its description`,
        );
      } else {
        assert.ok(
          !row.includes("null") && !row.includes("undefined"),
          `Menu Item "${menuItem.name}" should not show an empty description`,
        );
      }
    }
  });
});
