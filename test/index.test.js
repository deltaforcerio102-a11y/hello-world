/**
 * Test: HTML validation for index.html
 * Verifies US-003 acceptance criteria
 * Tests that the HTML page is valid and contains expected content
 */

const fs = require('fs');
const path = require('path');
const { test } = require('node:test');
const assert = require('node:assert');
const { execSync } = require('child_process');

const projectRoot = path.join(__dirname, '..');
const indexPath = path.join(projectRoot, 'index.html');

test('AC2: index.html file exists and is readable', () => {
  assert.ok(fs.existsSync(indexPath), 'index.html should exist in project root');
  
  // Verify file is readable
  try {
    fs.accessSync(indexPath, fs.constants.R_OK);
    assert.ok(true, 'index.html is readable');
  } catch (error) {
    assert.fail('index.html is not readable: ' + error.message);
  }
});

test('AC3: HTML contains required HTML5 doctype', () => {
  const content = fs.readFileSync(indexPath, 'utf8');
  assert.ok(
    content.trim().startsWith('<!DOCTYPE html>'),
    'File should start with HTML5 doctype declaration'
  );
});

test('AC4: Title tag contains "Hello World"', () => {
  const content = fs.readFileSync(indexPath, 'utf8');
  const titleMatch = content.match(/<title>(.*?)<\/title>/);
  assert.ok(titleMatch, 'HTML should contain a <title> element');
  assert.ok(
    titleMatch[1].includes('Hello World'),
    'Title should contain "Hello World"'
  );
});

test('AC5: H1 element contains "Hello World"', () => {
  const content = fs.readFileSync(indexPath, 'utf8');
  const h1Match = content.match(/<h1>(.*?)<\/h1>/);
  assert.ok(h1Match, 'HTML should contain an <h1> element');
  assert.ok(
    h1Match[1].includes('Hello World'),
    'H1 should contain "Hello World"'
  );
});

test('AC7/AC8: HTML validation passes (html-validate)', () => {
  try {
    execSync('npx html-validate index.html', { 
      cwd: projectRoot, 
      stdio: 'pipe' 
    });
    assert.ok(true, 'HTML validation passed with html-validate');
  } catch (error) {
    assert.fail('HTML validation failed: ' + error.stdout.toString());
  }
});
