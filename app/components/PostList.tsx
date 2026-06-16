import Link from "next/link";
import type { fetchBlockTiming } from "../arkiv/fetch-current-block";
import type { Post } from "../arkiv/types";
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

interface PostListProps {
  posts: Post[];
  blockTiming: BlockTiming;
}

export default function PostList({ posts, blockTiming }: PostListProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Posts</h2>
        <Link href="/new-post" className="btn btn-primary btn-sm">
          + New Post
        </Link>
      </div>

      {posts.length === 0 && (
        <div className="text-center py-12 text-base-content/60">
          No posts yet. Be the first to start a discussion!
        </div>
      )}

      <div className="space-y-2">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/post/${post.id}`}
            className="card bg-base-200 w-full text-left hover:bg-base-300 transition-colors cursor-pointer block"
          >
            <div className="card-body p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="card-title text-lg">{post.title}</h3>
                  <p className="text-sm text-base-content/70 line-clamp-4 whitespace-pre-wrap">
                    {post.content}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-base-content/50 mt-1">
                    <span className="font-mono">
                      {shortenAddress(post.author)}
                    </span>
                    <span>·</span>
                    <span>{timeAgo(post.createdAt, blockTiming)}</span>
                    <span>·</span>
                    <ExplorerLink entityId={post.id} />
                  </div>
                </div>
                <span className="badge badge-ghost badge-sm whitespace-nowrap shrink-0">
                  {timeUntilExpiry(post.expiresAt, blockTiming)}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
