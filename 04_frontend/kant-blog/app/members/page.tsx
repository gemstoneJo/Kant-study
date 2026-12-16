import { getMembers } from "@/lib/members";
import Link from "next/link";

export default async function MembersPage() {
  const members = await getMembers();

  return (
    <div>
      <h1>회원 목록</h1>
      <Link href="/members/new">회원가입</Link>
      {members.length === 0 && <p>가입한 회원이 없습니다.</p>}
      <ul>
        {members.map((member) => (
          <li key={member.id}>
            <p>회원번호: {member.id}</p>
            <p>이메일: {member.email}</p>
            <p>이름: {member.name}</p>
            <p>가입일: {member.created_at.toLocaleDateString("ko-KR")}</p>
            <Link href={`/members/${member.id}/edit`}>수정</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
