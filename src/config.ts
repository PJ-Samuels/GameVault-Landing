// Store links. Leave empty until the listings are live: the buttons then just
// point at the download section on the home page.
export const APP_STORE_URL = ''
export const GOOGLE_PLAY_URL = ''

// Every "get the app" call to action scrolls to the download section.
export const DOWNLOAD_ANCHOR = '/#download'

export const INSTAGRAM_URL = 'https://www.instagram.com/gamevault.app'

// Where "Request to join the Discord" popup submissions go. Set this to a form
// service endpoint (e.g. a free Formspree form: 'https://formspree.io/f/xxxxxxx')
// to receive requests by email without the visitor leaving the site. While it is
// empty, submitting opens the visitor's email app addressed to CONTACT_EMAIL.
export const DISCORD_REQUEST_ENDPOINT = ''

// Where Contact page messages go. Set this to a form service endpoint (e.g. a
// free Formspree form) to receive messages by email without the visitor leaving
// the site. While it is empty, sending opens the visitor's email app instead.
export const CONTACT_FORM_ENDPOINT = ''

// Official contact address, used on the policy pages and in the footer.
export const CONTACT_EMAIL = 'gamevaultapp.info@gmail.com'

// Playback speed of the app screen recording in the showcase (1 = original speed).
export const DEMO_PLAYBACK_RATE = 1

// Profile-page screenshot shown next to the mission text. Drop the image in
// public/media/ and set the path, e.g. '/media/profile-ratings.png'.
export const PROFILE_SCREENSHOT: string | null = '/media/profile-ratings.jpg'

/**
 * Prefixes a site path ('/media/x.png', '/#download') with the base folder the site is
 * served from, so it still works at pj-samuels.github.io/GameVault-Landing/.
 * Use it for plain src/href attributes; router <Link>s add the base on their own.
 */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')
