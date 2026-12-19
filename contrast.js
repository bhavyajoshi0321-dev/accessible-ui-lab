'use strict';
(function (root) {
  function luminance(hex) {
    if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new TypeError('Expected a six-digit hex colour.');
    const channels = [1, 3, 5].map(i => {
      const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  }
  function contrast(a, b) {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  const api = { luminance, contrast, passesNormalText: value => value >= 4.5 };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LabContrast = api;
})(globalThis);