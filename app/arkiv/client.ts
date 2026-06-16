import { createPublicClient, http } from "@arkiv-network/sdk";
import { kaolin } from "@arkiv-network/sdk/chains";

export const arkivPublicClient = createPublicClient({
  chain: kaolin,
  transport: http(),
});

/** All entities created by this app share this attribute for easy filtering. */
export const PROJECT_ATTRIBUTE = {
  key: "project",
  value: "", //TODO: Set this to a unique string that identifies your project
} as const;

if (!PROJECT_ATTRIBUTE.value) {
  throw new Error(
    "Please set the value of PROJECT_ATTRIBUTE to a unique string that identifies your project. This will help you filter and manage your entities on the Arkiv network."
  );
}