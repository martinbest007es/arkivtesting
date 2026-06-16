import { eq } from "@arkiv-network/sdk/query";
import { arkivPublicClient, PROJECT_ATTRIBUTE } from "./client";
import type { Post } from "./types";

export async function fetchPosts(): Promise<Post[]> {
  const query = arkivPublicClient.buildQuery();
  const result = await query
    .where([
      eq(PROJECT_ATTRIBUTE.key, PROJECT_ATTRIBUTE.value),
      eq("entityType", "post"),
    ])
    .withPayload(true)
    .withMetadata(true)
    .limit(50)
    .fetch();

  return result.entities.map((entity) => {
    const payload = entity.toJson();

    return {
      id: entity.key,
      author: (entity.owner ?? "0x0") as `0x${string}`,
      title: payload?.title ?? "Untitled",
      content: payload?.content ?? "",
      createdAt: Number(entity.createdAtBlock ?? 0n),
      expiresAt: Number(entity.expiresAtBlock ?? 0n),
    };
  });
}

/** Fetch a single post by its entity key. */
export async function fetchPost(id: string): Promise<Post | undefined> {
  try {
    const entity = await arkivPublicClient.getEntity(id as `0x${string}`);
    if (!entity) return undefined;

    const payload = entity.toJson();

    return {
      id: entity.key,
      author: (entity.owner ?? "0x0") as `0x${string}`,
      title: payload?.title ?? "Untitled",
      content: payload?.content ?? "",
      createdAt: Number(entity.createdAtBlock ?? 0n),
      expiresAt: Number(entity.expiresAtBlock ?? 0n),
    };
  } catch {
    return undefined;
  }
}
