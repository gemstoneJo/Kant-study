import { getPosts } from "@/lib/posts";
import Link from "next/link";

export default async function PostsPage() {
  // await new Promise((resolve) => setTimeout(resolve, 500));

  // 데이터 조회
  const posts = await getPosts();

  return (
    <div>
      <h1 className="mt-4 mb-2 text-2xl font-bold">게시글 목록</h1>

      {posts.length === 0 && <p>게시글이 없습니다.</p>}

      <ul className="list-disc space-y-2 pl-5">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={`/posts/${post.id}`}
              className="hover:text-blue-600 hover:underline"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
