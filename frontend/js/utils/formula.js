(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};

  var FUNCTIONS = {
    sqrt: {
      min: 1,
      max: 1,
      fn: function (value) {
        return Math.sqrt(value);
      }
    },
    abs: {
      min: 1,
      max: 1,
      fn: Math.abs
    },
    min: {
      min: 1,
      max: Infinity,
      fn: function () {
        return Math.min.apply(null, Array.prototype.slice.call(arguments));
      }
    },
    max: {
      min: 1,
      max: Infinity,
      fn: function () {
        return Math.max.apply(null, Array.prototype.slice.call(arguments));
      }
    },
    pow: {
      min: 2,
      max: 2,
      fn: function (base, exponent) {
        return Math.pow(base, exponent);
      }
    },
    round: {
      min: 1,
      max: 2,
      fn: function (value, digits) {
        var precision = typeof digits === 'number' ? digits : 0;
        var factor = Math.pow(10, precision);
        return Math.round(value * factor) / factor;
      }
    },
    floor: {
      min: 1,
      max: 1,
      fn: Math.floor
    },
    ceil: {
      min: 1,
      max: 1,
      fn: Math.ceil
    },
    log10: {
      min: 1,
      max: 1,
      fn: Math.log10
    },
    gt: {
      min: 2,
      max: 2,
      fn: function (left, right) { return left > right ? 1 : 0; }
    },
    gte: {
      min: 2,
      max: 2,
      fn: function (left, right) { return left >= right ? 1 : 0; }
    },
    lt: {
      min: 2,
      max: 2,
      fn: function (left, right) { return left < right ? 1 : 0; }
    },
    lte: {
      min: 2,
      max: 2,
      fn: function (left, right) { return left <= right ? 1 : 0; }
    },
    eq: {
      min: 2,
      max: 2,
      fn: function (left, right) { return left === right ? 1 : 0; }
    },
    neq: {
      min: 2,
      max: 2,
      fn: function (left, right) { return left !== right ? 1 : 0; }
    }
  };

  var FUNCTION_NAMES = Object.keys(FUNCTIONS);
  var ALLOWED_CHAR_PATTERN = /^[0-9A-Za-z_+\-*/().,\s]*$/;

  function tokenize(input) {
    var expression = String(input === null || input === undefined ? '' : input);
    var tokens = [];
    var index = 0;
    while (index < expression.length) {
      var character = expression.charAt(index);
      if (/\s/.test(character)) {
        index += 1;
        continue;
      }
      if (/[0-9]/.test(character) || (character === '.' && /[0-9]/.test(expression.charAt(index + 1)))) {
        var numberStart = index;
        var dotCount = 0;
        while (index < expression.length) {
          var current = expression.charAt(index);
          if (/[0-9]/.test(current)) {
            index += 1;
          } else if (current === '.') {
            dotCount += 1;
            index += 1;
          } else {
            break;
          }
        }
        var rawNumber = expression.slice(numberStart, index);
        if (dotCount > 1 || rawNumber === '.') {
          throw new Error('數字格式不正確：' + rawNumber);
        }
        tokens.push({ type: 'number', value: Number(rawNumber), raw: rawNumber });
        continue;
      }
      if (/[A-Za-z_]/.test(character)) {
        var nameStart = index;
        index += 1;
        while (index < expression.length && /[A-Za-z0-9_]/.test(expression.charAt(index))) {
          index += 1;
        }
        var rawName = expression.slice(nameStart, index);
        tokens.push({ type: 'identifier', value: rawName, raw: rawName });
        continue;
      }
      if ('+-*/(),'.indexOf(character) !== -1) {
        tokens.push({ type: 'operator', value: character, raw: character });
        index += 1;
        continue;
      }
      throw new Error('不支援的字元：' + character);
    }
    return tokens;
  }

  function Parser(tokens, values) {
    this.tokens = tokens;
    this.values = values || {};
    this.index = 0;
  }

  Parser.prototype.peek = function () {
    return this.tokens[this.index] || null;
  };

  Parser.prototype.next = function () {
    var token = this.tokens[this.index] || null;
    if (token) {
      this.index += 1;
    }
    return token;
  };

  Parser.prototype.match = function (value) {
    var token = this.peek();
    if (token && token.value === value) {
      this.index += 1;
      return true;
    }
    return false;
  };

  Parser.prototype.expect = function (value, message) {
    if (!this.match(value)) {
      throw new Error(message || ('缺少符號：' + value));
    }
  };

  Parser.prototype.readValue = function (name) {
    if (!Object.prototype.hasOwnProperty.call(this.values, name)) {
      throw new Error('缺少變量：' + name);
    }
    var raw = this.values[name];
    if (raw === '' || raw === null || raw === undefined) {
      throw new Error('缺少變量：' + name);
    }
    var number = Number(raw);
    if (!isFinite(number)) {
      throw new Error('變量不是有效數值：' + name);
    }
    return number;
  };

  Parser.prototype.parseExpression = function () {
    var value = this.parseTerm();
    while (true) {
      if (this.match('+')) {
        value += this.parseTerm();
      } else if (this.match('-')) {
        value -= this.parseTerm();
      } else {
        break;
      }
    }
    return value;
  };

  Parser.prototype.parseTerm = function () {
    var value = this.parseUnary();
    while (true) {
      if (this.match('*')) {
        value *= this.parseUnary();
      } else if (this.match('/')) {
        var divisor = this.parseUnary();
        if (divisor === 0) {
          throw new Error('除數不可為零');
        }
        value /= divisor;
      } else {
        break;
      }
    }
    return value;
  };

  Parser.prototype.parseUnary = function () {
    if (this.match('+')) {
      return this.parseUnary();
    }
    if (this.match('-')) {
      return -this.parseUnary();
    }
    return this.parsePrimary();
  };

  Parser.prototype.parsePrimary = function () {
    var token = this.next();
    if (!token) {
      throw new Error('公式不完整');
    }
    if (token.type === 'number') {
      return token.value;
    }
    if (token.type === 'identifier') {
      var next = this.peek();
      if (next && next.value === '(') {
        var name = token.value;
        if (!Object.prototype.hasOwnProperty.call(FUNCTIONS, name)) {
          throw new Error('不支援的函數：' + name);
        }
        this.index += 1;
        var args = [];
        if (!this.match(')')) {
          do {
            args.push(this.parseExpression());
          } while (this.match(','));
          this.expect(')', '函數 ' + name + ' 缺少右括號');
        }
        var spec = FUNCTIONS[name];
        if (args.length < spec.min || args.length > spec.max) {
          throw new Error('函數 ' + name + ' 的參數數量不正確');
        }
        return spec.fn.apply(null, args);
      }
      return this.readValue(token.value);
    }
    if (token.value === '(') {
      var grouped = this.parseExpression();
      this.expect(')', '缺少右括號');
      return grouped;
    }
    throw new Error('公式格式不正確');
  };

  function evaluateExpression(expression, values) {
    var tokens = tokenize(expression);
    if (!tokens.length) {
      throw new Error('公式為空');
    }
    var parser = new Parser(tokens, values || {});
    var result = parser.parseExpression();
    if (parser.index !== tokens.length) {
      throw new Error('公式包含多餘內容');
    }
    if (!isFinite(result)) {
      throw new Error('計算結果不是有效數值');
    }
    return result;
  }

  function validateExpression(expression) {
    var text = String(expression === null || expression === undefined ? '' : expression).trim();
    if (!text) {
      return { valid: false, message: '公式為空' };
    }
    if (!ALLOWED_CHAR_PATTERN.test(text)) {
      return { valid: false, message: '公式包含未支援的字元' };
    }
    try {
      var tokens = tokenize(text);
      if (!tokens.length) {
        return { valid: false, message: '公式為空' };
      }
      var names = extractVariables(text);
      var sample = {};
      names.forEach(function (name, index) {
        sample[name] = index + 1;
      });
      var parser = new Parser(tokens, sample);
      var result = parser.parseExpression();
      if (parser.index !== tokens.length) {
        throw new Error('公式包含多餘內容');
      }
      if (!isFinite(result)) {
        throw new Error('計算結果不是有效數值');
      }
      return { valid: true, message: '' };
    } catch (error) {
      return { valid: false, message: error.message };
    }
  }

  function isFunctionToken(tokens, index) {
    var token = tokens[index];
    if (!token || token.type !== 'identifier') {
      return false;
    }
    var next = tokens[index + 1];
    return Boolean(next && next.value === '(' && Object.prototype.hasOwnProperty.call(FUNCTIONS, token.value));
  }

  function extractVariables(expression) {
    var tokens = tokenize(expression);
    var seen = {};
    var output = [];
    tokens.forEach(function (token, index) {
      if (token.type !== 'identifier' || isFunctionToken(tokens, index)) {
        return;
      }
      if (!seen[token.value]) {
        seen[token.value] = true;
        output.push(token.value);
      }
    });
    return output;
  }

  function prettifyExpression(expression) {
    return String(expression === null || expression === undefined ? '' : expression)
      .replace(/\*/g, ' × ')
      .replace(/\//g, ' ÷ ')
      .replace(/\+/g, ' + ')
      .replace(/-/g, ' − ')
      .replace(/\s+/g, ' ')
      .replace(/\(\s+/g, '(')
      .replace(/\s+\)/g, ')')
      .replace(/\s+,/g, ',')
      .replace(/,\s*/g, ', ')
      .trim();
  }

  function formatSubstitutionValue(value) {
    var number = Number(value);
    if (!isFinite(number)) {
      return String(value);
    }
    if (Object.prototype.hasOwnProperty.call(FM.utils || {}, 'format')) {
      return FM.utils.format.formatNumber(number, 2);
    }
    return String(number);
  }

  function substitute(expression, values) {
    var tokens = tokenize(expression);
    var parts = [];
    tokens.forEach(function (token, index) {
      if (token.type === 'identifier') {
        if (isFunctionToken(tokens, index)) {
          parts.push(token.raw);
        } else if (values && Object.prototype.hasOwnProperty.call(values, token.value)) {
          parts.push(formatSubstitutionValue(values[token.value]));
        } else {
          parts.push(token.raw);
        }
      } else {
        parts.push(token.raw);
      }
    });
    return prettifyExpression(parts.join(' '));
  }

  function buildSteps(expression, values, labels) {
    var labelFormula = labels && labels.formula ? labels.formula : '公式';
    var labelSubstitute = labels && labels.substitute ? labels.substitute : '代入';
    return [
      { label: labelFormula, text: prettifyExpression(expression) },
      { label: labelSubstitute, text: substitute(expression, values) }
    ];
  }

  function toLatex(expression) {
    return String(expression === null || expression === undefined ? '' : expression)
      .replace(/\*/g, ' \\times ')
      .replace(/\//g, ' \\div ');
  }

  var api = {
    functions: FUNCTION_NAMES.slice(),
    tokenize: tokenize,
    validateExpression: validateExpression,
    isValid: function (expression) {
      return validateExpression(expression).valid;
    },
    extractVariables: extractVariables,
    evaluateExpression: evaluateExpression,
    prettifyExpression: prettifyExpression,
    substitute: substitute,
    buildSteps: buildSteps,
    toLatex: toLatex
  };

  FM.utils = FM.utils || {};
  FM.utils.formula = api;
  global.FMFormula = api;

})(window);
