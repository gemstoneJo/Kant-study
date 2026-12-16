import MemberForm from "@/components/MemberForm";
import isValidMemberId, { getMember } from "@/lib/members";
import { notFound } from "next/navigation";
import { updateMember } from "@/app/members/actions";

export default async function EditMemberPage({
  params,
}: PageProps<"/members/[id]/edit">) {
  // URL에서 회원번호 가져오기
  const { id } = await params;

  // 문자열로 전달된 회원번호를 숫자로 변환
  const memberId = Number(id);

  // 회원번호 형식이 잘못된 경우 404 페이지 표시
  if (!isValidMemberId(memberId)) notFound();

  // 기존 회원 정보 조회
  const member = await getMember(memberId);

  // 존재하지 않는 회원이라면 404 페이지 표시
  if (!member) notFound();

  return (
    <>
      <h1>회원 수정</h1>

      {/* 수정 함수와 기존 회원 정보를 공통 폼에 전달 */}
      <MemberForm action={updateMember} member={member} />
    </>
  );
}
