const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://getrydle.app').replace(/\/+$/, '')

export const links = {
  signUp: `${APP_URL}/signup`,
  logIn: `${APP_URL}/login`,
  terms: `${APP_URL}/terms`,
  privacy: `${APP_URL}/privacy`,
  support: 'support@getrydle.app',
}
