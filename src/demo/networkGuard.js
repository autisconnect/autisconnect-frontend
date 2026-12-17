const blockedPaths = [/^\/api(?:\/|$)/i, /^\/trpc(?:\/|$)/i, /^\/socket\.io(?:\/|$)/i];
export function isDemoRequestAllowed(resource, method = 'GET') {
  if (typeof window === 'undefined') return false;
  let url;
  try { url = new URL(typeof resource === 'string' ? resource : (resource?.url || String(resource)), window.location.href); }
  catch { return false; }
  if (url.origin !== window.location.origin || !['GET', 'HEAD'].includes(String(method).toUpperCase())) return false;
  return !blockedPaths.some((pattern) => pattern.test(url.pathname));
}
export function installDemoNetworkGuard() {
  if (typeof window === 'undefined' || window.__acDemoGuardInstalled) return;
  window.__acDemoGuardInstalled = true;
  const fetchOriginal = window.fetch?.bind(window);
  if (fetchOriginal) window.fetch = (resource, init = {}) => {
    const method = init.method || (typeof Request !== 'undefined' && resource instanceof Request ? resource.method : 'GET');
    return isDemoRequestAllowed(resource, method)
      ? fetchOriginal(resource, init)
      : Promise.reject(new TypeError('Demo Mode bloqueou uma chamada de rede fora dos dados simulados.'));
  };
  const openOriginal = window.XMLHttpRequest?.prototype?.open;
  if (openOriginal) window.XMLHttpRequest.prototype.open = function(method, url, ...rest) {
    if (!isDemoRequestAllowed(url, method)) throw new TypeError('Demo Mode bloqueou uma chamada de rede fora dos dados simulados.');
    return openOriginal.call(this, method, url, ...rest);
  };
  const NativeSocket = window.WebSocket;
  if (NativeSocket) window.WebSocket = new Proxy(NativeSocket, {
    construct(target, args) {
      const url = new URL(args[0], window.location.href);
      if (url.hostname !== window.location.hostname || url.port !== window.location.port) throw new TypeError('Demo Mode bloqueou uma conexão externa.');
      return Reflect.construct(target, args, target);
    }
  });
  if (window.navigator?.sendBeacon) window.navigator.sendBeacon = () => false;
}
