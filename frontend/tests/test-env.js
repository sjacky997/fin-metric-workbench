/* Minimal browser stubs for the zero-dependency test runner. */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const FRONTEND_ROOT = path.resolve(__dirname, '..');

function setup(scripts) {
  global.window = global;
  delete global.FM;
  delete global.FM_CONFIG;

  global.document = {
    readyState: 'complete',
    documentElement: { lang: 'zh-Hant' },
    body: { getAttribute: () => null },
    querySelectorAll: () => [],
    querySelector: () => null,
    addEventListener: () => {},
    dispatchEvent: () => {}
  };
  global.location = { search: '', pathname: '/index.html', hash: '' };
  global.history = { replaceState: () => {} };
  global.localStorage = {
    _store: {},
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(this._store, key) ? this._store[key] : null;
    },
    setItem(key, value) {
      this._store[key] = String(value);
    }
  };
  global.CustomEvent = function CustomEvent(name, init) {
    this.type = name;
    this.detail = init && init.detail;
  };

  scripts.forEach((file) => {
    const full = path.join(FRONTEND_ROOT, file);
    const code = fs.readFileSync(full, 'utf8');
    vm.runInThisContext(code, { filename: file });
  });

  return global.FM;
}

function createHarness() {
  let passed = 0;
  let failed = 0;

  function check(name, fn) {
    try {
      const result = fn();
      if (result && typeof result.then === 'function') {
        throw new Error('Async checks need checkAsync.');
      }
      passed += 1;
      console.log('  ok  ' + name);
    } catch (error) {
      failed += 1;
      console.error('  FAIL ' + name);
      console.error('       ' + String(error && error.stack ? error.stack : error).split('\n').join('\n       '));
    }
  }

  function done(label) {
    console.log('');
    console.log(label + ': ' + passed + ' passed, ' + failed + ' failed');
    if (failed) {
      process.exitCode = 1;
    }
  }

  return { check, done };
}

module.exports = { setup, createHarness };
