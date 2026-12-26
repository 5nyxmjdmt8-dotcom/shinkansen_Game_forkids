import './styles/main.css';
import { initGameApp } from './ui/gameApp.js';

// 1. iPad Safari Pinch-Zoom & Multi-Touch Gesture Lock
['gesturestart', 'gesturechange', 'gestureend'].forEach((evt) => {
  document.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
});

// Prevent double-tap zoom on iPadOS
let lastTouchEndTs = 0;
document.addEventListener(
  'touchend',
  (e) => {
    const now = Date.now();
    if (now - lastTouchEndTs <= 300) {
      e.preventDefault();
    }
    lastTouchEndTs = now;
  },
  { passive: false }
);

// Prevent accidental context menu / long-press callout
document.addEventListener('contextmenu', (e) => e.preventDefault());

// 2. Boot Game App
initGameApp();

// 3. Register Offline-First Service Worker (PWA Airplane Mode Ready)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js', { scope: './' })
      .then((reg) => {
        console.log('[PWA] Service Worker registered:', reg.scope);
      })
      .catch((err) => {
        console.warn('[PWA] Service Worker registration skipped:', err);
      });
  });
}
