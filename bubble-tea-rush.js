/* 「爆單!手搖店長」九頁共用。選單、題目展開和影片由 site.js 處理，這裡只做兩件事 */
(function () {
  "use strict";

  /* 玩家從遊戲的「回報廣告」打開客服頁時，網址會帶著廣告編號（?ad=編號）。只收編號會用到的字元 */
  var ad = new URLSearchParams(location.search).get("ad") || "";
  if (!/^[\w-]{1,64}$/.test(ad)) ad = "";
  var note = document.querySelector("[data-ad]");
  if (note && ad) {
    note.querySelector("b").textContent = ad;
    note.hidden = false;
    note.closest("details").open = true;
  }

  /* 切換語言時，留在同一段、同一題，廣告編號也帶著走 */
  var switches = Array.prototype.slice.call(document.querySelectorAll(".lang-group .lang-switch"));
  var pages = switches.map(function (link) { return link.getAttribute("href").split(/[?#]/)[0]; });
  var follow = function () {
    switches.forEach(function (link, i) { link.setAttribute("href", pages[i] + (ad ? "?ad=" + ad : "") + location.hash); });
  };
  follow();
  window.addEventListener("hashchange", follow);
})();
