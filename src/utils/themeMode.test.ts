import test from 'node:test';
import assert from 'node:assert/strict';
import { cycleThemeMode, parseStoredThemeMode, resolveTheme } from './themeMode';

test('parseStoredThemeMode defaults to system and preserves valid light/dark/system values', () => {
  assert.equal(parseStoredThemeMode(undefined), 'system');
  assert.equal(parseStoredThemeMode(null), 'system');
  assert.equal(parseStoredThemeMode('invalid'), 'system');
  assert.equal(parseStoredThemeMode('system'), 'system');
  assert.equal(parseStoredThemeMode('light'), 'light');
  assert.equal(parseStoredThemeMode('dark'), 'dark');
});

test('resolveTheme follows OS preference in system mode and respects manual overrides', () => {
  assert.equal(resolveTheme('system', true), 'dark');
  assert.equal(resolveTheme('system', false), 'light');
  assert.equal(resolveTheme('dark', false), 'dark');
  assert.equal(resolveTheme('light', true), 'light');
});

test('cycleThemeMode rotates cleanly through system -> dark -> light -> system', () => {
  assert.equal(cycleThemeMode('system'), 'dark');
  assert.equal(cycleThemeMode('dark'), 'light');
  assert.equal(cycleThemeMode('light'), 'system');
});
