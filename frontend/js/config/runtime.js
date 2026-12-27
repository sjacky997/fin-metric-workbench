(function (global) {
  'use strict';

  // Edit this value when the API is hosted on a different origin or port.
  // Example: 'http://127.0.0.1:8001/api/v1'
  global.FM_CONFIG = global.FM_CONFIG || {};
  if (!global.FM_CONFIG.apiBase) {
    global.FM_CONFIG.apiBase = '/api/v1';
  }
})(window);
