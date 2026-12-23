# Modernization audit

## Completed

- Replaced Microbundle and TAP with Vite library builds and Vitest. Preserved
  `main`, `module`, and `unpkg` paths, direct CommonJS function export, UMD
  browser global, array replacement, and defaults behavior for own defined keys.
- Replaced the legacy shared ESLint configuration with ESLint 10 flat config.
  `aug` has no runtime dependencies, and no First & Third library release is
  required first. Related Relay library updates do not block this package.
- Refreshed npm's lockfile and transitive dependencies. Baseline npm audit
  reported 100 vulnerabilities (3 low, 54 moderate, 35 high, 8 critical);
  the updated development and production trees report zero as of this change.
- Added regression coverage for null property values, own-key defaults filtering,
  inherited source properties, `__proto__` data keys, and empty calls. The null,
  defaults-inheritance, and result-prototype regressions failed before the fixes.
- Updated CI to npm, pinned action revisions, least-privilege permissions,
  pull-request checks, and Node 22/24/26. Removed unpinned release actions.

## Intentional behavior corrections

Null property values no longer cause recursive merge errors. Defaults mode no
longer accepts inherited keys such as `constructor` or `toString` unless those
are explicitly defined on the defaults object. Own `__proto__` properties are
copied as data, never invoked as prototype setters. These corrections should be
called out in release notes. No package version or release tag is changed here.

## Suggested future work (not implemented)

1. Define cycle handling and input validation. Two cyclic values under the same
   key recurse until stack exhaustion; top-level null/undefined inputs throw in
   `Object.keys`. Decide whether to reject these with a useful error or support
   them. Do not silently change semantics during a tooling update.
2. Define cloning and special-object semantics. Unmerged nested objects and
   arrays retain references. Colliding Date/Map instances are treated as generic
   enumerable objects, not as typed values. Document a plain-object-only contract
   or implement richer behavior in a separately reviewed release.
3. Add TypeScript declarations and a conditional exports map in a separate
   compatibility-focused change. Keep the existing deep-import paths working
   and test Node ESM/CommonJS plus bundler resolution before tightening exports.

The bundle target stays ES2015. This is not a new browser-support guarantee;
no interactive UI exists in this package. UMD global behavior is tested in an
isolated JavaScript context rather than by a browser UI test.
