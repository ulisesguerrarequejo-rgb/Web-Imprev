sed: --: No such file or directory
import { sites } from '@openai/sites-vite-plugin';
import tailwindcss from '@tailwindcss/postcss';
import vinext from 'vinext';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const SITE_CREATOR_PLACEHOLDER_DATABASE_ID =
  '00000000-0000-4000-8000-000000000000';

type HostingConfig = {
  d1?: string | null;
  r2?: string | null;
};

// Sites provides this file locally, but it is intentionally not committed to
// GitHub because it contains an internal Sites project identifier. Cloudflare
// builds therefore use an empty binding configuration.
const hostingConfigPath = resolve('.openai', 'hosting.json');
const hasHostingConfig = existsSync(hostingConfigPath);
const hostingConfig: HostingConfig = hasHostingConfig
  ? (JSON.parse(readFileSync(hostingConfigPath, 'utf8')) as HostingConfig)
  : {};

const { d1 = null, r2 = null } = hostingConfig;

const publicAssets = [
  'logo-implementando-prevencion.webp',
  'logo-imprev.webp',
  'og.jpg',
];

function selectedPublicAssets() {
  return {
    name: 'selected-public-assets',
    apply: 'build' as const,
    buildStart() {
      for (const fileName of publicAssets) {
        this.emitFile({
          type: 'asset',
          fileName,
          source: readFileSync(resolve('public', fileName)),
        });
      }
    },
  };
}

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === 'seatbelt';

const localBindingConfig = {
  main: 'vinext/server/app-router-entry',
  compatibility_flags: ['nodejs_compat'],
  d1_databases: d1
    ? [
        {
          binding: d1,
          database_name: 'site-creator-d1',
          database_id: SITE_CREATOR_PLACEHOLDER_DATABASE_ID,
        },
      ]
    : [],
  r2_buckets: r2
    ? [
        {
          binding: r2,
          bucket_name: 'site-creator-r2',
        },
      ]
    : [],
};

export default defineConfig(async () => {
  // Keep Wrangler and Miniflare state project-local. These are non-secret tool
  // settings; application environment belongs in ignored `.env*` files.
  process.env.WRANGLER_WRITE_LOGS ??= 'false';
  process.env.WRANGLER_LOG_PATH ??= '.wrangler/logs';
  process.env.MINIFLARE_REGISTRY_PATH ??= '.wrangler/registry';

  // Wrangler snapshots its log path while the Cloudflare plugin is imported.
  const { cloudflare } = await import('@cloudflare/vite-plugin');

  return {
    css: { postcss: { plugins: [tailwindcss()] } },
    build: { copyPublicDir: false },
    server: isCodexSeatbeltSandbox
      ? { watch: { useFsEvents: false, usePolling: true } }
      : undefined,
    plugins: [
      vinext(),
      ...(hasHostingConfig ? [sites()] : []),
      selectedPublicAssets(),
      cloudflare({
        viteEnvironment: { name: 'rsc', childEnvironments: ['ssr'] },
        config: localBindingConfig,
      }),
    ],
  };
});
