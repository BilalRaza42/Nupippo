// ─────────────────────────────────────────────────────────────
//  EDIT YOUR CONTENT HERE – most text on the site lives in this file
// ─────────────────────────────────────────────────────────────

export const SITE = {
  appName: "NuPippo",
  company: "NUBIT SOFTWARE (PVT) LTD.",
  tagline: "Little learners, big smiles.",
  intro:
    "NuPippo is a playful learning app that helps toddlers explore letters, numbers, colors and more – made with care for little hands and curious minds.",
  // email: "nubitsoft.com", // TODO: put your real contact email
};

// TODO: paste your Google Play link here
export const PLAY_STORE_URL = '#'

// TODO: paste your feedback API endpoint here (leave empty to just simulate sending)
export const FEEDBACK_API_URL = ''

// Features shown on the home page. tone: blue | sun | leaf | pink
export const FEATURES = [
 
  { icon: '🚂', title: 'Toys & Play', text: 'Play along with fun toys and happy little games.', tone: 'leaf' },
  { icon: '🎨', title: 'Colors & Shapes', text: 'Spot colors and shapes in bright, cheerful scenes.', tone: 'pink' },
  { icon: '🐻', title: 'Animals & Sounds', text: 'Meet animal friends and learn what they say.', tone: 'blue' },
  { icon: '📖', title: 'Stories & Rhymes', text: 'Short, cozy stories and rhymes for bedtime or playtime.', tone: 'sun' },
  // { icon: '🧸', title: 'Gentle Play', text: 'Soft pace, big buttons and no rush – just joyful learning.', tone: 'leaf' },
]

export const ABOUT = {
  heading: 'Made with love by NUBIT SOFTWARE',
  text:
    'NUBIT SOFTWARE (PVT) LTD. builds friendly apps that make learning feel like play. NuPippo was created to give toddlers a happy first step into learning, and to give parents an app they can trust.',
  forKids: ['Bright colors and big, easy buttons', 'Fun sounds and playful animations', 'Learning through games, not lessons'],
  forParents: ['Simple and easy to use', 'Gentle, age-friendly content', 'Helps build early learning habits'],
}

// App screenshots for the Get App page.
// 1) Put images in src/assets/  2) import them at the top of this file, e.g.
//    import shot1 from './assets/screen1.png'
// 3) set src: shot1   (leave src: null to show a placeholder)
export const SCREENSHOTS = [
  { src: null, caption: 'Learn the alphabet' },
  { src: null, caption: 'Count with friends' },
  { src: null, caption: 'Play and explore' },
]
