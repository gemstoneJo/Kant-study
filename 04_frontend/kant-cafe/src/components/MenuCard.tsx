// 메뉴 타입 가져오기
import type { Menu } from "../lib/cafeTypes";

// 컴포넌트가 받는 Props 정의
type Props = {
  menu: Menu;
  onAdd: (menu: Menu) => void;
};

export default function MenuCard({ menu, onAdd }: Props) {
  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm">
      {/* 메뉴 이미지 */}
      <div className="mb-4 rounded-xl bg-amber-100 p-8 text-center text-4xl">
        {menu.category === "coffee"
          ? "☕"
          : menu.category === "cake"
            ? "🍰"
            : "🍋"}
      </div>

      {/* 메뉴 이름 */}
      <h2 className="text-xl font-bold">{menu.name}</h2>

      {/* 메뉴 가격 */}
      <p className="mt-2 text-stone-500">{menu.price.toLocaleString()}원</p>

      {/* 장바구니 담기 버튼 */}
      <button
        className="cursor-pointer mt-4 w-full rounded-xl bg-stone-900 p-3 font-semibold text-white hover:bg-stone-700"
        onClick={() => onAdd(menu)}
      >
        담기
      </button>
    </article>
  );
}
