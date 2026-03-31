/**
 * Global MACRO constants that are normally injected at build time by Bun's bundler.
 */

// @ts-ignore - MACRO is a build-time global
globalThis.MACRO = {
  VERSION: '0.0.1-local',
  BUILD_TIME: new Date().toISOString(),
  VERSION_CHANGELOG: '',
  PACKAGE_URL: 'https://claude.ai/code',
  NATIVE_PACKAGE_URL: '',
  FEEDBACK_CHANNEL: 'https://anthropic.com/claude-code-feedback',
  ISSUES_EXPLAINER: 'https://github.com/anthropics/claude-code/issues',
};
