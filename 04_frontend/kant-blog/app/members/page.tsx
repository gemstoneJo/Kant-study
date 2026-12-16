import { getMembers } from "@/lib/members";
import Link from "next/link";

export default async function MembersPage() {
  const members = await getMembers();

  return (
    <section className="directory">
      <header>
        <div>
          <h1>회원 목록</h1>
          <p>전체 회원 <strong>{members.length}명</strong></p>
        </div>
        <Link className="join" href="/members/new">＋ 회원가입</Link>
      </header>

      {members.length === 0 && <p className="empty">가입한 회원이 없습니다.</p>}
      <ul>
        {members.map((member) => (
          <li key={member.id}>
            {/* 이름 첫 글자를 프로필 이미지 대신 표시 */}
            <span className="avatar" aria-hidden="true">{member.name[0]}</span>
            <div className="who">
              <b>{member.name}</b>
              <small>회원번호 {member.id}</small>
              <p>{member.email}</p>
            </div>
            <span className="joined">
              가입일 {member.created_at.toLocaleDateString("ko-KR")}
            </span>
            <Link className="edit" href={`/members/${member.id}/edit`}
              aria-label={`${member.name} 회원 수정`}>수정</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
