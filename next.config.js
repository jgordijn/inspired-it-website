const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

function hashBuildInputs() {
  const hash = crypto.createHash('sha256');

  const updateWithFile = (filePath) => {
    if (!fs.existsSync(filePath)) return;
    const rel = path.relative(process.cwd(), filePath).split(path.sep).join('/');
    hash.update(rel + '\0');
    hash.update(fs.readFileSync(filePath));
    hash.update('\0');
  };

  const walkDir = (dir) => {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walkDir(fullPath);
      } else if (entry.isFile()) {
        updateWithFile(fullPath);
      }
    }
  };

  walkDir(path.join(process.cwd(), 'src'));
  for (const file of [
    'package-lock.json',
    'next.config.js',
    'tailwind.config.ts',
    'postcss.config.js',
    'tsconfig.json',
    '.env.production.local',
  ]) {
    updateWithFile(path.join(process.cwd(), file));
  }

  for (const envKey of [
    'BASE_URL',
    'NEXT_PUBLIC_GA_ID',
    'NEXT_PUBLIC_GOATCOUNTER_URL',
    'SHOW_DRAFTS',
  ]) {
    hash.update(`${envKey}=${process.env[envKey] || ''}\0`);
  }

  return hash.digest('hex').slice(0, 16);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  pageExtensions: ['ts', 'tsx'],
  reactStrictMode: true,
  trailingSlash: true,
  generateBuildId: async () => hashBuildInputs(),
};

module.exports = nextConfig;
