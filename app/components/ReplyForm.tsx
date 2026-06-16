"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { createReply } from "../arkiv/create-reply";
import { revalidateAndRedirectToPost } from "../actions";
import { useIsMounted } from "../hooks/useIsMounted";

interface ReplyFormProps {
  postId: string;
}

export default function ReplyForm({ postId }: ReplyFormProps) {
  const { connector, address, isConnected, isConnecting, isReconnecting } =
    useAccount();
  const mounted = useIsMounted();

  const walletLoading = !mounted() || isConnecting || isReconnecting;
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = isConnected && content.trim() && !loading;

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    if (!canSubmit || !connector || !address) return;

    setLoading(true);
    setError(null);
    try {
      // Create reply on Arkiv
      await createReply(postId, connector, address, content.trim());
      setContent("");
      // Tell the server to revalidate cached data & redirect
      await revalidateAndRedirectToPost(postId);
    } catch (err: unknown) {
      // redirect() throws a NEXT_REDIRECT sentinel — let it propagate
      if (err instanceof Error && err.message === "NEXT_REDIRECT") {
        setLoading(false);
        throw err;
      }
      setError(err instanceof Error ? err.message : "Failed to create reply");
    }
    setLoading(false);
  }

  return (
    <div className="card bg-base-200 mt-4">
      <div className="card-body p-4">
        <h3 className="font-semibold text-lg">Leave a reply</h3>

        {!walletLoading && !isConnected && (
          <div className="alert alert-warning text-sm py-2">
            <span>Connect your wallet to reply.</span>
          </div>
        )}

        {error && (
          <div className="alert alert-error text-sm py-2">
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <textarea
            className="textarea textarea-bordered w-full h-24"
            placeholder="Write your reply…"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            className="btn btn-primary btn-sm self-end"
            disabled={!canSubmit}
          >
            {loading ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              "Reply"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
