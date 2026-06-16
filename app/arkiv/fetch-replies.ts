import { eq } from "@arkiv-network/sdk/query";
import { arkivPublicClient, PROJECT_ATTRIBUTE } from "./client";
import type { Reply } from "./types";

export async function fetchReplies(postId: string): Promise<Reply[]> {
  const query = arkivPublicClient.buildQuery();
  const result = await query
    .where([
      eq(PROJECT_ATTRIBUTE.key, PROJECT_ATTRIBUTE.value),
      eq("entityType", "reply"),
      eq("replyTo", postId),
    ])
    .withAttributes(true)
    .withPayload(true)
    .withMetadata(true)
    .limit(50)
    .fetch();

  return result.entities.map((entity) => {
    const replyToAttr = entity.attributes.find((a) => a.key === "replyTo");
    const payload = entity.toJson();

    return {
      id: entity.key,
      postId: (replyToAttr?.value as string) ?? postId,
      author: (entity.owner ?? "0x0") as `0x${string}`,
      content: payload?.content ?? "",
      createdAt: Number(entity.createdAtBlock ?? 0n),
      expiresAt: Number(entity.expiresAtBlock ?? 0n),
    };
  });
}
