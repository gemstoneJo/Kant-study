import { createContext, useContext } from "react";

type Customer = { name: string; grade: "일반" | "VIP" };

// 1. Context 생성
const CustomerContext = createContext<Customer>({
  name: "손님",
  grade: "일반",
});

// 2. 컨텍스트에서 값 꺼내오기
function CustomerProps() {
  const customer = useContext(CustomerContext);
  return (
    <p>
      {customer.name}님 ({customer.grade})
    </p>
  );
}
// function Greeting() {
//   const name = useContext(UserNameContext);
//   return <p>안녕하세요, {name}님</p>;
// }

export function CustomerInfo() {
  // 로그인 유저 정보
  const loginUser: Customer = { name: "김칸트", grade: "VIP" };
  return (
    <CustomerContext value={loginUser}>
      <CustomerProps />
    </CustomerContext>
  );
}
