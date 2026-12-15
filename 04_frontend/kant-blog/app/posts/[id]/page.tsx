/**
 * /posts/2 => params id = 2
 */
import LikeButton from "@/components/LikeButton";

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값

  // 임의로 오류 발생 id=500
  // if (id === "500") throw new Error("오류테스트");

  // DB에서 세부 데이터 Fetch 로직 실행
  return (
    <div>
      <h1>게시글 번호: {id}</h1>
      <LikeButton />
    </div>
  );
}

/**
 * <form>
 * <input name="userID" value""/>
 * <input name="email" value""/>
 * <input name="userName value=""/>
 * <button type="submit" onClick="자바스크립트">저장</button>
 * </form>
 * GET / POST
 */
