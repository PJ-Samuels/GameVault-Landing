// Store links. Leave empty until the listings are live: the buttons then just
// point at the download section on the home page.
export const APP_STORE_URL = 'https://apps.apple.com/app/gamevault-rank-your-games/id6831722624'
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.gamevaultapp.gamevaultapp'

// Every "get the app" call to action scrolls to the download section.
export const DOWNLOAD_ANCHOR = '/#download'

export const INSTAGRAM_URL = 'https://www.instagram.com/gamevault.app'

// Web app URL of the Google Apps Script in apps-script/Code.gs. The Contact page
// and the "Request to join the Discord" popup send to it, and it emails each one
// to CONTACT_EMAIL. While it is empty, sending opens the visitor's email app instead.
export const FORM_ENDPOINT =
  'https://script.google.com/macros/s/AKfycby1IDE6neV-s9GQ_0pwC50HXcTjnd5X1Zjo-2fLxGWqgq3Ef7ETU16bTpuxGbwdqg4M/exec'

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
