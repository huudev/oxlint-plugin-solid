import recommended from "@huudev/oxlint-plugin-solid/configs/recommended";
import { defineConfig } from "oxlint";

export default defineConfig({ extends: [recommended], categories: { correctness: "off" } });
