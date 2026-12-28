/*
 * Indicator card tests. Run with: node tests/card.test.js
 * No test framework or build step is required.
 */
'use strict';

const assert = require('assert');
const { setup, createHarness } = require('./test-env');

const FM = setup([
  'js/config/feature-flags.js',
  'js/config/navigation.js',
  'js/config/indicator-types.js',
  'js/config/sectors.js',
  'js/data/fallback.js',
  'js/state.js',
  'js/utils/format.js',
  'js/components/indicator-card.js'
]);

const { check, done } = createHarness();
const data = global.FM_FALLBACK_DATA;
const indicators = data.indicators;

function find(id) {
  return indicators.find((item) => item.id === id);
}

console.log('indicator-card');

check('loads the full indicator catalogue', () => {
  assert.strictEqual(indicators.length, 347);
  assert.ok(find('macro-cpi'));
  assert.ok(find('general-roe'));
  assert.ok(find('sector-banking-nim'));
  assert.ok(find('valuation-pe'));
  assert.ok(find('technical-rsi'));
  assert.ok(find('valuation-wacc'));
  assert.ok(find('valuation-dcf'));
  assert.ok(find('general-piotroski-f-score'));
  assert.ok(find('valuation-fcff'));
  assert.ok(find('valuation-dcf-per-share'));
  assert.strictEqual(find('general-sustainable-growth').title_en, 'Sustainable growth rate');
  assert.strictEqual(find('general-debt-to-asset').industry_thresholds.length, 6);
  assert.strictEqual(find('macro-policy-rate').title_en, 'Real policy rate');
  assert.ok(find('technical-adx-dmi'));
  assert.ok(find('technical-ichimoku'));
  assert.ok(find('technical-vwap'));
  assert.strictEqual(find('technical-adx-dmi').technical_group, 'trend');
  assert.ok(find('valuation-ep'));
  assert.ok(find('general-quick-ratio'));
  assert.ok(find('general-basic-eps'));
  assert.ok(find('general-ohlson-o-score'));
  assert.ok(find('macro-industrial-production'));
  assert.ok(find('technical-stochastic-rsi'));
  assert.ok(find('technical-bollinger-percent-b'));
  assert.ok(find('sector-banking-watch-list-loan-ratio'));
  assert.ok(find('sector-insurance-nbv'));
  assert.ok(find('sector-semiconductor-utilization'));
  assert.ok(find('sector-restaurants-table-turnover'));
});

check('removes category badge duplicates from tags', () => {
  const tags = FM.components.indicatorCard.filterTags(
    ['盈利', 'ROE', '盈利', '通用財務'],
    { item: find('general-roe'), category: 'general' }
  );
  assert.deepStrictEqual(tags, ['盈利', 'ROE']);
});

check('removes current-sector names and aliases on sector cards', () => {
  const tags = FM.components.indicatorCard.filterTags(
    ['銀行', '銀行業', '淨息差', '銀行', '專業'],
    {
      item: find('sector-banking-nim'),
      category: 'sector',
      sectorMode: true,
      sectorId: 'banking'
    }
  );
  assert.deepStrictEqual(tags, ['淨息差']);
});

check('shows M1 and M2 key-term hints on the M1-M2 scissors card', () => {
  const html = FM.components.indicatorCard.renderCard(find('macro-m1-m2-scissors'));
  assert.match(html, /class="card-terms"/);
  assert.match(html, /<strong>M1<\/strong>/);
  assert.match(html, /<strong>M2<\/strong>/);
  assert.match(html, /狹義貨幣/);
  assert.match(html, /廣義貨幣/);
});

check('exports multi-country reference sources', () => {
  const sources = global.FM_FALLBACK_DATA.data_sources || [];
  const regions = new Set(sources.map((source) => source.region_en));
  assert.ok(sources.length >= 20);
  ['China', 'United States', 'European Union', 'Japan', 'International'].forEach((region) => {
    assert.ok(regions.has(region), 'missing source region ' + region);
  });
});

check('removes technical-category wording from technical cards', () => {
  const tags = FM.components.indicatorCard.filterTags(
    ['技術分析', '技術', 'RSI', 'technical', 'RSI'],
    { item: find('technical-rsi'), category: 'technical' }
  );
  assert.deepStrictEqual(tags, ['RSI']);
});

check('renders a sector badge and a general-industry note on general cards', () => {
  const html = FM.components.indicatorCard.renderCard(find('general-roe'), {
    sectorMode: true,
    sectorId: 'banking'
  });
  assert.match(html, /badge--role/);
  assert.match(html, />通用<\/span>/);
  assert.match(html, /class="card-note"/);
  assert.match(html, /通用財務指標/);
});

check('renders a professional badge without a general note on sector cards', () => {
  const html = FM.components.indicatorCard.renderCard(find('sector-banking-nim'), {
    sectorMode: true,
    sectorId: 'banking'
  });
  assert.match(html, /badge--role/);
  assert.match(html, />專業<\/span>/);
  assert.ok(!/class="card-note"/.test(html));
});

check('omits card-tags when every tag is filtered out', () => {
  const item = JSON.parse(JSON.stringify(find('general-roe')));
  item.ui.tags = ['通用財務', '通用'];
  const html = FM.components.indicatorCard.renderCard(item);
  assert.ok(!/class="card-tags"/.test(html));
});

check('renders one footer link and keeps the current view in the link', () => {
  const previous = FM.state.get().view;
  FM.state.set('view', 'encyclopedia');
  const html = FM.components.indicatorCard.renderCard(find('general-roe'));
  FM.state.set('view', previous);
  assert.strictEqual((html.match(/class="card-link"/g) || []).length, 1);
  assert.match(html, /view=encyclopedia/);
  assert.match(html, /查看百科/);
  assert.match(html, /class="card__footer"/);
});

check('renders the empty state for an empty list', () => {
  const html = FM.components.indicatorCard.renderGrid([]);
  assert.match(html, /empty-state/);
  assert.match(html, /找不到符合條件的指標/);
});

check('produces inline SVG for every thumbnail type', () => {
  ['trend', 'bars', 'ring', 'grid', 'flow', 'formula'].forEach((type) => {
    const html = FM.components.indicatorCard.thumbnailSvg(type);
    assert.match(html, /^<svg /);
    assert.match(html, /<\/svg>$/);
  });
});

check('renders the compact list mode', () => {
  const html = FM.components.indicatorCard.renderList([
    find('macro-cpi'),
    find('general-debt-to-asset'),
    find('macro-policy-rate'),
    find('technical-adx-dmi')
  ]);
  assert.match(html, /class="indicator-list"/);
  assert.match(html, /class="indicator-row"/);
  assert.match(html, /data-id="macro-cpi"/);
  assert.match(html, /data-id="technical-adx-dmi"/);
  assert.match(html, /indicator-row__link/);
  assert.match(html, /indicator-row__abbr">Real policy rate/);
});

check('shows a signal-guide badge only on indicators with signal guides', () => {
  const rsi = FM.components.indicatorCard.renderCard(find('technical-rsi'));
  assert.match(rsi, /card-signal-badge/);
  const roe = FM.components.indicatorCard.renderCard(find('general-roe'));
  assert.doesNotMatch(roe, /card-signal-badge/);
});

check('renders cards from the indicator catalogue', () => {
  const html = FM.components.indicatorCard.renderGrid(indicators.slice(0, 3));
  assert.strictEqual((html.match(/class="card"/g) || []).length, 3);
  assert.match(html, /class="card-grid"/);
});

done('indicator-card');
