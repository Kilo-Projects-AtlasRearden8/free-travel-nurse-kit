#!/usr/bin/env node
// Test script for free-travel-nurse-kit
// Validates: HTML structure, markdown files exist, no placeholder content

const fs = require('fs');
const path = require('path');

const REQUIRED_FILES = [
  'index.html',
  'license-tracker.md',
  'housing-checklist.md',
  'contract-review.md',
  'tax-home.md',
  'packing-list.md',
  'README.md',
  'LICENSE'
];

const HTML_REQUIRED_SECTIONS = [
  'id="licenses"',
  'id="housing"',
  'id="contract"',
  'id="taxhome"',
  'id="packing"'
];

const MARKDOWN_MIN_WORDS = 300;

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`);
    passed++;
  } else {
    console.log(`  ✗ ${message}`);
    failed++;
  }
}

console.log('Running tests...\n');

// 1. Check all required files exist
console.log('1. Required files:');
REQUIRED_FILES.forEach(file => {
  const exists = fs.existsSync(path.join(__dirname, file));
  assert(exists, `${file} exists`);
});

// 2. Validate HTML structure
console.log('\n2. HTML structure:');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
assert(html.includes('<!DOCTYPE html>'), 'Valid HTML5 doctype');
assert(html.includes('<title>Free Travel Nurse Kit'), 'Title present');
assert(html.includes('Asdale Dynamics, LLC'), 'Credit present in HTML');
HTML_REQUIRED_SECTIONS.forEach(section => {
  assert(html.includes(section), `Section ${section} present`);
});
assert(html.includes('localStorage'), 'localStorage save/load implemented');
assert(html.includes('print'), 'Print functionality present');

// 3. Validate markdown files have substantial content
console.log('\n3. Markdown content:');
['license-tracker.md', 'housing-checklist.md', 'contract-review.md', 'tax-home.md', 'packing-list.md'].forEach(file => {
  const content = fs.readFileSync(path.join(__dirname, file), 'utf8');
  const wordCount = content.split(/\s+/).length;
  assert(wordCount >= MARKDOWN_MIN_WORDS, `${file} has ${wordCount} words (>=${MARKDOWN_MIN_WORDS})`);
  assert(content.includes('☐') || content.includes('[ ]'), `${file} has checkboxes`);
});

// 4. Validate README has Usage section
console.log('\n4. README:');
const readme = fs.readFileSync(path.join(__dirname, 'README.md'), 'utf8');
assert(readme.includes('## Usage'), 'Usage section present');
assert(readme.includes('open index.html') || readme.includes('start index.html'), 'Usage has open commands');
assert(readme.includes('Asdale Dynamics, LLC'), 'Credit in README');

// 5. Validate LICENSE
console.log('\n5. LICENSE:');
const license = fs.readFileSync(path.join(__dirname, 'LICENSE'), 'utf8');
assert(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'Correct copyright line');
assert(license.includes('MIT License'), 'MIT license header');

// 6. No placeholder/TODO content
console.log('\n6. No placeholders:');
const allContent = REQUIRED_FILES.map(f => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n');
assert(!allContent.includes('TODO'), 'No TODO comments');
assert(!allContent.includes('FIXME'), 'No FIXME comments');
// Check for placeholder *text content* (not HTML placeholder attributes)
const visibleText = allContent.replace(/<[^>]*>/g, ' '); // Strip HTML tags
assert(!visibleText.toLowerCase().includes('placeholder'), 'No placeholder text in visible content');
assert(!visibleText.toLowerCase().includes('lorem ipsum'), 'No lorem ipsum');
assert(!visibleText.toLowerCase().includes('tk '), 'No TK markers');

// Summary
console.log(`\n--- Results: ${passed} passed, ${failed} failed ---`);
if (failed > 0) {
  process.exit(1);
} else {
  console.log('All tests passed!');
}