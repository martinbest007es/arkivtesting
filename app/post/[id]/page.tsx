import { notFound } from "next/navigation";
import { fetchBlockTiming } from "../../arkiv/fetch-current-block";
import { fetchPost } from "../../arkiv/fetch-posts";
import { fetchReplies } from "../../arkiv/fetch-replies";
import PostDetail from "../../components/PostDetail";
import ReplyForm from "../../components/ReplyForm";

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;

  const [post, replies, blockTiming] = await Promise.all([
    fetchPost(id),
    fetchReplies(id),
    fetchBlockTiming(),
  ]);

  if (!post) notFound();

  return (
    <PostDetail
      post={post}
      replies={replies}
      blockTiming={blockTiming}
      replyForm={<ReplyForm postId={post.id} />}
    />
  );
}
