/**
 * About-the-dev configuration for the landing page.
 * Single source of truth — edit here to update the landing page.
 */

export interface DevInfo {
  name: string;
  tagline: string;
  blurb: string;
  /** Your portfolio URL. Leave empty to hide the button. */
  portfolioUrl: string;
  /** Social links, e.g. { label: 'GitHub', url: 'https://github.com/you' }. */
  socials: { label: string; url: string }[];
}

export const DEV_INFO: DevInfo = {
  name: 'Sagar',
  tagline: 'Independent developer — I build fast, privacy-first web tools.',
  blurb:
    "Hi, I'm Sagar. Flash is a side project: a clean take on sending files directly between devices, without handing them to anyone's cloud. Everything is encrypted in your browser and streamed peer-to-peer.",
  portfolioUrl: '',
  socials: [],
};
