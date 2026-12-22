/* Preflight: measurable store links per channel.
   Use https://ydk-it.nl/get/?c=<channel>. Unknown or missing channel = "website".
   App Store: pt/ct campaign parameters. Google Play: utm_* in the referrer. No cookies, nothing stored. */
(function () {
  var channels = ['youtube', 'tiktok', 'school', 'reddit'];
  var c = (new URLSearchParams(location.search).get('c') || '').toLowerCase();
  if (channels.indexOf(c) < 0) c = 'website';
  var links = {
    channel: c,
    ios: 'https://apps.apple.com/app/apple-store/id6842648414?pt=129924574&ct=' + c + '&mt=8',
    play: 'https://play.google.com/store/apps/details?id=nl.ydkit.preflight&referrer=' +
      encodeURIComponent('utm_source=' + c + '&utm_medium=link&utm_campaign=' + c)
  };
  window.preflightStoreLinks = links;
  function apply() {
    document.querySelectorAll('a[data-store]').forEach(function (a) { a.href = links[a.getAttribute('data-store')]; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
