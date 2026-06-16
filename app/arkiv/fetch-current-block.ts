import { arkivPublicClient } from "./client";

export async function fetchBlockTiming() {
  return arkivPublicClient.getBlockTiming();
}
