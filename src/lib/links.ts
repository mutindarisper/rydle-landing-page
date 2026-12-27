const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://getrydle.app').replace(/\/+$/, '')

export const links = {
  signUp: `${APP_URL}/signup`,
  terms: `${APP_URL}/terms`,
  privacy: `${APP_URL}/privacy`,
  support: 'support@getrydle.app',
}

/** Where this page itself lives. The app is on another domain, above. */
export const SITE_URL = 'https://getrydle.com'

/** The same offer for different countries. Every page listed here names them all. */
export const languageAlternates = {
  'x-default': SITE_URL,
  'en-KE': `${SITE_URL}/kenya`,
}
