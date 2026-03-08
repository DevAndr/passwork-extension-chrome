import { defineManifest } from "@crxjs/vite-plugin";

export default defineManifest({
    manifest_version: 3,
    name: "React Chrome Extension",
    version: "1.0.0",

    permissions: ["storage", "tabs", "activeTab"],

    background: {
        service_worker: "src/background/background.ts",
        type: "module"
    },

    action: {
        default_popup: "src/index.html"
    },

    content_scripts: [
        {
            matches: ["<all_urls>"],
            js: ["src/content/content.ts"]
        }
    ]
});