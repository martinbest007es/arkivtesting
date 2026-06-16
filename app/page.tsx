import { fetchBlockTiming } from "./arkiv/fetch-current-block";
import { fetchPosts } from "./arkiv/fetch-posts";
import PostList from "./components/PostList";

export default async function Home() {
  const [posts, blockTiming] = await Promise.all([
    fetchPosts(),
    fetchBlockTiming(),
  ]);

  return <PostList posts={posts} blockTiming={blockTiming} />;
}
