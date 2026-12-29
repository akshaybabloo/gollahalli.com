import { bindings, defineConfig } from "cf/config";

/**
 * Wrangler environments are selected through ctx.mode and the cf --mode flag.
 * @see https://developers.cloudflare.com/workers/wrangler/environments/
 */

export default defineConfig((ctx) => {
	switch (ctx.mode) {
		case "production": {
			return {
				worker: {
					name: "gollahalli-com-2",
					compatibilityDate: "2025-09-27",
					observability: {
						enabled: false,
					},
					env: {
						HUGO_ENV: bindings.text("production"),
						HUGO_VERSION: bindings.text("0.173.2"),
						NODE_VERSION: bindings.text("24.13.0"),
					},
				},
			};
		}
		case "development": {
			return {
				worker: {
					name: "gollahalli-com-2-development",
					compatibilityDate: "2025-09-27",
					observability: {
						enabled: false,
					},
					env: {
						HUGO_ENV: bindings.text("production"),
						HUGO_VERSION: bindings.text("0.173.2"),
						NODE_VERSION: bindings.text("24.13.0"),
					},
				},
			};
		}
		default: {
			return {
				worker: {
					name: "gollahalli-com-2",
					compatibilityDate: "2025-09-27",
					observability: {
						enabled: false,
					},
					env: {
						HUGO_ENV: bindings.text("production"),
						HUGO_VERSION: bindings.text("0.173.2"),
						NODE_VERSION: bindings.text("24.13.0"),
					},
				},
			};
		}
	}
});
