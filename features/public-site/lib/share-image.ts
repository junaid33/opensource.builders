// Next.js replaces the whole openGraph/twitter object when a page sets its
// own, which drops the site share image. Pages spread these in to keep it.
const alt = 'Open Source Builders — Find open source alternatives to the software you use every day.';

export const ogImages = [{ url: '/opengraph-image.png', width: 1200, height: 630, alt }];
export const twitterImages = [{ url: '/twitter-image.png', width: 1200, height: 630, alt }];
