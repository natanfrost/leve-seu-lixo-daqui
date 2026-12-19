import { getProviderData } from "@flags-sdk/vercel";
import { createFlagsDiscoveryEndpoint } from "flags/next";

import { enableMusic } from "../../../../flags";

export const GET = createFlagsDiscoveryEndpoint(() =>
  getProviderData({ enableMusic })
);
