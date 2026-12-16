"use server";

import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { DatabaseError } from "pg";
import isValidMemberId from "@/lib/members";

function isDuplicateEmail(error: unknown): boolean {
  return error instanceof DatabaseError && error.code === "23505";
}

export async function createMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const email = String(formData.get("email") || "").trim();
  const name = String(formData.get("name") || "").trim();

  const password = String(formData.get("password") || "");
  const passwordConfirm = String(formData.get("passwordConfirm") || "");

  if (!email || !name || !password || !passwordConfirm) {
    return "모든 값을 입력하세요.";
  }

  if (password !== passwordConfirm) {
    return "비밀번호가 일치하지 않습니다.";
  }

  // DB에 회원 정보 저장
  try {
    await pool.query(
      "INSERT INTO public.members (email, name, password) VALUES ($1, $2, $3)",
      [email, name, password],
    );
  } catch (error) {
    if (isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";

    console.error(error);
    return "회원가입에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members");
}

export async function updateMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  const email = String(formData.get("email") || "").trim();
  const name = String(formData.get("name") || "").trim();

  if (!isValidMemberId(id)) {
    return "잘못된 회원번호입니다.";
  }

  if (!email || !name) {
    return "모든 값을 입력하세요.";
  }

  try {
    const result = await pool.query(
      "UPDATE public.members SET email = $1, name = $2 WHERE id = $3",
      [email, name, id],
    );
    if (result.rowCount === 0) {
      return "수정할 회원이 없습니다.";
    }
  } catch (error) {
    if (isDuplicateEmail(error)) {
      return "이미 가입된 이메일입니다.";
    }
    console.error(error);
    return "회원 정보 수정에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members");
}
