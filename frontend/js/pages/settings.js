(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;
  var FEATURE_KEY = 'fm_feature_flags';
  var BACKUP_SCHEMA = 'fin-metric-workbench-backup';
  var BACKUP_VERSION = 1;

  function byId(id) {
    return global.document.getElementById(id);
  }

  function t(zh, en) {
    return state.t(zh, en);
  }

  function updateTitle() {
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' +
      t('設定', 'Settings');
  }

  function status(text) {
    var node = byId('settings-status');
    if (!node) {
      return;
    }
    node.textContent = text;
    node.classList.add('is-visible');
  }

  function isAppStorageKey(key) {
    return String(key || '').indexOf('fm_') === 0 || String(key || '').indexOf('fin_metric_') === 0;
  }

  function appStorageKeys() {
    var keys = [];
    try {
      for (var i = 0; i < global.localStorage.length; i += 1) {
        var key = global.localStorage.key(i);
        if (isAppStorageKey(key)) {
          keys.push(key);
        }
      }
    } catch (error) {
      /* Storage is optional. */
    }
    return keys;
  }

  function collectStorage() {
    var output = {};
    appStorageKeys().forEach(function (key) {
      try {
        output[key] = global.localStorage.getItem(key);
      } catch (error) {
        /* Storage is optional. */
      }
    });
    return output;
  }

  function localFeedbackCount() {
    try {
      var raw = global.localStorage.getItem('fin_metric_feedback_local');
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch (error) {
      return 0;
    }
  }

  function fileStamp() {
    return new Date().toISOString().replace(/[:.]/g, '-');
  }

  function downloadFile(filename, content, mime) {
    var blob = new Blob([content], { type: mime });
    var url = global.URL.createObjectURL(blob);
    var link = global.document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    global.document.body.appendChild(link);
    link.click();
    global.setTimeout(function () {
      global.URL.revokeObjectURL(url);
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
    }, 1000);
  }

  function formulaLhs(item) {
    var formula = item.formula || {};
    return formula.lhs_en || formula.lhs_zh || item.abbr || (useEnTitle(item));
  }

  function useEnTitle(item) {
    return item.title_en || item.name_en || item.title_zh || item.name_zh || '';
  }

  function buildAlgorithmsMarkdown() {
    var data = global.FM_FALLBACK_DATA || {};
    var indicators = data.indicators || [];
    var models = global.FM_MODELS || [];
    var lines = [];
    lines.push('# 金融指標計算服務 — 全部公式與演算法');
    lines.push('');
    lines.push('- 匯出時間：' + new Date().toISOString());
    lines.push('- 指標數：' + indicators.length);
    lines.push('- 模型數：' + models.length);
    lines.push('');
    lines.push('## 一、指標公式');
    lines.push('');
    indicators.forEach(function (item) {
      var formula = item.formula || {};
      var inputs = item.inputs || [];
      var lhs = formulaLhs(item);
      lines.push('### ' + (item.title_zh || item.name_zh || item.id) + '（' + item.id + '）');
      lines.push('');
      lines.push('- 分類：' + (item.category || ''));
      lines.push('- 公式：');
      lines.push('');
      lines.push('```text');
      lines.push((lhs ? lhs + ' = ' : '') + (formula.expression || ''));
      lines.push('```');
      lines.push('');
      if (inputs.length) {
        lines.push('- 輸入：');
        inputs.forEach(function (input) {
          lines.push('  - `' + input.key + '`：' + (input.label_zh || input.label_en || '') + '（' + (input.unit || '') + '）');
        });
        lines.push('');
      }
      if (formula.logic_desc_zh) {
        lines.push('- 計算邏輯：' + formula.logic_desc_zh);
        lines.push('');
      }
      if (formula.edge_cases_zh) {
        lines.push('- 邊界條件：' + formula.edge_cases_zh);
        lines.push('');
      }
    });
    lines.push('## 二、模型演算法與偽代碼');
    lines.push('');
    models.forEach(function (item) {
      lines.push('### ' + (item.name_zh || item.id) + '（' + item.id + '）');
      lines.push('');
      lines.push('- 類別：' + (item.category_zh || ''));
      lines.push('- 提供者：' + (item.provider_zh || ''));
      if (item.methodology_zh) {
        lines.push('- 方法論：' + item.methodology_zh);
      }
      if (item.rating_zh) {
        lines.push('- 評分／輸出邏輯：' + item.rating_zh);
      }
      if (item.training_label_zh) {
        lines.push('- 訓練標籤要求：' + item.training_label_zh);
      }
      lines.push('');
      if (item.algorithm_zh) {
        lines.push('#### 偽代碼（中文註解）');
        lines.push('');
        lines.push('```text');
        lines.push(item.algorithm_zh);
        lines.push('```');
        lines.push('');
      }
      if (item.algorithm_en) {
        lines.push('#### Pseudocode (English comments)');
        lines.push('');
        lines.push('```text');
        lines.push(item.algorithm_en);
        lines.push('```');
        lines.push('');
      }
    });
    lines.push('---');
    lines.push('');
    lines.push('本檔案由設定頁的「匯出所有算法」產生。');
    lines.push('');
    return lines.join('\n');
  }

  function buildBackup() {
    var indicators = (global.FM_FALLBACK_DATA && global.FM_FALLBACK_DATA.indicators) || [];
    var models = global.FM_MODELS || [];
    return {
      schema: BACKUP_SCHEMA,
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      app: t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en),
      counts: {
        indicators: indicators.length,
        models: models.length,
        feedback: localFeedbackCount()
      },
      storage: collectStorage()
    };
  }

  function readJsonFile(file) {
    return new Promise(function (resolve, reject) {
      var reader = new global.FileReader();
      reader.onload = function () {
        try {
          resolve(JSON.parse(String(reader.result || '')));
        } catch (error) {
          reject(new Error('invalid-json'));
        }
      };
      reader.onerror = function () {
        reject(new Error('read-failed'));
      };
      reader.readAsText(file);
    });
  }

  function clearAppStorage() {
    appStorageKeys().forEach(function (key) {
      try {
        global.localStorage.removeItem(key);
      } catch (error) {
        /* Storage is optional. */
      }
    });
  }

  function restoreBackup(payload) {
    if (!payload || payload.schema !== BACKUP_SCHEMA || !payload.storage || typeof payload.storage !== 'object') {
      throw new Error('invalid-backup');
    }
    var storage = payload.storage;
    var allowed = Object.keys(storage).filter(isAppStorageKey);
    if (!allowed.length) {
      throw new Error('empty-backup');
    }
    clearAppStorage();
    allowed.forEach(function (key) {
      var value = storage[key];
      if (value === null || value === undefined) {
        return;
      }
      try {
        global.localStorage.setItem(key, String(value));
      } catch (error) {
        /* Storage is optional. */
      }
    });
  }

  function saveFeatureSnapshot() {
    try {
      global.localStorage.setItem(FEATURE_KEY, JSON.stringify(FM.config.featureFlags.snapshot()));
    } catch (error) {
      /* Storage is optional. */
    }
  }

  function sync() {
    var current = state.get();
    Array.prototype.forEach.call(global.document.querySelectorAll('[data-setting-lang]'), function (button) {
      button.classList.toggle('is-active', button.getAttribute('data-setting-lang') === current.lang);
      button.setAttribute('aria-pressed', String(button.getAttribute('data-setting-lang') === current.lang));
    });
    Array.prototype.forEach.call(global.document.querySelectorAll('[data-setting-layout]'), function (button) {
      button.classList.toggle('is-active', button.getAttribute('data-setting-layout') === current.layout);
      button.setAttribute('aria-pressed', String(button.getAttribute('data-setting-layout') === current.layout));
    });
    Array.prototype.forEach.call(global.document.querySelectorAll('[data-setting-feature]'), function (input) {
      input.checked = FM.config.featureFlags.isEnabled(input.getAttribute('data-setting-feature'));
    });
  }

  function bind() {
    Array.prototype.forEach.call(global.document.querySelectorAll('[data-setting-lang]'), function (button) {
      button.addEventListener('click', function () {
        state.setLanguage(button.getAttribute('data-setting-lang'));
        sync();
        status(t('已儲存', 'Saved'));
      });
    });
    Array.prototype.forEach.call(global.document.querySelectorAll('[data-setting-layout]'), function (button) {
      button.addEventListener('click', function () {
        state.set('layout', button.getAttribute('data-setting-layout'));
        sync();
        status(t('已儲存', 'Saved'));
      });
    });
    Array.prototype.forEach.call(global.document.querySelectorAll('[data-setting-feature]'), function (input) {
      input.addEventListener('change', function () {
        FM.config.featureFlags.set(input.getAttribute('data-setting-feature'), input.checked, 'settings');
        saveFeatureSnapshot();
        sync();
        status(t('已儲存', 'Saved'));
      });
    });
    var exportAlgorithms = byId('settings-export-algorithms');
    if (exportAlgorithms) {
      exportAlgorithms.addEventListener('click', function () {
        var content = buildAlgorithmsMarkdown();
        var indicatorCount = ((global.FM_FALLBACK_DATA && global.FM_FALLBACK_DATA.indicators) || []).length;
        var modelCount = (global.FM_MODELS || []).length;
        downloadFile('fin-metric-algorithms-' + fileStamp() + '.md', content, 'text/markdown;charset=utf-8');
        status(t('已匯出 ' + indicatorCount + ' 個指標與 ' + modelCount + ' 個模型的公式與演算法。',
          'Exported formulas and algorithms for ' + indicatorCount + ' indicators and ' + modelCount + ' models.'));
      });
    }
    var exportJson = byId('settings-export-json');
    if (exportJson) {
      exportJson.addEventListener('click', function () {
        var payload = buildBackup();
        downloadFile('fin-metric-backup-' + fileStamp() + '.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
        status(t('已匯出 JSON 備份。', 'JSON backup exported.'));
      });
    }
    var importJson = byId('settings-import-json');
    var importFile = byId('settings-import-file');
    if (importJson && importFile) {
      importJson.addEventListener('click', function () {
        importFile.click();
      });
      importFile.addEventListener('change', function (event) {
        var file = event.target.files && event.target.files[0];
        if (!file) {
          return;
        }
        readJsonFile(file).then(function (payload) {
          try {
            restoreBackup(payload);
            status(t('JSON 匯入成功，正在重新載入…', 'JSON imported; reloading…'));
            global.setTimeout(function () {
              global.location.reload();
            }, 450);
          } catch (error) {
            status(t('匯入失敗：JSON 格式或內容不正確。', 'Import failed: invalid JSON format or content.'));
          }
        }, function () {
          status(t('匯入失敗：無法讀取 JSON 檔案。', 'Import failed: could not read the JSON file.'));
        }).then(function () {
          event.target.value = '';
        });
      });
    }
    var clearRecords = byId('settings-clear-records');
    if (clearRecords) {
      clearRecords.addEventListener('click', function () {
        var ok = global.confirm(t(
          '確定清除本機所有資料紀錄（語言、版面、功能設定與回饋）？',
          'Clear all local data records (language, layout, feature settings, and feedback)?'
        ));
        if (!ok) {
          return;
        }
        clearAppStorage();
        status(t('已清除本機資料紀錄；可重新匯入 JSON。', 'Local data records cleared; you can import JSON again.'));
      });
    }
    var reset = byId('settings-reset');
    if (reset) {
      reset.addEventListener('click', function () {
        ['fm_lang', 'fm_layout', FEATURE_KEY].forEach(function (key) {
          try {
            global.localStorage.removeItem(key);
          } catch (error) {
            /* Storage is optional. */
          }
        });
        global.location.reload();
      });
    }
  }

  function boot() {
    if (global.document.body && global.document.body.getAttribute('data-page') !== 'settings') {
      return;
    }
    sync();
    bind();
    updateTitle();
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang' || changedKey === 'layout') {
        sync();
        if (changedKey === 'lang') {
          updateTitle();
        }
      }
    });
    global.document.addEventListener('fm:feature-flags-change', function () {
      sync();
    });
  }

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  FM.pages = FM.pages || {};
  FM.pages.settings = { init: boot };
})(window);
