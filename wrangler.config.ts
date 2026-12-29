import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig((ctx) => {
	switch (ctx.mode) {
		case "production": {
			return {
				build: {
					command: "uv sync && pnpm install && pnpm run static && pnpm run script:bash && pnpm run build:prod && hugo --gc --minify && pnpm run script:run",
				},
				assetsDirectory: "./public",
			};
		}
		case "development": {
			return {
				build: {
					command: "uv sync && pnpm install && pnpm run static && pnpm run script:bash && pnpm run build:prod && hugo --gc --minify && pnpm run script:run",
				},
				assetsDirectory: "./public",
			};
		}
		default: {
			return {
				build: {
					command: "uv sync && pnpm install && pnpm run static && pnpm run script:bash && pnpm run build:prod && hugo --gc --minify && pnpm run script:run",
				},
				assetsDirectory: "./public",
			};
		}
	}
});
