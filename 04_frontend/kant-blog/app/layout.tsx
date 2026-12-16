import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: process.env.BLOG_NAME || "KANT Blog",
  description: "Next.js 블로그 실습",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <nav>
          <Link href="/">홈</Link>
          <Link href="/posts">글 목록</Link>
          <Link href="/members">회원</Link>
          <Link href="/about">소개</Link>
          <Link href="/posts/new">글 작성</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
