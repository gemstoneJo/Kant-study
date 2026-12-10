import { useToggle } from "./src/hooks/useToggle";
export default function Test() {
  const { on, toggle } = useToggle();
  return (
    <div>
      <button onClick={toggle}>{on ? "❤️" : "💙"}</button>
    </div>
  );
}
