// 메뉴 카테고리
export type Category = "coffee" | "tea" | "cake";

// 메뉴 정보
export type Menu = {
  id: number;
  name: string;
  price: number;
  category: Category;
};

// 장바구니 정보
export type CartItem = {
  menu: Menu;
  quantity: number;
};
