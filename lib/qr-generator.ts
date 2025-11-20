import QRCode from 'qrcode'

/**
 * Génère un QR code au format SVG (string) pour les données fournies.
 * Retourne la chaîne SVG (pas une URL vers une image).
 *
 * Exemple d'utilisation:
 * const svg = await generateQRCodeSVG('https://example.com')
 */
export async function generateQRCodeSVG(data: string, size = 200): Promise<string> {
  // options: width/height are utilisées pour le viewBox et le rendu du SVG
  const options: QRCode.QRCodeToStringOptions = {
    type: 'svg',
    width: size,
    margin: 1,
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
  }

  return QRCode.toString(data, options)
}

/**
 * Retourne un data URI pour le SVG du QR (pratique pour <img src="data:..." />)
 */
export async function generateQRCodeDataURI(data: string, size = 200): Promise<string> {
  const svg = await generateQRCodeSVG(data, size)
  const encoded = encodeURIComponent(svg)
  return `data:image/svg+xml;utf8,${encoded}`
}

/**
 * Génère les données encodées pour un produit (format JSON).
 */
export function generateProductQRData(productId: string, productName: string, category: string): string {
  return JSON.stringify({
    id: productId,
    name: productName,
    category,
    timestamp: new Date().toISOString(),
    // url relative au déploiement, s'il est exécuté côté serveur la valeur de window est vide
    url: typeof window !== 'undefined' ? `${window.location.origin}/dashboard/traceability?product=${productId}` : `/dashboard/traceability?product=${productId}`,
  })
}
