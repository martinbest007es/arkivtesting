import Link from "next/link";
import type { fetchBlockTiming } from "../arkiv/fetch-current-block";
import type { Post, Reply } from "../arkiv/types";
import ExplorerLink from "./ExplorerLink";

function shortenAddress(addr: string) {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
}

function formatDuration(seconds: number) {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `${days}d`;
}

type BlockTiming = Awaited<ReturnType<typeof fetchBlockTiming>>;

function timeAgo(
  createdAt: number,
  { currentBlock, blockDuration }: BlockTiming,
) {
  const blocks = Number(currentBlock) - createdAt;
  if (blocks <= 0) return "just now";
  return `${formatDuration(blocks * blockDuration)} ago`;
}

function timeUntilExpiry(
  expiresAt: number,
  { currentBlock, blockDuration }: BlockTiming,
) {
  const blocks = expiresAt - Number(currentBlock);
  if (blocks <= 0) return "expired";
  return `expires in ${formatDuration(blocks * blockDuration)}`;
}

interface PostDetailProps {
  post: Post;
  replies: Reply[];
  blockTiming: BlockTiming;
  replyForm: React.ReactNode;
}

export default function PostDetail({
  post,
  replies,
  blockTiming,
  replyForm,
}: PostDetailProps) {
  return (
    <div className="space-y-6">
      {/* back link */}
      <Link href="/" className="btn btn-ghost btn-sm">
        ← Back to posts
      </Link>

      {/* post card */}
      <div className="card bg-base-200">
        <div className="card-body">
          <div className="flex items-start justify-between gap-4">
            <h2 className="card-title text-2xl">{post.title}</h2>
            <span className="badge badge-ghost badge-sm whitespace-nowrap shrink-0">
              {timeUntilExpiry(post.expiresAt, blockTiming)}
            </span>
          </div>
          <p className="whitespace-pre-wrap">{post.content}</p>
          <div className="flex items-center gap-2 text-xs text-base-content/50 mt-2">
            <span className="font-mono">{shortenAddress(post.author)}</span>
            <span>·</span>
            <span>{timeAgo(post.createdAt, blockTiming)}</span>
            <span>·</span>
            <ExplorerLink entityId={post.id} />
          </div>
        </div>
      </div>

      {/* divider */}
      <div className="divider">
        {replies.length} {replies.length === 1 ? "Reply" : "Replies"}
      </div>

      {/* replies */}
      {replies.length === 0 && (
        <p className="text-center text-base-content/50 py-4">
          No replies yet. Be the first to respond!
        </p>
      )}

      <div className="space-y-3">
        {replies.map((reply) => (
          <div
            key={reply.id}
            className="card bg-base-100 border border-base-300"
          >
            <div className="card-body p-4">
              <div className="flex items-start justify-between gap-4">
                <p className="whitespace-pre-wrap min-w-0">{reply.content}</p>
                <span className="badge badge-ghost badge-sm whitespace-nowrap shrink-0">
                  {timeUntilExpiry(reply.expiresAt, blockTiming)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-base-content/50 mt-1">
                <span className="font-mono">
                  {shortenAddress(reply.author)}
                </span>
                <span>·</span>
                <span>{timeAgo(reply.createdAt, blockTiming)}</span>
                <span>·</span>
                <ExplorerLink entityId={reply.id} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* reply form */}
      {replyForm}
    </div>
  );
}
