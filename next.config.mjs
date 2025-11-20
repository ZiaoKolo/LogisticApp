/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Silencer l'erreur lorsqu'un `webpack` config existe mais qu'aucune
  // configuration `turbopack` n'est fournie. Une configuration vide
  // indique explicitement qu'on ne fournit pas de réglages supplémentaires
  // pour Turbopack. Si vous souhaitez migrer vers Turbopack, supprimez
  // la clé `webpack` ou adaptez-la pour Turbopack.
  turbopack: {},
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Fallbacks pour les modules Node.js côté client
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: false,
        path: false,
        os: false,
        stream: false,
        http: false,
        https: false,
        zlib: false,
        util: false,
        buffer: false,
        events: false,
        node: false,
      }
    }
    return config
  },
}

export default nextConfig
