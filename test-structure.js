/**
 * Test: Project structure validation
 * Verifies US-001 acceptance criteria
 */

const fs = require('fs');
const path = require('path');
const { test } = require('node:test');
const assert = require('node:assert');

const projectRoot = __dirname;

test('AC1: Project directory exists', () => {
  assert.ok(fs.existsSync(projectRoot), 'Project directory should exist');
});

test('AC2: package.json exists with required fields', () => {
  const packagePath = path.join(projectRoot, 'package.json');
  assert.ok(fs.existsSync(packagePath), 'package.json should exist');
  
  const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
  assert.ok(pkg.name, 'package.json should have name field');
  assert.ok(pkg.version, 'package.json should have version field');
  assert.ok(pkg.scripts.test, 'package.json should have test script');
});

test('AC3: README.md exists and describes the project', () => {
  const readmePath = path.join(projectRoot, 'README.md');
  assert.ok(fs.existsSync(readmePath), 'README.md should exist');
  
  const content = fs.readFileSync(readmePath, 'utf8');
  assert.ok(content.length > 50, 'README.md should have meaningful content');
  assert.ok(content.toLowerCase().includes('hello world'), 'README.md should describe the project');
});

test('AC4: .gitignore exists and excludes node_modules', () => {
  const gitignorePath = path.join(projectRoot, '.gitignore');
  assert.ok(fs.existsSync(gitignorePath), '.gitignore should exist');
  
  const content = fs.readFileSync(gitignorePath, 'utf8');
  assert.ok(content.includes('node_modules'), '.gitignore should exclude node_modules');
});

test('AC5: node_modules exists (npm install completed)', () => {
  const nodeModulesPath = path.join(projectRoot, 'node_modules');
  assert.ok(fs.existsSync(nodeModulesPath), 'node_modules should exist after npm install');
});
