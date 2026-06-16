import {
  createWalletClient,
  custom,
  type EIP1193Provider,
  jsonToPayload,
} from "@arkiv-network/sdk";
import { kaolin } from "@arkiv-network/sdk/chains";
import { ExpirationTime } from "@arkiv-network/sdk/utils";
import type { Connector } from "wagmi";
import { PROJECT_ATTRIBUTE } from "./client";

/**
 * Create a reply to a forum post on Arkiv.
 * Runs client-side — the browser wallet (MetaMask) signs the tx.
 */
export async function createReply(
  postId: string,
  connector: Connector,
  address: `0x${string}`,
  content: string,
): Promise<{ entityKey: string; txHash: string }> {
  const provider = (await connector.getProvider()) as EIP1193Provider;

  const walletClient = createWalletClient({
    chain: kaolin,
    transport: custom(provider),
    account: address,
  });

  const { entityKey, txHash } = await walletClient.createEntity({
    payload: jsonToPayload({ content }),
    contentType: "application/json",
    attributes: [
      PROJECT_ATTRIBUTE,
      { key: "entityType", value: "reply" },
      { key: "replyTo", value: postId },
    ],
    expiresIn: ExpirationTime.fromDays(30),
  });

  return { entityKey, txHash };
}
