/* Mastery dates fill in by themselves: the next 4 weeks, every week.
   A date leaves the page when its session starts.
   To cancel one session, add a line in the "No sessions" tab of the MBL Cards sheet: tt (Tue, Thu) or wm (Wed), then the date like 2027-01-14. */
(function () {
  var MIN = 50; /* Occo */
  var DAY = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], MON = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  function th(n) { return n + (n > 3 && n < 21 ? "th" : ["th","st","nd","rd"][n % 10] || "th"); }
  function next(day, start, from) {
    var out = [], now = Date.now(), dubai = new Date(now + 144e5), y = dubai.getUTCFullYear(), m = dubai.getUTCMonth(), d = dubai.getUTCDate(), h = start.split(":");
    for (var i = 0; i < 28; i++) {
      var x = new Date(Date.UTC(y, m, d + i));
      if (from && x.toISOString().slice(0, 10) < from) continue; /* first session */
      if (x.getUTCDay() !== day || Date.UTC(y, m, d + i, +h[0] - 4, +h[1]) <= now) continue;
      out.push({ iso: x.toISOString().slice(0, 10), text: DAY[day] + " " + th(x.getUTCDate()) + " " + MON[x.getUTCMonth()] });
    }
    return out;
  }
  function none(box) { if (!box.querySelector(".scard")) { var p = document.createElement("p"); p.textContent = "No dates to book right now. Please check again soon."; p.style.cssText = "text-align:center;padding:1rem 0"; box.appendChild(p); } }
  function fill() {
    var boxes = [].slice.call(document.querySelectorAll("[data-mastery]"));
    boxes.forEach(function (box) {
      var c = box.dataset; box.textContent = "";
      next(+c.day, c.start, c.from).forEach(function (s) {
        var card = document.createElement("div"); card.className = "scard"; card.dataset.iso = s.iso;
        card.innerHTML = '<div class="scard-stripe"></div><div style="display:flex;align-items:center;gap:1rem;margin-bottom:.55rem"><div style="font-size:1.8rem"></div><div><div class="sinfo-title"></div><div class="sinfo-meta"></div><div class="sinfo-price"></div><div class="sinfo-meta sinfo-min"></div></div></div><button class="sbook-btn">Book \u2192</button>';
        card.querySelector("div[style*='1.8rem']").textContent = c.icon; card.querySelector(".sinfo-title").textContent = s.text;
        card.querySelector(".sinfo-meta").textContent = c.time + " \u00b7 \ud83d\udccd " + c.place; card.querySelector(".sinfo-price").textContent = fee(s.text, c.place) + " \u00b7 confirms your spot";
        card.querySelector(".sinfo-min").textContent = "Minimum spend " + (c.min || MIN) + " AED for food and drinks, paid at the restaurant";
        card.addEventListener("click", function () { openSheet(s.text, c.time, c.place); });
        box.appendChild(card);
      });
      none(box);
    });
    if (typeof MBL_API === "string") fetch(MBL_API, { method: "POST", body: JSON.stringify({ a: "closed" }) }).then(function (r) { return r.json(); }).then(function (r) {
      (r.off || []).forEach(function (x) { var p = x.split(" "); boxes.forEach(function (b) { if (p[0] !== (b.dataset.code || "tt")) return; var e = b.querySelector('[data-iso="' + p[1] + '"]'); if (e) { e.remove(); none(b); } }); });
    }).catch(function () {});
  }
  document.addEventListener("DOMContentLoaded", fill);
  document.addEventListener("visibilitychange", function () { if (!document.hidden && !document.querySelector(".overlay.open,.overlay.show,.overlay.active")) fill(); });
})();
