/**
 * Boodoo Logo Cloud Grid — Zero-dependency script.
 * Dispatches boodoo:logo-click when a logo item is clicked.
 */

class LogoCloudGrid {
  constructor(element) {
    this.el = element;
    this._onClick = (e) => {
      const item = e.target.closest('.boodoo-logo-cloud__item');
      if (!item) return;
      this.el.dispatchEvent(
        new CustomEvent('boodoo:logo-click', {
          bubbles: true,
          detail: { name: item.textContent.trim() },
        })
      );
    };
    this.el.addEventListener('click', this._onClick);
  }

  dispose() {
    this.el.removeEventListener('click', this._onClick);
  }
}

function initLogoCloudGrids(root = document) {
  return Array.from(root.querySelectorAll('[data-boodoo="logo-cloud-grid"]'), (n) => new LogoCloudGrid(n));
}

if (typeof window !== 'undefined') {
  window.LogoCloudGrid = LogoCloudGrid;
  window.initLogoCloudGrids = initLogoCloudGrids;
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initLogoCloudGrids());
  } else {
    initLogoCloudGrids();
  }
}
