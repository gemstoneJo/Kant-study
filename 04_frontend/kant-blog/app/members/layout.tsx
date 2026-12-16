import "./members.css";

export default function MembersLayout({ children }: { children: React.ReactNode }) {
  return <main className="members-ui">{children}</main>;
}
