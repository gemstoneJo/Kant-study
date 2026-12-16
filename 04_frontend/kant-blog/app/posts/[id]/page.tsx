import DeletePostForm from "@/components/DeletePostForm";
import LikeButton from "@/components/LikeButton";
import { getPost } from "@/lib/posts";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값

  // DB에서 세부 데이터 Fetch 로직 실행
  const post = await getPost(Number(id));

  if (!post) notFound();

  return (
    <article className="panel reading">
      <Link className="back" href="/posts">← 글 목록</Link>
      <h1>{post.title}</h1>
      <small>게시글 번호 {post.id}</small>
      <p className="copy">{post.content}</p>
      <div className="tools">
        <LikeButton />
        <Link href={`/posts/${post.id}/edit`}>수정</Link>
        <DeletePostForm id={post.id} />
      </div>
    </article>
  );
}

/**
 * <form>
 * <input name="userId" value="" />
 * <input name="email" value="" />
 * <input name="userName" value="" />
 * <button type="submit" onClick="자바스크립트">저장</button>
 * </form>
 * GET / POST
 */
