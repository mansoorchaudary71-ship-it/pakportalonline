import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveMovedSlug, stripLegacyPrefix } from './legacyPath';

test('stripLegacyPrefix strips "/PakPortalOnline/" and "/pakportalonline/" to "/"', () => {
  assert.equal(stripLegacyPrefix('/PakPortalOnline/'), '/');
  assert.equal(stripLegacyPrefix('/pakportalonline/'), '/');
  assert.equal(stripLegacyPrefix('/PAKPORTALONLINE/'), '/');
});

test('stripLegacyPrefix maps a bare "/PakPortalOnline" or "/pakportalonline" to "/"', () => {
  assert.equal(stripLegacyPrefix('/PakPortalOnline'), '/');
  assert.equal(stripLegacyPrefix('/pakportalonline'), '/');
});

test('stripLegacyPrefix keeps the subpath after the prefix', () => {
  assert.equal(stripLegacyPrefix('/PakPortalOnline/lesco-bill/'), '/lesco-bill/');
  assert.equal(stripLegacyPrefix('/pakportalonline/iesco-bill/'), '/iesco-bill/');
  assert.equal(stripLegacyPrefix('/PAKPORTALONLINE/tools/electricity-bill-calculator/'), '/tools/electricity-bill-calculator/');
});

test('stripLegacyPrefix returns null for paths without the prefix', () => {
  assert.equal(stripLegacyPrefix('/lesco-bill/'), null);
  assert.equal(stripLegacyPrefix('/'), null);
  assert.equal(stripLegacyPrefix('/guides/'), null);
});

test('stripLegacyPrefix returns null for lookalike prefixes', () => {
  assert.equal(stripLegacyPrefix('/PakPortalOnlineXYZ/'), null);
  assert.equal(stripLegacyPrefix('/pakportalonlinecom/'), null);
  assert.equal(stripLegacyPrefix('/pakportalonline-pak/'), null);
});

test('resolveMovedSlug maps the four old id-derived slugs to their real pages', () => {
  // Dec 2026 404 bug: navigation built /<id>-bill/ from the registry id,
  // but these four ids differ from their slugs. Old bookmarks/links to
  // the wrong slugs must redirect instead of 404ing.
  assert.equal(resolveMovedSlug('/ke-bill/'), '/k-electric-bill/');
  assert.equal(resolveMovedSlug('/wasa-fsd-bill/'), '/wasa-faisalabad-bill/');
  assert.equal(resolveMovedSlug('/wasa-rwp-bill/'), '/wasa-rawalpindi-bill/');
  assert.equal(resolveMovedSlug('/kwsc-bill/'), '/kwsc-karachi-bill/');
  // The trailing slash is optional.
  assert.equal(resolveMovedSlug('/ke-bill'), '/k-electric-bill/');
  assert.equal(resolveMovedSlug('/kwsc-bill'), '/kwsc-karachi-bill/');
});

test('resolveMovedSlug returns null for real pages and other paths', () => {
  assert.equal(resolveMovedSlug('/k-electric-bill/'), null);
  assert.equal(resolveMovedSlug('/lesco-bill/'), null);
  assert.equal(resolveMovedSlug('/'), null);
  assert.equal(resolveMovedSlug('/guides/'), null);
});
