export interface InAppBrowserInfo {
  isInApp: boolean;
  appName: string;
}

export function detectInAppBrowser(): InAppBrowserInfo {
  if (typeof navigator === 'undefined') return { isInApp: false, appName: '' };
  const ua = navigator.userAgent || '';
  if (/Zalo/i.test(ua)) return { isInApp: true, appName: 'Zalo' };
  if (/FBAN|FBAV|Messenger/i.test(ua)) return { isInApp: true, appName: 'Facebook / Messenger' };
  if (/Line/i.test(ua)) return { isInApp: true, appName: 'LINE' };
  if (/Instagram/i.test(ua)) return { isInApp: true, appName: 'Instagram' };
  if (/TikTok/i.test(ua)) return { isInApp: true, appName: 'TikTok' };
  return { isInApp: false, appName: '' };
}

export function isIOSDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /iPhone|iPad|iPod/i.test(navigator.userAgent);
}

export function isStandalonePWA(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}
