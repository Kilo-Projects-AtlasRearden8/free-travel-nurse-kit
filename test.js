#!/usr/bin/env node
// Test script for free-travel-nurse-kit
// Validates: HTML structure, markdown files exist, no placeholder content, IDs for persistence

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

// Critical form fields that must have IDs for localStorage persistence
const HTML_REQUIRED_IDS = [
  // License tracker
  'license-1-state', 'license-1-number', 'license-1-type', 'license-1-status', 'license-1-issue', 'license-1-exp', 'license-1-compact', 'license-1-portal', 'license-1-notes',
  'license-2-state', 'license-3-state', 'license-4-state',
  'cert-1-name', 'cert-1-provider', 'cert-1-number', 'cert-1-issue', 'cert-1-exp', 'cert-1-ceus', 'cert-1-notes',
  'cert-2-name', 'cert-3-name',
  // Housing
  'housing-city', 'housing-dates', 'housing-stipend', 'housing-contact',
  'housing-a-address', 'housing-a-rent', 'housing-a-distance', 'housing-a-lease', 'housing-a-furnished', 'housing-a-parking', 'housing-a-laundry', 'housing-a-pet', 'housing-a-safety', 'housing-a-mgmt', 'housing-a-total', 'housing-a-coverage',
  'housing-b-address', 'housing-b-rent', 'housing-c-address',
  // Contract
  'contract-agency', 'contract-recruiter', 'contract-facility', 'contract-unit', 'contract-start', 'contract-end', 'contract-weeks', 'contract-shift',
  'pay-base-rate', 'pay-base-hours', 'pay-base-weekly', 'pay-base-notes',
  'pay-housing-rate', 'pay-housing-weekly', 'pay-housing-notes',
  'pay-mie-rate', 'pay-mie-weekly', 'pay-mie-notes',
  'pay-travel-rate', 'pay-travel-weekly', 'pay-travel-notes',
  'pay-ot-rate', 'pay-ot-hours', 'pay-ot-weekly', 'pay-ot-notes',
  'pay-callback-rate', 'pay-callback-hours', 'pay-callback-weekly', 'pay-callback-notes',
  'pay-grand-total', 'contract-notes',
  // Tax home
  'taxhome-address', 'taxhome-city', 'taxhome-county', 'taxhome-ownership', 'taxhome-year',
  'taxhome-jan-rent', 'taxhome-jan-util', 'taxhome-jan-tax', 'taxhome-jan-ins', 'taxhome-jan-maint', 'taxhome-jan-travel', 'taxhome-jan-total',
  'taxhome-total-rent', 'taxhome-total-util', 'taxhome-total-tax', 'taxhome-total-ins', 'taxhome-total-maint', 'taxhome-total-travel', 'taxhome-grand-total',
  // Packing checklist items (sample)
  'p1', 'p2', 'pd1', 'pd2', 'pt1', 'pt2', 'pp1', 'pp2', 'pk1', 'pk2'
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
assert(html.includes('addLicenseRow'), 'Add license row function present');
assert(html.includes('addCertRow'), 'Add cert row function present');
assert(html.includes('saveData'), 'Save data function present');
assert(html.includes('loadData'), 'Load data function present');
assert(html.includes('clearData'), 'Clear data function present');

// 3. Validate critical IDs for persistence
console.log('\n3. HTML field IDs (for localStorage persistence):');
HTML_REQUIRED_IDS.forEach(id => {
  assert(html.includes(`id="${id}"`), `Field id="${id}" present`);
});

// 4. Validate markdown files have substantial content
console.log('\n4. Markdown content:');
['license-tracker.md', 'housing-checklist.md', 'contract-review.md', 'tax-home.md', 'packing-list.md'].forEach(file => {
  const content = fs.readFileSync(path.join(__dirname, file), 'utf8');
  const wordCount = content.split(/\s+/).length;
  assert(wordCount >= MARKDOWN_MIN_WORDS, `${file} has ${wordCount} words (>=${MARKDOWN_MIN_WORDS})`);
  assert(content.includes('☐') || content.includes('[ ]'), `${file} has checkboxes`);
  assert(content.includes('http'), `${file} has external links`);
});

// 5. Validate README has Usage section
console.log('\n5. README:');
const readme = fs.readFileSync(path.join(__dirname, 'README.md'), 'utf8');
assert(readme.includes('## Usage') || readme.includes('## Quick Start'), 'Usage/Quick Start section present');
assert(readme.includes('open index.html') || readme.includes('start index.html'), 'Usage has open commands');
assert(readme.includes('Asdale Dynamics, LLC'), 'Credit in README');
assert(readme.includes('MIT'), 'License mentioned in README');
assert(readme.length > 1000, 'README is substantial (>1000 chars)');

// 6. Validate LICENSE
console.log('\n6. LICENSE:');
const license = fs.readFileSync(path.join(__dirname, 'LICENSE'), 'utf8');
assert(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'Correct copyright line');
assert(license.includes('MIT License'), 'MIT license header');
assert(license.includes('Permission is hereby granted'), 'MIT permission text present');

// 7. No placeholder/TODO content
console.log('\n7. No placeholders:');
const allContent = REQUIRED_FILES.map(f => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n');
assert(!allContent.includes('TODO'), 'No TODO comments');
assert(!allContent.includes('FIXME'), 'No FIXME comments');
// Check for placeholder *text content* (not HTML placeholder attributes)
const visibleText = allContent.replace(/<[^>]*>/g, ' '); // Strip HTML tags
assert(!visibleText.toLowerCase().includes('placeholder'), 'No placeholder text in visible content');
assert(!visibleText.toLowerCase().includes('lorem ipsum'), 'No lorem ipsum');
assert(!visibleText.toLowerCase().includes('tk '), 'No TK markers');

// 8. HTML validity checks
console.log('\n8. HTML validity:');
assert(html.includes('<html lang="en">'), 'HTML lang attribute');
assert(html.includes('<meta charset="UTF-8">'), 'UTF-8 charset');
assert(html.includes('<meta name="viewport"'), 'Viewport meta tag');
assert(html.match(/<button[^>]*>Save Data Locally<\/button>/), 'Save button present');
assert(html.match(/<button[^>]*>Load Saved Data<\/button>/), 'Load button present');
assert(html.match(/<button[^>]*>Clear Form<\/button>/), 'Clear button present');
assert(html.match(/<button[^>]*>Print/), 'Print button present');

// Summary
console.log(`\n--- Results: ${passed} passed, ${failed} failed ---`);
if (failed > 0) {
  process.exit(1);
} else {
  console.log('All tests passed!');
}