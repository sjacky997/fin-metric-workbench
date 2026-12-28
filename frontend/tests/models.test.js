/*
 * Quantitative model library tests. Run with: node tests/models.test.js
 */
'use strict';

const assert = require('assert');
const { setup, createHarness } = require('./test-env');

const FM = setup(['js/data/fallback.js', 'js/data/models.js']);
const { check, done } = createHarness();
const models = global.FM_MODELS;

console.log('models');

check('loads the 23 quantitative models in order', () => {
  assert.strictEqual(models.length, 23);
  assert.deepStrictEqual(models.slice(0, 5).map((item) => item.id), [
    'model-morningstar-quantitative-economic-moat',
    'model-sp-economic-moat-index',
    'model-guolian-competitive-barrier-framework',
    'model-porter-five-forces-quantitative',
    'model-moat-long-term-quality-label'
  ]);
  assert.strictEqual(models[5].id, 'model-valuation-pb-roe-residual');
  assert.strictEqual(models[22].id, 'model-abnormal-earnings-growth-model');
  assert.ok(!models.some((item) => item.id === 'model-quality-accruals-ratio'));
});

check('uses Chinese names in the Chinese model library', () => {
  assert.match(models[0].name_zh, /Morningstar 量化/);
  assert.match(models[1].name_zh, /S&P 經濟/);
});

check('every model includes pseudocode and GitHub references', () => {
  models.forEach((item) => {
    assert.ok(item.algorithm_zh && item.algorithm_en, item.id + ' missing pseudocode');
    assert.ok((item.references || []).some((ref) => /github\.com/.test(ref.url)), item.id + ' missing GitHub reference');
  });
});

check('every model has bilingual summaries and references', () => {
  models.forEach((item) => {
    ['name_zh', 'name_en', 'provider_zh', 'provider_en', 'output_zh', 'output_en', 'summary_zh', 'summary_en', 'methodology_zh', 'methodology_en', 'algorithm_zh', 'algorithm_en', 'training_label_zh', 'training_label_en'].forEach((field) => {
      assert.ok(item[field], item.id + ' missing ' + field);
    });
    assert.ok(Array.isArray(item.dimensions) && item.dimensions.length >= 3, item.id + ' needs dimensions');
    assert.ok(Array.isArray(item.references) && item.references.length, item.id + ' needs references');
  });
});

check('the moat-label model requires training-time labels', () => {
  const item = models.find((entry) => entry.id === 'model-moat-long-term-quality-label');
  assert.match(item.summary_zh, /訓練時/);
  assert.match(item.training_label_zh, /訓練時/);
  assert.match(item.training_label_zh, /事後/);
});

check('related indicator links resolve to the catalogue', () => {
  const ids = new Set(global.FM_FALLBACK_DATA.indicators.map((item) => item.id));
  models.forEach((item) => {
    (item.related_indicators || []).forEach((id) => {
      assert.ok(ids.has(id), item.id + ' links unknown indicator ' + id);
    });
  });
});

done('models');
