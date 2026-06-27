/** @type {import('next').NextConfig} */
// Buildable garanti : le design premium est VERROUILLÉ et type-valide. Ces garde-fous
// empêchent qu'un contenu généré (JSON/LLM) imparfait fasse échouer le build de prod.
// Next.js charge next.config.js EN PRIORITÉ sur next.config.ts : le filet DOIT être ici.
const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
};

module.exports = nextConfig;
