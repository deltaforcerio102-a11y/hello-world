/**
 * Test: HTML page validation
 * Verifies US-002 acceptance criteria
 */

const fs = require('fs');
const path = require('path');
const { test } = require('node:test');
const assert = require('node:assert');
const { execSync } = require('child_process');

const projectRoot = __dirname;
const indexPath = path.join(projectRoot, 'index.html');

test('AC1: index.html file exists in project root', () => {
  assert.ok(fs.existsSync(indexPath), 'index.html should exist in project root');
});

test('AC2: File contains valid HTML5 doctype', () => {
  const content = fs.readFileSync(indexPath, 'utf8');
  assert.ok(content.trim().startsWith('<!DOCTYPE html>'), 'File should start with HTML5 doctype');
});

test('AC3: Page title is "Hello World"', () => {
  const content = fs.readFileSync(indexPath, 'utf8');
  const titleMatch = content.match(/<title>(.*?)<\/title>/);
  assert.ok(titleMatch, 'HTML should contain a title element');
  assert.strictEqual(titleMatch[1], 'Hello World', 'Title should be exactly "Hello World"');
});

test('AC4: Page body contains h1 element with text "Hello World"', () => {
  const content = fs.readFileSync(indexPath, 'utf8');
  const h1Match = content.match(/<h1>(.*?)<\/h1>/);
  assert.ok(h1Match, 'HTML should contain an h1 element');
  assert.strictEqual(h1Match[1], 'Hello World', 'H1 text should be exactly "Hello World"');
});

test('AC5: HTML passes html-validate', () => {
  try {
    execSync('npx html-validate index.html', { cwd: projectRoot, stdio: 'pipe' });
    assert.ok(true, 'HTML validation passed');
  } catch (error) {
    assert.fail('HTML validation failed: ' + error.stdout.toString());
  }
});
