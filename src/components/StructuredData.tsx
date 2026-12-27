import { links, SITE_URL } from '../lib/links'

// Tells search engines what Rydle is. Only state what the page also says.
const data = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Rydle',
      url: SITE_URL,
      logo: `${SITE_URL}/apple-icon.png`,
      email: links.support,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Rydle',
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Rydle',
      url: SITE_URL,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description:
        'Delivery management software for businesses with their own riders: assign orders, follow riders live and give customers a tracking link.',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
