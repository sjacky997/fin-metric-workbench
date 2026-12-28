/*
 * Formula, formatting, validation, and result-panel tests.
 * Run with: node tests/calculator.test.js
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { setup, createHarness } = require('./test-env');

const FM = setup([
  'js/config/feature-flags.js',
  'js/config/navigation.js',
  'js/config/indicator-types.js',
  'js/config/sectors.js',
  'js/data/fallback.js',
  'js/state.js',
  'js/utils/format.js',
  'js/utils/formula.js',
  'js/components/variable-form.js',
  'js/components/result-panel.js',
  'js/components/formula-view.js',
  'js/components/indicator-diagram.js'
]);

const { check, done } = createHarness();
const formula = FM.utils.formula;
const format = FM.utils.format;
const indicators = global.FM_FALLBACK_DATA.indicators;

console.log('calculator');

check('evaluates a plain arithmetic expression', () => {
  const value = formula.evaluateExpression('((current_index / base_index) - 1) * 100', {
    current_index: 103.5,
    base_index: 100
  });
  assert.strictEqual(Number(value.toFixed(6)), 3.5);
});

check('supports the whitelisted functions and unary minus', () => {
  assert.strictEqual(formula.evaluateExpression('max(0, sqrt(9) + pow(2, 2) - -1)'), 8);
  assert.strictEqual(formula.evaluateExpression('round(1.2345, 2)'), 1.23);
  assert.strictEqual(formula.evaluateExpression('min(4, 2, 8)'), 2);
  assert.strictEqual(formula.evaluateExpression('gt(2, 1) + lt(1, 2)'), 2);
  assert.strictEqual(formula.evaluateExpression('gte(3, 2) + lte(3, 2)'), 1);
});

check('formula display includes the output symbol and equals sign', () => {
  const html = FM.components.formulaView.renderHtml({
    abbr: 'GDP',
    title_en: 'GDP · Gross domestic product',
    formula: { expression: 'a + b' }
  }, { accounting: false });
  assert.match(html, /GDP = a \+ b/);
  assert.match(html, /data-copy-text="GDP = a \+ b"/);
});

check('rejects division by zero and unknown names', () => {
  assert.strictEqual(formula.validateExpression('a / 0').valid, false);
  assert.strictEqual(formula.validateExpression('danger(a)').valid, false);
  assert.strictEqual(formula.validateExpression('sqrt()').valid, false);
  assert.strictEqual(formula.validateExpression('a +').valid, false);
});

check('extracts variables in order and excludes functions', () => {
  assert.deepStrictEqual(
    formula.extractVariables('max(0, revenue - cogs) / revenue * 100'),
    ['revenue', 'cogs']
  );
});

check('builds substitution steps for display', () => {
  const steps = formula.buildSteps('(a / b) * 100', { a: 3, b: 4 }, { formula: '公式', substitute: '代入' });
  assert.strictEqual(steps.length, 2);
  assert.strictEqual(steps[0].label, '公式');
  assert.match(steps[1].text, /3[.,]00/);
  assert.match(steps[1].text, /4[.,]00/);
});

check('formats numbers, percentages, multiples, and currency', () => {
  assert.strictEqual(format.formatNumber(1234.5, 2, 'en'), '1,234.50');
  assert.strictEqual(format.formatPercent(3.5, 2, 'zh'), '3.50%');
  assert.strictEqual(format.formatTimes(2, 2, 'zh'), '2.00×');
  assert.strictEqual(format.formatCurrency(1234.5, 2, 'en', 'USD'), '$1,234.50');
});

check('validates required and numeric inputs', () => {
  const indicator = {
    id: 'test-indicator',
    inputs: [
      { key: 'a', label_zh: 'A', required: true },
      { key: 'b', label_zh: 'B', required: false }
    ]
  };
  const errors = FM.components.variableForm.validate(indicator, { a: '', b: 'not-a-number' });
  assert.ok(errors.a);
  assert.ok(errors.b);
  assert.deepStrictEqual(FM.components.variableForm.validate(indicator, { a: '1', b: '2' }), {});
});

check('renders a local-fallback result with source and working', () => {
  const indicator = {
    title_zh: 'ROE · 淨資產收益率',
    title_en: 'ROE · Return on equity',
    output: { unit: 'percent', precision: 2 },
    version: '1.0'
  };
  const html = FM.components.resultPanel.renderHtml({
    result: 20,
    unit: 'percent',
    source: 'local',
    formula_version: '1.0',
    steps: [{ label: '公式', text: '20.00%' }]
  }, indicator);
  assert.match(html, /20\.00%/);
  assert.match(html, /本地示例計算/);
  assert.match(html, /status-message is-info/);
  assert.match(html, /result-steps/);
});

check('renders an idle result prompt and an error message', () => {
  const indicator = { title_zh: '示例指標', title_en: 'Example', output: { unit: 'number', precision: 2 } };
  assert.match(FM.components.resultPanel.html.idle(indicator), /等待輸入/);
  assert.match(FM.components.resultPanel.html.error({ message: '除數不可為零' }, indicator), /status-message is-error/);
});

check('formula boxes use an English left-hand side for every indicator', () => {
  indicators.forEach((item) => {
    const html = FM.components.formulaView.renderHtml(item);
    const match = html.match(/<div class="formula-expression"[^>]*>([\s\S]*?)<\/div>/);
    assert.ok(match, item.id + ' has no formula box');
    assert.doesNotMatch(match[1], /[\u3400-\u9fff]/, item.id + ' formula box contains Chinese');
  });
});

check('every indicator formula validates and only uses declared inputs', () => {
  indicators.forEach((indicator) => {
    const expression = indicator.formula && indicator.formula.expression;
    assert.ok(expression, indicator.id + ' has no expression');
    const validation = formula.validateExpression(expression);
    assert.strictEqual(validation.valid, true, indicator.id + ': ' + validation.message);
    const declared = (indicator.inputs || []).map((input) => input.key);
    formula.extractVariables(expression).forEach((name) => {
      assert.ok(declared.indexOf(name) !== -1, indicator.id + ' uses undeclared input ' + name);
    });
  });
});

check('every indicator formula produces a finite result for sample inputs', () => {
  indicators.forEach((indicator) => {
    const sample = {};
    (indicator.inputs || []).forEach((input, index) => {
      sample[input.key] = index + 1;
    });
    const value = formula.evaluateExpression(indicator.formula.expression, sample);
    assert.ok(Number.isFinite(value), indicator.id + ' returned a non-finite result');
  });
});

check('explains formula factors and shows the 70-city historical data reference', () => {
  const item = indicators.find((indicator) => indicator.id === 'macro-70-city-new-home-price');
  const html = FM.components.formulaView.renderHtml(item);
  assert.match(html, /formula-variables/);
  assert.match(html, /current_index/);
  assert.match(html, /base_index/);
  assert.match(html, /New home price change/);
  assert.match(html, /70 個大中城市/);
  assert.match(html, /70 個大中城市當月新建商品住宅銷售價格指數/);
  assert.match(item.interpretation.data_zh, /2021 年 9 月/);
});

check('explains the API calculation source in the result panel', () => {
  const indicator = {
    title_zh: 'ROE · 淨資產收益率',
    title_en: 'ROE · Return on equity',
    output: { unit: 'percent', precision: 2 },
    version: '1.0'
  };
  const html = FM.components.resultPanel.renderHtml({
    result: 20,
    unit: 'percent',
    source: 'api',
    formula_version: '1.0',
    steps: []
  }, indicator);
  assert.match(html, /API 計算/);
  assert.match(html, /FastAPI 後端/);
});

check('renders explanatory diagrams for every technical indicator', () => {
  const technical = indicators.filter((indicator) => indicator.category === 'technical');
  assert.strictEqual(technical.length, 58);
  technical.forEach((indicator) => {
    const html = FM.components.indicatorDiagram.renderHtml(indicator);
    assert.match(html, new RegExp('data-diagram-id="' + indicator.id + '"'));
    assert.match(html, /<svg/);
    assert.match(html, /diagram-caption/);
  });
  assert.strictEqual(FM.components.indicatorDiagram.renderHtml(indicators.find((item) => item.id === 'macro-cpi')), '');
});

check('every signal guide has a pattern diagram and a historical data chart', () => {
  const assets = new Set();
  indicators.forEach((indicator) => {
    (indicator.signal_guide || []).forEach((section) => {
      assets.add(section.visual || 'trend');
    });
  });
  assert.strictEqual(assets.size, 13);
  assets.forEach((visual) => {
    ['pattern', 'history'].forEach((kind) => {
      const file = path.join(__dirname, '..', 'assets', 'signals', visual + '-' + kind + '.svg');
      assert.ok(fs.existsSync(file), 'missing signal asset: ' + file);
    });
  });
});

check('every indicator has bilingual judgement guidance', () => {
  indicators.forEach((indicator) => {
    const interpretation = indicator.interpretation || {};
    ['standard_zh', 'standard_en', 'short_term_zh', 'short_term_en', 'long_term_zh', 'long_term_en'].forEach((field) => {
      assert.ok(interpretation[field], indicator.id + ' missing interpretation.' + field);
    });
  });
});



check('M1-M2 carries explicit M1 and M2 term definitions', () => {
  const item = global.FM_FALLBACK_DATA.indicators.find((entry) => entry.id === 'macro-m1-m2-scissors');
  assert.ok(item && Array.isArray(item.key_terms));
  assert.strictEqual(item.key_terms.length, 2);
  assert.ok(item.key_terms.some((term) => term.term === 'M1'));
  assert.ok(item.key_terms.some((term) => term.term === 'M2'));
});

done('calculator');
