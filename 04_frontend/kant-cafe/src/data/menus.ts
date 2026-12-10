// Menu 타입 가져오기
import type { Menu } from "../lib/cafeTypes";

// 카페 메뉴 목록
export const menus: Menu[] = [
  {
    id: 1,
    name: "아메리카노",
    price: 3000,
    category: "coffee",
  },
  {
    id: 2,
    name: "딸기케이크",
    price: 5500,
    category: "cake",
  },
  {
    id: 3,
    name: "레몬티",
    price: 4000,
    category: "tea",
  },
];
