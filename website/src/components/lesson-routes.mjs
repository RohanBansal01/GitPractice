// Shared eligibility for reading controls, footer and completion denominator.
const excluded = new Set(['index','introduction','learn','resources','docs','quality-assurance','gitpractice-roadmap','advanced-curriculum','contributing','security','code_of_conduct','discoverability','agents']);

/** Determine whether a normalized documentation route participates in lesson progress. */
export function isLessonRoute(id) {
  const route = id.replace(/^\/+|\/+$/g, '');
  return Boolean(route) && !excluded.has(route) && !route.startsWith('resources/') && !/(?:^|\/)(?:404(?:\.html)?|playground)$/.test(route);
}

/** Convert a published pathname to a lesson ID without hardcoding the Pages prefix. */
export function isLessonPath(pathname, base) {
  const prefix = base.replace(/\/?$/, '/');
  return pathname.startsWith(prefix) && isLessonRoute(pathname.slice(prefix.length));
}
