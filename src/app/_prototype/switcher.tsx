"use client";
// PROTOTYPE, throwaway: floating bar that switches theme and mixes its three axes.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { KEYS, type Choice } from "./choice";

const NAMES = { A: "ขนมไทย", B: "ซอร์เบต์ผลไม้", C: "ริมทะเล" };
const AXES = {
  palette: { label: "สี", A: "เขียว ชมพู เหลือง", B: "พีช ม่วง ชมพู", C: "ฟ้า เหลือง มินต์" },
  type: { label: "ฟอนต์", A: "Mitr + Sarabun", B: "Mali + Noto Looped", C: "K2D + Plex Looped" },
  shape: { label: "ทรง", A: "บล็อกสี ปุ่มมน", B: "เส้นขอบ ปุ่มนูน", C: "แถวเรียบ ปุ่มเหลี่ยม" },
};

export function PrototypeSwitcher({ choice }: { choice: Choice }) {
  const router = useRouter();
  const { variant } = choice;
  const mixed = (["palette", "type", "shape"] as const).some((a) => choice[a] !== variant);

  const href = (step: number) => `/?variant=${KEYS[(KEYS.indexOf(variant) + step + 3) % 3]}`;
  const go = (step: number) => router.replace(href(step), { scroll: false });

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable]")) return;
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (process.env.NODE_ENV === "production") return null;

  return (
    <div className="pt-switch">
      <div className="flex items-center justify-between">
        <Link className="arrow" href={href(-1)} replace scroll={false} aria-label="ธีมก่อนหน้า">←</Link>
        <strong>{mixed ? "ผสมเอง" : `${variant} (${NAMES[variant]})`}</strong>
        <Link className="arrow" href={href(1)} replace scroll={false} aria-label="ธีมถัดไป">→</Link>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {(["palette", "type", "shape"] as const).map((axis) => (
          <select
            key={axis}
            aria-label={AXES[axis].label}
            value={choice[axis]}
            onChange={(event) => {
              const query = new URLSearchParams({ ...choice, [axis]: event.target.value });
              router.replace(`/?${query}`, { scroll: false });
            }}
          >
            {KEYS.map((key) => (
              <option key={key} value={key}>
                {AXES[axis].label} {key}: {AXES[axis][key]}
              </option>
            ))}
          </select>
        ))}
      </div>
    </div>
  );
}
