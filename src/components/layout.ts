/**
 * Shared HTML layout wrapper for all pages.
 * Includes meta tags, fonts, CSS, SEO, and JSON-LD.
 */

interface LayoutOptions {
  title: string
  description: string
  canonicalPath?: string
  bodyContent: string
  additionalCss?: string
  additionalScripts?: string
}

export function renderLayout(options: LayoutOptions): string {
  const {
    title,
    description,
    canonicalPath = '/',
    bodyContent,
    additionalCss = '',
    additionalScripts = '',
  } = options

  const baseUrl = 'https://thecursedbunnies.com'
  const canonicalUrl = `${baseUrl}${canonicalPath}`

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${baseUrl}/static/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="pt_BR">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${baseUrl}/static/og-image.jpg">

  <!-- SEO -->
  <link rel="canonical" href="${canonicalUrl}">
  <meta name="theme-color" content="#0a0014">
  <link rel="icon" type="image/png" href="/static/favicon.png">

  <!-- Fonts (single load, display swap) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;600;700&family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=UnifrakturMaguntia&family=Josefin+Sans:wght@300;400;600&display=swap" rel="stylesheet">

  <!-- CSS (modular) -->
  <link rel="stylesheet" href="/static/css/global.css">
  <link rel="stylesheet" href="/static/css/components.css">
  <link rel="stylesheet" href="/static/css/animations.css">
  <link rel="stylesheet" href="/static/css/responsive.css">
  ${additionalCss}

  <!-- JSON-LD Structured Data -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "The Cursed Bunnies",
    "url": "${baseUrl}",
    "logo": "${baseUrl}/static/tcb-logo.png",
    "description": "${description}",
    "foundingDate": "2024",
    "sameAs": []
  }
  </script>
</head>
<body>
${bodyContent}
${additionalScripts}
</body>
</html>`
}
