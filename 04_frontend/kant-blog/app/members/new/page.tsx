import MemberForm from "@/components/MemberForm";
import { createMember } from "../actions";

export default function NewMemberPage() {
  return (
    <>
      <div>
        <h1>회원가입</h1>

        <MemberForm action={createMember} />
      </div>
    </>
  );
}
