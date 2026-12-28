(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};

  function lang() {
    return FM.state && FM.state.get ? FM.state.get().lang : 'zh';
  }

  function L(zh, en) {
    return lang() === 'en' ? en : zh;
  }

  function series(points, color, width, dash) {
    var pairs = points.map(function (point) { return point[0] + ',' + point[1]; }).join(' ');
    return '<polyline fill="none" stroke="' + color + '" stroke-width="' + (width || 2.4) +
      '" stroke-linecap="round" stroke-linejoin="round"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' points="' + pairs + '"/>';
  }

  function grid() {
    var lines = '';
    [55, 95, 135, 175, 215].forEach(function (y) {
      lines += '<line x1="45" y1="' + y + '" x2="680" y2="' + y + '" stroke="#e2e8f0" stroke-width="1"/>';
    });
    return '<rect x="0" y="0" width="720" height="250" rx="16" fill="#f8fbff"/>' + lines;
  }

  function label(x, y, value, anchor, color) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'start') +
      '" font-size="12" font-weight="600" fill="' + (color || '#64748b') + '">' + value + '</text>';
  }

  function legendItem(x, y, color, value) {
    return '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 22) + '" y2="' + y +
      '" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/>' +
      label(x + 29, y + 4, value);
  }

  function svg(content, title) {
    return '<svg class="diagram-svg" viewBox="0 0 720 250" role="img" aria-label="' + title + '">' +
      '<title>' + title + '</title>' + grid() + content + '</svg>';
  }

  var PRICE = [
    [55, 165], [90, 145], [125, 155], [160, 115], [195, 130], [230, 95], [265, 110],
    [300, 78], [335, 100], [370, 70], [405, 88], [440, 62], [475, 80], [510, 55],
    [545, 75], [580, 52], [615, 68], [650, 48]
  ];
  var SMA = [
    [55, 150], [90, 145], [125, 140], [160, 132], [195, 126], [230, 120], [265, 116],
    [300, 110], [335, 105], [370, 100], [405, 96], [440, 90], [475, 85], [510, 80],
    [545, 76], [580, 71], [615, 67], [650, 63]
  ];
  var EMA = [
    [55, 154], [90, 147], [125, 141], [160, 132], [195, 125], [230, 118], [265, 112],
    [300, 105], [335, 99], [370, 92], [405, 86], [440, 80], [475, 75], [510, 69],
    [545, 64], [580, 59], [615, 55], [650, 51]
  ];

  function sma() {
    return svg(
      series(PRICE, '#334155', 2.2) + series(SMA, '#0f766e', 2.6) +
      legendItem(470, 28, '#334155', L('價格', 'Price')) +
      legendItem(585, 28, '#0f766e', 'SMA'),
      L('價格與簡單移動平均線', 'Price and simple moving average')
    );
  }

  function ema() {
    return svg(
      series(PRICE, '#334155', 2.2) + series(EMA, '#d97706', 2.6) +
      legendItem(470, 28, '#334155', L('價格', 'Price')) +
      legendItem(585, 28, '#d97706', 'EMA'),
      L('價格與指數移動平均線', 'Price and exponential moving average')
    );
  }

  function maDeviation() {
    return svg(
      series(PRICE, '#334155', 2.2) + series(SMA, '#0f766e', 2.4) +
      '<line x1="370" y1="70" x2="370" y2="100" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<line x1="365" y1="70" x2="375" y2="70" stroke="#d97706" stroke-width="2"/>' +
      '<line x1="365" y1="100" x2="375" y2="100" stroke="#d97706" stroke-width="2"/>' +
      label(384, 84, L('乖離', 'Deviation'), 'start', '#b45309') +
      legendItem(470, 28, '#334155', L('價格', 'Price')) +
      legendItem(585, 28, '#0f766e', L('均線', 'Moving average')),
      L('價格與移動平均的乖離', 'Deviation from the moving average')
    );
  }

  function bollinger() {
    var upper = SMA.map(function (p) { return [p[0], p[1] - 35]; });
    var lower = SMA.map(function (p) { return [p[0], p[1] + 35]; });
    var middle = SMA;
    var band = 'M' + upper.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L') +
      ' L' + lower.slice().reverse().map(function (p) { return p[0] + ' ' + p[1]; }).join(' L') + ' Z';
    var markerX = 510;
    var markerUpperY = middle[13][1] - 35;
    var markerLowerY = middle[13][1] + 35;
    return svg(
      '<path d="' + band + '" fill="#38bdf8" fill-opacity="0.13"/>' +
      series(upper, '#0ea5e9', 2, '5 4') + series(lower, '#0ea5e9', 2, '5 4') +
      series(middle, '#64748b', 1.8, '3 4') + series(PRICE, '#334155', 2.2) +
      '<line x1="' + markerX + '" y1="' + markerUpperY + '" x2="' + markerX + '" y2="' + markerLowerY +
      '" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<line x1="' + (markerX - 5) + '" y1="' + markerUpperY + '" x2="' + (markerX + 5) + '" y2="' + markerUpperY +
      '" stroke="#d97706" stroke-width="2"/>' +
      '<line x1="' + (markerX - 5) + '" y1="' + markerLowerY + '" x2="' + (markerX + 5) + '" y2="' + markerLowerY +
      '" stroke="#d97706" stroke-width="2"/>' +
      label(520, (markerUpperY + markerLowerY) / 2, L('帶寬', 'Band width'), 'start', '#b45309') +
      legendItem(170, 28, '#0ea5e9', L('上／下軌', 'Upper / lower')) +
      legendItem(300, 28, '#64748b', L('中軌', 'Middle')) +
      legendItem(430, 28, '#334155', L('價格', 'Price')),
      L('布林帶：價格在上下軌之間波動，帶寬反映區間闊度', 'Bollinger bands: price moves between upper and lower bands; band width shows the range')
    );
  }

  var MACD = [140, 120, 130, 95, 110, 75, 95, 60, 80, 65, 85, 55, 70, 50, 65, 45, 60, 50];
  var SIGNAL = [135, 128, 124, 110, 103, 92, 87, 77, 74, 68, 68, 63, 61, 57, 57, 53, 53, 51];
  var BAR_X = PRICE.map(function (p) { return p[0]; });
  var ZERO_Y = 128;

  function histogram(drawLines) {
    var bars = '';
    for (var i = 0; i < BAR_X.length; i += 1) {
      var diff = (MACD[i] || 0) - (SIGNAL[i] || 0);
      var top = Math.min(ZERO_Y, ZERO_Y + diff);
      var height = Math.abs(diff);
      bars += '<rect x="' + (BAR_X[i] - 5) + '" y="' + top + '" width="10" height="' + height +
        '" rx="2" fill="' + (diff >= 0 ? '#10b981' : '#ef4444') + '" fill-opacity="0.55"/>';
    }
    var lines = '';
    if (drawLines) {
      lines = series(PRICE.map(function (p, i) { return [p[0], MACD[i]]; }), '#0f766e', 2.2) +
        series(PRICE.map(function (p, i) { return [p[0], SIGNAL[i]]; }), '#d97706', 2.2, '5 4');
    }
    return svg(
      '<line x1="45" y1="' + ZERO_Y + '" x2="680" y2="' + ZERO_Y + '" stroke="#64748b" stroke-width="1.5"/>' +
      bars + lines + label(52, ZERO_Y - 8, '0', 'start') +
      (drawLines
        ? legendItem(500, 28, '#0f766e', 'MACD') + legendItem(610, 28, '#d97706', L('訊號線', 'Signal'))
        : ''),
      drawLines ? L('MACD 與訊號線、柱狀圖', 'MACD, signal line, and histogram') : L('MACD 柱狀圖', 'MACD histogram')
    );
  }

  function macd() {
    return histogram(true);
  }

  function macdHistogram() {
    return histogram(false);
  }

  var RSI = [58, 45, 68, 55, 78, 64, 74, 44, 34, 50, 28, 44, 61, 72, 55, 64, 50, 59];
  var STOCH = [62, 45, 78, 67, 86, 70, 82, 49, 33, 52, 25, 43, 68, 80, 61, 72, 56, 66];

  function oscillator(values, high, low, title, legend) {
    var points = values.map(function (value, index) {
      return [55 + index * 35, 220 - (value / 100) * 180];
    });
    var highY = 220 - (high / 100) * 180;
    var lowY = 220 - (low / 100) * 180;
    return svg(
      '<rect x="45" y="40" width="635" height="' + (highY - 40) + '" fill="#ef4444" fill-opacity="0.05"/>' +
      '<rect x="45" y="' + lowY + '" width="635" height="' + (220 - lowY) + '" fill="#10b981" fill-opacity="0.05"/>' +
      '<line x1="45" y1="' + highY + '" x2="680" y2="' + highY + '" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="5 4"/>' +
      '<line x1="45" y1="' + lowY + '" x2="680" y2="' + lowY + '" stroke="#10b981" stroke-width="1.5" stroke-dasharray="5 4"/>' +
      series(points, '#0f766e', 2.4) +
      label(52, highY - 7, String(high), 'start', '#b91c1c') +
      label(52, lowY + 16, String(low), 'start', '#047857') +
      legendItem(560, 28, '#0f766e', legend),
      title
    );
  }

  function rsi() {
    return oscillator(RSI, 70, 30, L('RSI：70 以上超買區、30 以下超賣區', 'RSI: above 70 overbought zone, below 30 oversold zone'), 'RSI');
  }

  function stochastic() {
    return oscillator(STOCH, 80, 20, L('%K：80 以上偏高、20 以下偏低', '%K: above 80 high, below 20 low'), '%K');
  }

  function atr() {
    var candles = [
      [70, 55, 130, 75], [105, 80, 145, 95], [140, 60, 125, 85], [175, 85, 160, 115],
      [210, 65, 135, 90], [245, 55, 120, 70], [280, 75, 150, 100], [315, 50, 120, 72],
      [350, 80, 155, 105], [385, 60, 130, 85], [420, 45, 115, 68], [455, 80, 150, 110],
      [490, 55, 130, 75], [525, 40, 110, 62], [560, 75, 145, 95], [595, 60, 130, 85]
    ];
    var bars = '';
    candles.forEach(function (c) {
      bars += '<line x1="' + c[0] + '" y1="' + c[1] + '" x2="' + c[0] + '" y2="' + c[2] +
        '" stroke="#94a3b8" stroke-width="2"/>' +
        '<line x1="' + (c[0] - 7) + '" y1="' + c[1] + '" x2="' + (c[0] + 7) + '" y2="' + c[1] + '" stroke="#94a3b8" stroke-width="2"/>' +
        '<line x1="' + (c[0] - 7) + '" y1="' + c[2] + '" x2="' + (c[0] + 7) + '" y2="' + c[2] + '" stroke="#94a3b8" stroke-width="2"/>' +
        '<line x1="' + (c[0] - 5) + '" y1="' + c[3] + '" x2="' + (c[0] + 5) + '" y2="' + c[3] + '" stroke="#334155" stroke-width="3"/>';
    });
    var atrLine = [[70, 110], [140, 103], [210, 100], [280, 108], [350, 111], [420, 100], [490, 104], [560, 104], [595, 99]];
    return svg(
      bars + series(atrLine, '#d97706', 2.4) +
      legendItem(500, 28, '#94a3b8', L('高低區間', 'High-low range')) +
      legendItem(610, 28, '#d97706', 'ATR'),
      L('ATR 衡量平均真實波幅，不是方向', 'ATR measures average true range, not direction')
    );
  }

  var ROC_VALUES = [2, -1, 3, 4, -2, 1, 5, -3, -1, 2, -4, 1, 3, 4, -2, 2, 1, -1];

  function roc() {
    var bars = '';
    ROC_VALUES.forEach(function (value, index) {
      var x = 55 + index * 35;
      var height = Math.abs(value) * 11;
      var top = value >= 0 ? ZERO_Y - height : ZERO_Y;
      bars += '<rect x="' + (x - 8) + '" y="' + top + '" width="16" height="' + height +
        '" rx="3" fill="' + (value >= 0 ? '#10b981' : '#ef4444') + '" fill-opacity="0.65"/>';
    });
    return svg(
      '<line x1="45" y1="' + ZERO_Y + '" x2="680" y2="' + ZERO_Y + '" stroke="#64748b" stroke-width="1.5"/>' +
      bars + label(52, ZERO_Y - 8, '0', 'start') +
      legendItem(490, 28, '#10b981', L('正變化', 'Positive')) +
      legendItem(590, 28, '#ef4444', L('負變化', 'Negative')),
      L('ROC 是價格相對前期的百分比變化', 'ROC is the percentage price change versus a prior period')
    );
  }

  var VOLUME = [45, 62, 38, 80, 52, 95, 60, 110, 48, 72, 55, 88, 42, 125, 58, 78, 48, 66];

  function volumeRatio() {
    var bars = '';
    VOLUME.forEach(function (value, index) {
      var x = 55 + index * 35;
      var height = value * 1.35;
      bars += '<rect x="' + (x - 9) + '" y="' + (220 - height) + '" width="18" height="' + height +
        '" rx="3" fill="#38bdf8" fill-opacity="0.55"/>';
    });
    var average = 220 - 66 * 1.35;
    return svg(
      bars +
      '<line x1="45" y1="' + average + '" x2="680" y2="' + average + '" stroke="#d97706" stroke-width="2" stroke-dasharray="5 4"/>' +
      label(500, average - 8, L('平均量', 'Average volume'), 'start', '#b45309') +
      legendItem(610, 28, '#38bdf8', L('成交量', 'Volume')),
      L('量比：當期成交量相對平均成交量', 'Volume ratio: current volume relative to average volume')
    );
  }

  var RETURNS = [1.4, -0.8, 1.1, 2.2, -1.9, 0.7, 1.8, -0.4, -2.4, 1.0, 2.8, -1.5, 0.5, 1.3, -0.9, 2.0, 1.1, -1.2];

  function volatility() {
    var bars = '';
    RETURNS.forEach(function (value, index) {
      var x = 55 + index * 35;
      var height = Math.abs(value) * 16;
      var top = value >= 0 ? ZERO_Y - height : ZERO_Y;
      bars += '<rect x="' + (x - 8) + '" y="' + top + '" width="16" height="' + height +
        '" rx="3" fill="' + (value >= 0 ? '#0ea5e9' : '#ef4444') + '" fill-opacity="0.6"/>';
    });
    return svg(
      '<line x1="45" y1="' + ZERO_Y + '" x2="680" y2="' + ZERO_Y + '" stroke="#64748b" stroke-width="1.5"/>' +
      bars + label(52, ZERO_Y - 8, '0', 'start') +
      legendItem(500, 28, '#0ea5e9', L('日收益率', 'Daily return')),
      L('年化波動率：日收益率標準差按交易日年化', 'Annualised volatility: daily return standard deviation annualised')
    );
  }

  function compositeFallback() {
    return svg(
      series(PRICE, '#334155', 2.2) +
      '<line x1="45" y1="65" x2="680" y2="65" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="6 4"/>' +
      '<line x1="45" y1="185" x2="680" y2="185" stroke="#10b981" stroke-width="1.8" stroke-dasharray="6 4"/>' +
      label(590, 57, L('阻力', 'Resistance'), 'start', '#b91c1c') +
      label(590, 203, L('支撐', 'Support'), 'start', '#047857'),
      L('支撐與阻力示意', 'Support and resistance schematic')
    );
  }

  var DIAGRAMS = {
    'technical-sma': sma,
    'technical-ema': ema,
    'technical-ma-deviation': maDeviation,
    'technical-bollinger-width': bollinger,
    'technical-macd': macd,
    'technical-macd-histogram': macdHistogram,
    'technical-rsi': rsi,
    'technical-stochastic-k': stochastic,
    'technical-atr': atr,
    'technical-roc': roc,
    'technical-volume-ratio': volumeRatio,
    'technical-volatility': volatility
  };

  var CAPTIONS = {
    'technical-sma': ['價格與過去 N 期平均線的相對位置。', 'Price relative to the average of the last N periods.'],
    'technical-ema': ['近期價格權重較高，對轉折較敏感。', 'Recent prices receive more weight, making the line more responsive.'],
    'technical-ma-deviation': ['價格偏離均線的幅度；正負代表在均線上方或下方。', 'The gap between price and its moving average; sign indicates above or below.'],
    'technical-bollinger-width': ['價格在上下軌之間波動；帶寬 = 上軌 − 下軌，反映波動區間。', 'Price moves between upper and lower bands; band width = upper - lower.'],
    'technical-macd': ['快慢 EMA 的差值與訊號線；柱狀圖是兩線差距。', 'The difference between fast and slow EMAs, with a signal line and histogram.'],
    'technical-macd-histogram': ['MACD 與訊號線的差距；正值轉強、負值轉弱。', 'MACD minus the signal line; positive strengthens and negative weakens.'],
    'technical-rsi': ['70 以上為超買區、30 以下為超賣區；不是單獨的買賣訊號。', 'Above 70 is overbought and below 30 oversold; not a standalone trading signal.'],
    'technical-stochastic-k': ['K 值在 80 以上偏高、20 以下偏低；反映收盤在區間中的位置。', 'A %K above 80 is high and below 20 low; it shows where the close sits in the range.'],
    'technical-atr': ['平均真實波幅，衡量波動大小而非方向。', 'Average true range measures the size of moves, not direction.'],
    'technical-roc': ['價格相對前期的百分比變化；零軸為分界。', 'Percentage price change versus a prior period; zero is the dividing line.'],
    'technical-volume-ratio': ['當期成交量相對平均成交量；大於 1 表示放量。', 'Current volume relative to average volume; above 1 means higher volume.'],
    'technical-volatility': ['日收益率標準差按交易日年化；數值越大波動越大。', 'Daily return standard deviation annualised by trading days; higher means more volatility.']
  };

  var GROUP_DIAGRAMS = {
    trend: sma,
    momentum: rsi,
    volatility: bollinger,
    volume: volumeRatio,
    composite: compositeFallback
  };

  var GROUP_CAPTIONS = {
    trend: ['趨勢與均線分類示意；此指標的專屬圖解尚未提供，詳細定義請參考下方。', 'Trend and moving-average group schematic; a dedicated diagram for this indicator is not yet available.'],
    momentum: ['動量與震盪分類示意；此指標的專屬圖解尚未提供，詳細定義請參考下方。', 'Momentum and oscillator group schematic; a dedicated diagram for this indicator is not yet available.'],
    volatility: ['波動率與通道分類示意；此指標的專屬圖解尚未提供，詳細定義請參考下方。', 'Volatility and channel group schematic; a dedicated diagram for this indicator is not yet available.'],
    volume: ['成交量與資金流分類示意；此指標的專屬圖解尚未提供，詳細定義請參考下方。', 'Volume and money-flow group schematic; a dedicated diagram for this indicator is not yet available.'],
    composite: ['綜合與其他類示意；此指標的專屬圖解尚未提供，詳細定義請參考下方。', 'Composite and miscellaneous group schematic; a dedicated diagram for this indicator is not yet available.']
  };

  function renderHtml(indicator) {
    var id = indicator && indicator.id;
    var dedicated = id ? DIAGRAMS[id] : null;
    var group = indicator && indicator.technical_group;
    var draw = dedicated || (group ? GROUP_DIAGRAMS[group] : null);
    if (!draw) {
      return '';
    }
    var caption = CAPTIONS[id] || (group ? GROUP_CAPTIONS[group] : null) || ['', ''];
    var language = lang();
    return '<section class="panel diagram-panel" data-diagram-id="' + id + '">' +
      '<div class="section-heading">' +
        '<div>' +
          '<h2>' + (language === 'en' ? 'Diagram' : '圖解') + '</h2>' +
          '<p class="section-heading__hint">' + (language === 'en'
            ? (dedicated ? 'Conceptual illustration, not real-time data.' : 'Group schematic, not a dedicated diagram; see the definition below.')
            : (dedicated ? '概念示意，非即時資料，僅用於理解指標。' : '分類示意，非此指標專屬圖表；詳細定義請參考下方。')) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="diagram-frame">' + draw() + '</div>' +
      '<p class="diagram-caption">' + (language === 'en' ? caption[1] : caption[0]) + '</p>' +
      '</section>';
  }

  var api = { renderHtml: renderHtml };
  FM.components = FM.components || {};
  FM.components.indicatorDiagram = api;
  global.FMIndicatorDiagram = api;

})(window);
