/* Coverage map: draws the public heat map feed on OpenStreetMap. Needs Leaflet (assets/vendor/leaflet).
   The feed gives [lat_i, lng_i, level] for squares of one hundredth of a degree, level 1 to 5. */
(function () {
  'use strict';
  var el = document.getElementById('coverage-map');
  var note = document.getElementById('coverage-note');
  if (!el) return;
  function say(text) { if (note) note.textContent = text; }
  if (!window.L) { say('The map could not be loaded.'); return; }

  var HEAT = ['#ffd166', '#fca03d', '#f3722c', '#d7263d', '#8f0e2e'];
  var map = L.map(el, {preferCanvas: true, scrollWheelZoom: false})
    .setView([parseFloat(el.dataset.lat), parseFloat(el.dataset.lng)], parseInt(el.dataset.zoom, 10));
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 15,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> contributors'
  }).addTo(map);
  map.on('click', function () { map.scrollWheelZoom.enable(); });

  fetch(el.dataset.feed, {credentials: 'omit'})
    .then(function (r) { if (!r.ok) throw new Error('feed'); return r.json(); })
    .then(function (d) {
      var size = d.cells_per_degree || 100, bounds = null;
      (d.cells || []).forEach(function (c) {
        var box = [[c[0] / size, c[1] / size], [(c[0] + 1) / size, (c[1] + 1) / size]];
        var colour = HEAT[c[2] - 1] || HEAT[0];
        L.rectangle(box, {stroke: false, fillColor: colour, fillOpacity: 0.62, interactive: false}).addTo(map);
        bounds = bounds ? bounds.extend(box) : L.latLngBounds(box);
      });
      if (bounds) {
        map.fitBounds(bounds, {padding: [40, 40], maxZoom: 12});
        var when = d.updated ? new Date(d.updated) : null;
        say('Driving in the last ' + d.days + ' days' + (when && !isNaN(when) ? ' \u00b7 updated ' + when.toLocaleString([], {dateStyle: 'medium', timeStyle: 'short'}) : ''));
      } else {
        say('No area has been driven by enough different drivers yet. The map fills in as more drivers use the app.');
      }
    })
    .catch(function () { say('The map data could not be loaded just now. Please try again later.'); });
})();
