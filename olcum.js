/* Ziyaretçi ölçümü (Google Analytics). Ziyaretçi kabul etmeden Google'a hiçbir istek gitmez. */
(() => {
  "use strict";
  const ID = "G-88B30C63L6", KEY = "olcum_izni";
  const kok = document.currentScript.src.replace(/olcum\.js.*$/, "");
  let izin = null, acik = false;
  try { izin = localStorage.getItem(KEY); } catch (e) {}
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  function basla() {
    if (acik || !/^G-[A-Z0-9]{6,}$/.test(ID) || ID === "G-XXXXXXXXXX") return;
    acik = true;
    gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
    gtag("js", new Date());
    gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID; document.head.appendChild(s);
  }
  // Oyunlar buradan olay bildirir; izin yoksa hiçbir şey yapmaz
  window.olc = (ad, bilgi) => { if (acik) gtag("event", ad, bilgi || {}); };
  function kaydet(v) { izin = v; try { localStorage.setItem(KEY, v); } catch (e) {} }
  function sor() {
    if (document.getElementById("olcum")) return;
    const d = document.createElement("div"); d.id = "olcum"; d.setAttribute("role", "region"); d.setAttribute("aria-label", "Çerez tercihi");
    d.innerHTML = '<style>#olcum{position:fixed;z-index:90;top:max(8px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:min(440px,calc(100vw - 16px));box-sizing:border-box;padding:12px 14px;border-radius:16px;background:#fff;color:#142244;border:1px solid #b9c8e0;box-shadow:0 10px 30px rgba(8,20,50,.28);font:15px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:left}#olcum p{margin:0 0 10px;max-width:none;color:#142244}#olcum a{color:#1746a8}#olcum div{display:flex;gap:8px}#olcum button{flex:1;height:44px;border-radius:12px;border:1.5px solid #1746a8;background:#fff;color:#1746a8;font:700 15px system-ui,sans-serif;cursor:pointer}</style><p>Hangi oyunun sevildiğini görmek için ölçüm çerezi kullanabilir miyiz? <a href="' + kok + 'gizlilik.html">Ayrıntılar</a></p><div><button data-v="hayir">Hayır</button><button data-v="evet">Kabul et</button></div>';
    d.addEventListener("click", (e) => {
      const v = e.target.dataset && e.target.dataset.v; if (!v) return;
      const eski = izin; kaydet(v); d.remove();
      if (v === "evet") basla();
      else if (eski === "evet") { // izin geri alındı: çerezleri sil, ölçümü durdur
        document.cookie.split(";").forEach((c) => { const n = c.split("=")[0].trim(); if (/^_ga/.test(n)) document.cookie = n + "=;path=/;max-age=0;domain=" + location.hostname; });
        document.cookie.split(";").forEach((c) => { const n = c.split("=")[0].trim(); if (/^_ga/.test(n)) document.cookie = n + "=;path=/;max-age=0"; });
        location.reload();
      }
    });
    document.body.appendChild(d);
  }
  window.olcumTercihi = sor;
  const kur = () => { const b = document.getElementById("cerez-tercihi"); if (b) b.addEventListener("click", sor); if (izin === "evet") basla(); else if (izin !== "hayir") sor(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kur); else kur();
})();
