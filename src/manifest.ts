import { defineManifest } from "@crxjs/vite-plugin";

export default defineManifest({
    manifest_version: 3,
    name: "Passwork",
    version: "1.0.0",
    description: "Password manager extension",

    permissions: ["storage", "tabs", "activeTab", "clipboardWrite"],

    background: {
        service_worker: "src/background/background.ts",
        type: "module"
    },

    action: {
        default_popup: "index.html"
    },

    content_scripts: [
        {
            matches: ["<all_urls>"],
            js: ["src/content/content.ts"]
        }
    ]
});
