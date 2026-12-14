// Shared eligibility for reading controls, footer and completion denominator.
const excluded = new Set(['index','introduction','learn','resources','docs','quality-assurance','gitpractice-roadmap','advanced-curriculum','contributing','security','code_of_conduct','discoverability','agents']);

/**
 * Determine whether a documentation route participates in lesson progress.
 * @param {string} id - Route identifier, optionally surrounded by slashes.
 * @returns {boolean} True for nonempty routes outside the excluded pages and resource subtree.
 */
export function isLessonRoute(id) {
  const route = id.replace(/^\/+|\/+$/g, '');
  return Boolean(route) && !excluded.has(route) && !route.startsWith('resources/') && !/(?:^|\/)(?:404(?:\.html)?|playground)$/.test(route);
}

/**
 * Determine lesson eligibility for a published pathname under the configured base.
 * @param {string} pathname - URL pathname, excluding query and fragment.
 * @param {string} base - Site base path, with or without a trailing slash.
 * @returns {boolean} False for paths outside the base or excluded lesson routes.
 */
export function isLessonPath(pathname, base) {
  const prefix = base.replace(/\/?$/, '/');
  return pathname.startsWith(prefix) && isLessonRoute(pathname.slice(prefix.length));
}
