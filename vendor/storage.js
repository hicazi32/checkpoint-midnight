/* storage.js - local replacement for the hosted storage helper.
   Keeps the game's save data (high score, control mode) in the browser's
   localStorage so the game runs from its own files with no network access.
   API matches what the game calls: get(key, fallback) -> Promise<value>,
   set(key, value) -> Promise, plus setBatch, delete, clear, keys. */
(function () {
  if (window.pillowfort && window.pillowfort.storage) return;
  var PREFIX = 'checkpoint-midnight:storage:v1:';
  var data = {};

  function load() {
    try {
      var raw = window.localStorage.getItem(PREFIX + 'data');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) data = parsed;
      }
    } catch (e) {}
  }
  function persist() {
    try { window.localStorage.setItem(PREFIX + 'data', JSON.stringify(data)); } catch (e) {}
  }
  function clone(value) {
    if (value === undefined) return null;
    try { return JSON.parse(JSON.stringify(value)); } catch (e) { return value; }
  }
  function norm(key) { return String(key === undefined || key === null ? '' : key).trim(); }

  load();
  window.pillowfort = window.pillowfort || {};
  window.pillowfort.storage = {
    get: function (key, fallback) {
      var k = norm(key);
      if (!k) return Promise.resolve(clone(fallback));
      if (Object.prototype.hasOwnProperty.call(data, k)) return Promise.resolve(clone(data[k]));
      return Promise.resolve(clone(fallback));
    },
    set: function (key, value) {
      var k = norm(key);
      if (!k) return Promise.reject(new Error('storage: missing key'));
      data[k] = clone(value);
      persist();
      return Promise.resolve({});
    },
    setBatch: function (entries) {
      var e = entries || {};
      Object.keys(e).forEach(function (k) {
        var kk = norm(k);
        if (kk) data[kk] = clone(e[k]);
      });
      persist();
      return Promise.resolve({});
    },
    delete: function (key) {
      var k = norm(key);
      if (k) { delete data[k]; persist(); }
      return Promise.resolve({});
    },
    clear: function () { data = {}; persist(); return Promise.resolve({}); },
    keys: function () { return Promise.resolve({ keys: Object.keys(data) }); }
  };
})();
