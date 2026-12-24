"use client";
// PROTOTYPE, throwaway. Question (#9): which palette, fonts, and button and card style
// do all pages share? Three themes on the home page via ?variant=A|B|C; each axis can
// be mixed with &palette= &type= &shape=. Layout is deliberately constant: #11 decides it.
import { useState } from "react";
import type { Choice } from "./choice";

type Item = {
  id: string;
  name: string;
  description: string | null;
  priceSatang: number;
  imageUrl: string | null;
  isAvailable: boolean;
};
export type MenuCategory = { id: string; name: string; menuItems: Item[] };

const baht = (satang: number) =>
  `฿${(satang / 100).toLocaleString("th-TH", { minimumFractionDigits: satang % 100 ? 2 : 0 })}`;

function Stepper({ count, onChange }: { count: number; onChange: (n: number) => void }) {
  return (
    <div className="step">
      <button aria-label="ลดจำนวน" onClick={() => onChange(count - 1)}>−</button>
      <span aria-live="polite">{count}</span>
      <button aria-label="เพิ่มจำนวน" onClick={() => onChange(Math.min(20, count + 1))}>+</button>
    </div>
  );
}

export function ThemedMenu({
  categories,
  choice,
  fonts,
}: {
  categories: MenuCategory[];
  choice: Choice;
  fonts: string;
}) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [current, setCurrent] = useState(categories[0]?.id);
  const items = categories.flatMap((category) => category.menuItems);
  const count = Object.values(cart).reduce((sum, n) => sum + n, 0);
  const total = items.reduce((sum, item) => sum + (cart[item.id] ?? 0) * item.priceSatang, 0);
  const set = (id: string, n: number) => setCart((old) => ({ ...old, [id]: Math.max(0, n) }));

  return (
    <div
      lang="th"
      className={`pt ${fonts}`}
      data-palette={choice.palette}
      data-type={choice.type}
      data-shape={choice.shape}
    >
      <div className="frame">
        <main>
          <header>
            <div className="hero">
              <h1>ครัวตัวอย่าง</h1>
              <p>สั่งล่วงหน้า แล้วมารับและจ่ายเงินที่ร้าน</p>
            </div>
            <div className="edge" />
          </header>
          <nav className="tabs" aria-label="หมวดเมนู">
            {categories.map((category) => (
              <a
                key={category.id}
                className="tab"
                href={`#${category.id}`}
                aria-current={current === category.id}
                onClick={() => setCurrent(category.id)}
              >
                {category.name}
              </a>
            ))}
          </nav>
          {categories.map((category) => (
            <section key={category.id} id={category.id} className="cat">
              <h2>{category.name}</h2>
              <ul className="items">
                {category.menuItems.map((item) => (
                  <li key={item.id} className={item.isAvailable ? "item" : "item off"}>
                    <div>
                      <h3>{item.name}</h3>
                      {item.description && <p className="text-[.9375rem]">{item.description}</p>}
                      <p className="price">{baht(item.priceSatang)}</p>
                    </div>
                    <div className="side">
                      {item.imageUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img className="photo" src={item.imageUrl} alt="" />
                      )}
                      {!item.isAvailable ? (
                        <span className="soldout">หมดแล้ว</span>
                      ) : cart[item.id] ? (
                        <Stepper count={cart[item.id]} onChange={(n) => set(item.id, n)} />
                      ) : (
                        <button className="btn" onClick={() => set(item.id, 1)} aria-label={`ใส่ตะกร้า ${item.name}`}>
                          ใส่ตะกร้า
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </main>

        <aside className="samples flex flex-col gap-6">
          <div>
            <h2>ธีมเดียวกันในหน้าอื่น</h2>
            <p className="muted">ตัวอย่างไว้ดูสีและทรงเท่านั้น หน้าตาจริงของแต่ละหน้าจะเลือกทีหลัง</p>
          </div>

          <div className="flex flex-col gap-3">
            <h3>ฟอร์มสั่งอาหาร</h3>
            <label>ชื่อเล่นหรือชื่อจริง<input placeholder="เช่น แนน" /></label>
            <label>เบอร์มือถือ<input inputMode="numeric" placeholder="08x xxx xxxx" /></label>
            <p className="muted text-[.9375rem]">ร้านใช้เบอร์นี้โทรหาเมื่อมีปัญหากับออเดอร์เท่านั้น</p>
            <div className="flex flex-wrap gap-3">
              <button className="btn">สั่งอาหาร</button>
              <button className="btn second">กลับไปดูเมนู</button>
              <button className="btn" disabled>ร้านปิดรับออเดอร์ชั่วคราว</button>
            </div>
          </div>

          <div className="box">
            <h3>ออเดอร์ #42</h3>
            <h2>กำลังทำอาหาร</h2>
            <p>น้ำจิ้มแยก ไม่ใส่กุ้งแห้ง ก๋วยเตี๋ยวต้มยำน้ำข้นที่สั่งเพิ่มจะเสร็จพร้อมกัน</p>
            <p className="text-[.9375rem]">อัปเดตล่าสุด 12:41 น. หน้านี้อัปเดตเอง</p>
          </div>

          <div className="flex flex-col gap-3">
            <h3>รายการออเดอร์ของพนักงาน</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="box">
                <div className="flex items-center justify-between"><h2>#43</h2><span className="chip">รอร้านรับ</span></div>
                <p className="late">⚠ รอมา 6 นาทีแล้ว</p>
                <p>ผัดไทยกุ้งสด × 2<br />ชาน้ำผึ้งมะนาว × 1</p>
                <button className="btn mt-3 w-full">เริ่มทำ</button>
              </div>
              <div className="box">
                <div className="flex items-center justify-between"><h2>#42</h2><span className="chip">กำลังทำ</span></div>
                <p>สั่งเมื่อ 3 นาทีที่แล้ว</p>
                <p>ส้มตำไทย × 1<br />ไม่เผ็ด</p>
                <button className="btn mt-3 w-full">พร้อมให้มารับ</button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {count > 0 && (
        <div className="cartbar">
          <button className="btn"><span>ดูตะกร้า {count} รายการ</span><span className="price">{baht(total)}</span></button>
        </div>
      )}
    </div>
  );
}
