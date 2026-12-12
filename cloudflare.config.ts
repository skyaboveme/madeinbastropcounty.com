import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from '@astrojs/cloudflare/entrypoints/server' with { type: 'cf-worker' };

export default defineConfig({
	accountId: "aa96f50b9174b128d2cbe8f6db54b940",
	worker: {
		name: "madeinbastropcounty",
		compatibilityDate: "2026-12-12",
		compatibilityFlags: ['global_fetch_strictly_public', 'nodejs_compat'],
		domains: [
			"madeinbastropcounty.com",
			"www.madeinbastropcounty.com",
		],
		entrypoint,
		env: {
			ASSETS: bindings.assets(),
		},
		observability: {
			enabled: true,
			logs: {
				enabled: true,
				headSamplingRate: 1,
			},
			traces: {
				enabled: true,
				headSamplingRate: 0.01,
			},
		},
	},
});
