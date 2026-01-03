import { defineConfig } from "vite";
import tailwindcss from '@tailwindcss/vite'
import path from "path";

export default defineConfig({
    root: "src",
    server: {
        port: 3000,
        open: true
    },
    build: {
        outDir: "../dist"
    },
    resolve: {
        alias: {
            "JokoUI": path.resolve(__dirname, "node_modules/JokoUI")
        }
    },
    plugins: [
        tailwindcss(),
    ],
});
