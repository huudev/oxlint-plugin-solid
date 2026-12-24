import v2 from "@huudev/oxlint-plugin-solid/configs/v2";
import { defineConfig } from "oxlint";

export default defineConfig({ extends: [v2], categories: { correctness: "off" } });
