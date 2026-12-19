import { vercelAdapter } from "@flags-sdk/vercel";
import { flag } from "flags/next";

export const enableMusic = flag({
  key: "enable-music",
  adapter: vercelAdapter,
  defaultValue: true,
});
