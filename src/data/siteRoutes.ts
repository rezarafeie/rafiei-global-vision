/** Where the redesigned site lives. Set to '' when it replaces the current one. */
const SITE_BASE = '/v2';

export const sitePath = (path: string) => (path === '/' ? SITE_BASE || '/' : `${SITE_BASE}${path}`);
