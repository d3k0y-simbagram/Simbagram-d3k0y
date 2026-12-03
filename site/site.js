(function () {
  var L = window.SIMBAGRAM_LINKS || {};
  var set = function (id, url, newTab) {
    var a = document.getElementById(id);
    a.href = url;
    if (newTab) { a.target = "_blank"; a.rel = "noopener"; }
  };
  set("btn-web", L.web, true);
  set("btn-android", L.android);
  set("btn-windows", L.windows);
  var ua = navigator.userAgent || "";
  var hint = document.getElementById("hint");
  if (/Android/i.test(ua)) { document.getElementById("btn-android").classList.add("primary"); hint.textContent = "Мы определили, что вы на Android."; }
  else if (/Windows/i.test(ua)) { document.getElementById("btn-windows").classList.add("primary"); hint.textContent = "Мы определили, что вы на Windows."; }
})();
