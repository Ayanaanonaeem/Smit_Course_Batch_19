import SearchInput from "@/components/SearchInput";

export default async function posts({ searchParams }) {
  const { q, limit=30, skip=0 } = await searchParams;
  let res = await fetch(
    q
      ? `https://dummyjson.com/posts/search?q=${q}&limit=${limit}&skip=${skip}`
      : `https://dummyjson.com/posts?limit=${limit}&skip=${skip}`,
  );
  res = await res.json();
  return (
    <>
      <h1 className="text-4xl text-center my-3">Posts</h1>
      <SearchInput />
      <div className="flex flex-wrap gap-5">
        {res.posts.map((post) => (
          <div
            key={post.id}
            className="grid grid-cols-1 border px-4  w-[300px]"
          >
            <h1>{post.title}</h1>
            <div className="flex gap-2">
              <h1>likes: {post.reactions.likes}</h1>
              <h1>dislikes: {post.reactions.dislikes}</h1>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
