/* 방문 수 세기 — 쪽마다 한 번(같은 창 안에서는 다시 세지 않음). 날짜 · 쪽 주소 숫자만 보낸다. 개인정보 없음. */
(function () {
  var S = 'https://script.google.com/macros/s/AKfycbwm8qkj9FgIwX3NOJiLdkTwJp8F8ncf1UwRqn-XJMg2HYXIOYBuZjleIiUt_J2DvL1O/exec';
  if (/^(localhost|127\.)/.test(location.hostname) || /[?&](admin|preview)=1/.test(location.search)) return;
  if (/bot|crawl|spider|slurp|preview|lighthouse/i.test(navigator.userAgent || '')) return;
  var key = 'hv:' + location.pathname;
  try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch (e) {}
  var body = JSON.stringify({ action: 'hit', k: '방문', p: location.pathname });
  try { if (navigator.sendBeacon && navigator.sendBeacon(S, new Blob([body], { type: 'text/plain;charset=utf-8' }))) return; } catch (e) {}
  try { fetch(S, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body }); } catch (e) {}
})();
