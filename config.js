// Storage is local to the extension ID. A per-field overlay keeps v23 available for rollback.
const FPMConfig = (() => {
  'use strict';
  const defaults = {
    enabled: true,
    theme: 'city',
    opacity: 90,
    shade: 20,
    accent: '',
    wall: '',
    hideBalance: false,
    compact: false,
    salesStats: true,
    liveEffects: true,
    effectDensity: 55,
    effectSpeed: 100,
    effectEco: false,
    lotteryMode: 'hidden',
    hideGameArt: true,
    hideSocial: true,
    chatReplies: true,
    forceEffects: false,
    notes: '',
    replies: [],
    presets: [],
    favorites: [],
    shortcut: 'KeyM',
    intro: false,
  };
  const themes = ['city', 'fantasy', 'winter', 'space', 'cyberpunk', 'holiday', 'amoled'];
  const aliases = { forest: 'fantasy', mountain: 'winter', cosmos: 'space', graphite: 'amoled' };
  const limits = { opacity: [65, 100], shade: [0, 85], effectDensity: [10, 100], effectSpeed: [25, 175] };
  const prefix = 'fpm30.';
  const record = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
  const string = (v, n) => typeof v === 'string' && v.length <= n;
  const color = (v) => v === '' || (string(v, 7) && /^#[a-f0-9]{6}$/i.test(v));
  const theme = (v) => (typeof v === 'string' && Object.hasOwn(aliases, v) ? aliases[v] : v);
  function catalogPath(raw) {
    try {
      const u = new URL(raw, 'https://funpay.com/');
      return u.origin === 'https://funpay.com' &&
        !u.username &&
        !u.password &&
        /^\/(?:[a-z]{2}\/)?(?:lots|chips)\/[1-9]\d{0,11}\/?$/.test(u.pathname)
        ? u.pathname.replace(/\/?$/, '/')
        : '';
    } catch {
      return '';
    }
  }
  function wall(v) {
    if (v === '') return true;
    if (!string(v, 4194330) || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(v))
      return false;
    const raw = v.split(',')[1];
    if (raw.length % 4 || raw.length > 4194304) return false;
    const head = atob(raw.slice(0, 24));
    return (
      (v.startsWith('data:image/png;') && head.startsWith('\x89PNG\r\n\x1a\n')) ||
      (v.startsWith('data:image/jpeg;') && head.startsWith('\xff\xd8\xff')) ||
      (v.startsWith('data:image/webp;') && head.startsWith('RIFF') && head.slice(8, 12) === 'WEBP')
    );
  }
  function valid(key, v) {
    if (!Object.hasOwn(defaults, key)) return false;
    if (typeof defaults[key] === 'boolean') return typeof v === 'boolean';
    if (Object.hasOwn(limits, key)) return Number.isInteger(v) && v >= limits[key][0] && v <= limits[key][1];
    switch (key) {
      case 'theme':
        return themes.includes(v);
      case 'accent':
        return color(v);
      case 'wall':
        return wall(v);
      case 'lotteryMode':
        return ['original', 'hidden', 'compact'].includes(v);
      case 'shortcut':
        return ['KeyM', 'KeyJ', 'KeyK', ''].includes(v);
      case 'notes':
        return string(v, 200000);
      case 'favorites':
        return (
          Array.isArray(v) &&
          v.length <= 80 &&
          new Set(v.map((i) => i?.path)).size === v.length &&
          v.every(
            (i) =>
              shape(i, ['name', 'path']) &&
              string(i.name, 130) &&
              i.name.trim() &&
              string(i.path, 64) &&
              i.path &&
              i.path === catalogPath(i.path),
          )
        );
      case 'replies':
        return (
          Array.isArray(v) &&
          v.length <= 80 &&
          v.every(
            (i) =>
              shape(i, ['title', 'body']) &&
              string(i.title, 70) &&
              i.title.trim() &&
              string(i.body, 100000) &&
              i.body.trim(),
          ) &&
          v.reduce((n, i) => n + i.body.length, 0) <= 300000
        );
      case 'presets':
        return (
          Array.isArray(v) &&
          v.length <= 20 &&
          v.every(
            (i) =>
              shape(i, ['name', 'theme', 'shade', 'opacity', 'accent']) &&
              string(i.name, 50) &&
              i.name.trim() &&
              themes.includes(i.theme) &&
              valid('shade', i.shade) &&
              valid('opacity', i.opacity) &&
              color(i.accent),
          )
        );
    }
    return false;
  }
  function shape(obj, keys) {
    return record(obj) && Object.keys(obj).length === keys.length && keys.every((k) => Object.hasOwn(obj, k));
  }
  function hydrate(data) {
    const legacy = [data.v23, data.v21, data.settings].find(record) || {};
    const state = structuredClone(defaults);
    let repaired = false;
    for (const key of Object.keys(defaults)) {
      const migrated = Object.hasOwn(data, prefix + key);
      let value = migrated ? data[prefix + key] : legacy[key];
      if (!migrated) {
        if (key === 'theme') value = theme(value);
        if (key === 'replies' && typeof legacy.templates === 'string' && legacy.templates.trim())
          value = [{ title: 'Ответы из предыдущей версии', body: legacy.templates }];
        if (key === 'presets' && Array.isArray(value)) {
          value = value
            .map((p) => ({
              name: p?.name,
              theme: theme(p?.theme),
              shade: p?.shade,
              opacity: p?.opacity,
              accent: p?.accent ?? '',
            }))
            .filter((p) => valid('presets', [p]))
            .slice(0, 20);
          if (value.length !== legacy[key].length) repaired = true;
        }
      }
      if (value === undefined) continue;
      if (valid(key, value)) state[key] = value;
      else repaired = true;
    }
    return { state, repaired };
  }
  function decode(text) {
    const file = JSON.parse(text);
    if (
      !shape(file, ['format', 'version', 'settings']) ||
      file.format !== 'FunPay Manager' ||
      file.version !== 3 ||
      !shape(file.settings, Object.keys(defaults)) ||
      !Object.entries(file.settings).every(([k, v]) => valid(k, v))
    )
      throw Error('Некорректная копия настроек');
    return file.settings;
  }
  const encode = (settings) => JSON.stringify({ format: 'FunPay Manager', version: 3, settings }, null, 2);
  const searchText = (s) => s.toLocaleLowerCase('ru').replace(/ё/g, 'е').trim();
  const initials = (name) =>
    name
      .match(/[\p{L}\p{N}]+/gu)
      ?.map((w) => w[0])
      .join('')
      .toLowerCase() || '';
  return { defaults, prefix, valid, hydrate, encode, decode, catalogPath, searchText, initials };
})();
if (typeof module !== 'undefined') module.exports = FPMConfig;
