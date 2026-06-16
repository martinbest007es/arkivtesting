"use client";

import Link from "next/link";
import { useState } from "react";
import { useAccount } from "wagmi";
import { createPost } from "../arkiv/create-post";
import { revalidateAndRedirectHome } from "../actions";
import { useIsMounted } from "../hooks/useIsMounted";

export default function NewPostForm() {
  const { connector, address, isConnected, isConnecting, isReconnecting } =
    useAccount();
  const mounted = useIsMounted();

  const walletLoading = !mounted() || isConnecting || isReconnecting;
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = isConnected && title.trim() && content.trim() && !loading;

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    if (!canSubmit || !connector || !address) return;

    setLoading(true);
    setError(null);
    try {
      // Create the post on Arkiv
      await createPost(connector, address, title.trim(), content.trim());
      // Tell the server to revalidate cached data & redirect
      await revalidateAndRedirectHome();
    } catch (err: unknown) {
      // redirect() throws a NEXT_REDIRECT sentinel — let it propagate
      if (err instanceof Error && err.message === "NEXT_REDIRECT") {
        setLoading(false);
        throw err;
      }
      setError(err instanceof Error ? err.message : "Failed to create post");
    }
    setLoading(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">New Post</h2>
        <Link href="/" className="btn btn-ghost btn-sm">
          ← Back
        </Link>
      </div>

      {!walletLoading && !isConnected && (
        <div className="alert alert-warning">
          <span>Please connect your wallet to create a post.</span>
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-control">
          <label className="label" htmlFor="post-title">
            <span className="label-text">Title</span>
          </label>
          <input
            id="post-title"
            type="text"
            placeholder="What's on your mind?"
            className="input input-bordered w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="form-control">
          <label className="label" htmlFor="post-content">
            <span className="label-text">Content</span>
          </label>
          <textarea
            id="post-content"
            className="textarea textarea-bordered w-full h-32"
            placeholder="Share your thoughts…"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={loading}
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
          {loading ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            "Submit Post"
          )}
        </button>
      </form>
    </div>
  );
}
