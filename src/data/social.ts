export type SocialNetwork = 'instagram' | 'linkedin' | 'telegram';

export const SOCIAL_LINKS: { network: SocialNetwork; handle: string; url: string }[] = [
  { network: 'instagram', handle: 'rafiei.co', url: 'https://www.instagram.com/rafiei.co' },
  { network: 'instagram', handle: 'rezarafeie', url: 'https://www.instagram.com/rezarafeie' },
  { network: 'instagram', handle: 'rafieiacademy.official', url: 'https://www.instagram.com/rafieiacademy.official' },
  { network: 'instagram', handle: 'aischool.official', url: 'https://www.instagram.com/aischool.official' },
  { network: 'linkedin', handle: 'rezarafeie', url: 'https://www.linkedin.com/in/rezarafeie' },
  { network: 'telegram', handle: 'rafeiecom', url: 'https://t.me/rafeiecom' },
];
