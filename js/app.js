/* =========================================================
   NATHY BEAUTY HAIR — application (PWA, sans dépendance)
   ========================================================= */
(function () {
  "use strict";
  const S = window.SALON, D = window.DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const enc = encodeURIComponent;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- stockage (avec repli mémoire) ---------- */
  const mem = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem("nbh_" + k); return v == null ? (k in mem ? mem[k] : d) : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem("nbh_" + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- icônes ---------- */
  const st = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const fl = p => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${p}</svg>`;
  const ic = {
    home: st('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
    scissors: st('<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8 16L20 3M16 16L4 3"/>'),
    bag: st('<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
    chat: st('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
    info: st('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    back: st('<path d="M15 5l-7 7 7 7"/>'),
    heart: st('<path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/>'),
    heartOn: fl('<path d="M12 20.5s-7.5-4.6-9.4-9.6A5.2 5.2 0 0 1 12 7.600a5.200 5.200 0 0 1 9.400 3.300c-1.900 5-9.400 9.600-9.400 9.600z"/>'),
    close: st('<path d="M6 6l12 12M18 6L6 18"/>'),
    plus: st('<path d="M12 5v14M5 12h14"/>'),
    minus: st('<path d="M5 12h14"/>'),
    trash: st('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
    send: st('<path d="M4 12l16-8-6 16-3-7-7-1z"/>'),
    phone: st('<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
    pin: st('<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>'),
    clock: st('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    share: st('<circle cx="18" cy="5" r="2.500"/><circle cx="6" cy="12" r="2.500"/><circle cx="18" cy="19" r="2.500"/><path d="M8.200 10.800l7.600-4.600M8.200 13.200l7.600 4.600"/>'),
    download: st('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),
    cart: st('<circle cx="9" cy="20" r="1.500"/><circle cx="18" cy="20" r="1.500"/><path d="M2 3h3l2.600 12.400a1 1 0 0 0 1 .800h8.800a1 1 0 0 0 1-.800L20 7H6"/>'),
    sparkle: st('<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z"/>'),
    wa: fl('<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>'),
    msgr: fl('<path fill-rule="evenodd" d="M12 2C6.500 2 2 6.200 2 11.500c0 2.900 1.300 5.400 3.400 7.100V22l3.100-1.700c1 .3 2.400.4 3.500.4 5.500 0 10-4.200 10-9.500S17.500 2 12 2zM6 14.200l4.200-4.500 2.500 2.500 3.800-2.500-4.200 4.500-2.500-2.500L6 14.200z"/>'),
    fb: fl('<path d="M13.500 22v-8h2.700l.5-3.300h-3.200V8.600c0-.9.300-1.600 1.700-1.600h1.600V4.100C16.100 4 15.200 4 14.200 4 11.900 4 10.300 5.400 10.300 8v2.700H7.600V14h2.700v8h3.200z"/>'),
    ig: st('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r=".6" fill="currentColor"/>'),
    sms: st('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 8l9 6 9-6"/>')
  };

  /* ---------- pictogrammes des coiffures / vêtements (viewBox 100) ---------- */
  const G = {
    scissors: '<circle cx="28" cy="74" r="12"/><circle cx="72" cy="74" r="12"/><path d="M36 64L72 12M64 64L28 12"/>',
    razor: '<rect x="12" y="52" width="48" height="15" rx="7.500" transform="rotate(-25 36 60)"/><path d="M50 40L88 20l3 9-34 21"/>',
    comb: '<rect x="10" y="30" width="80" height="18" rx="5"/><path d="M20 48v28M32 48v28M44 48v28M56 48v28M68 48v28M80 48v28"/>',
    beard: '<path d="M22 28c0 36 8 60 28 60s28-24 28-60"/><path d="M22 52c10 9 17 7 28 7s18 2 28-7"/><path d="M38 70c8 5 16 5 24 0"/>',
    braid: '<path d="M38 8c22 14-22 28 0 42s-22 28 0 42"/><path d="M62 8C40 22 84 36 62 50s22 28 0 42"/>',
    wig: '<path d="M18 46c0-24 15-38 32-38s32 14 32 38v18c0 12-6 22-8 30M18 46v18c0 12 6 22 8 30"/><path d="M32 30c10 10 26 14 44 10"/>',
    flower: '<circle cx="50" cy="50" r="9"/><circle cx="50" cy="24" r="13"/><circle cx="75" cy="42" r="13"/><circle cx="66" cy="72" r="13"/><circle cx="34" cy="72" r="13"/><circle cx="25" cy="42" r="13"/>',
    dryer: '<path d="M14 36h48a17 17 0 0 1 0 34H14z"/><path d="M30 70l-5 24h16l5-24"/><path d="M72 44l14-7M74 53h16M72 62l14 7"/>',
    sparkle: '<path d="M50 8l9 33 33 9-33 9-9 33-9-33-33-9 33-9z"/>',
    dress: '<path d="M38 8l12 14 12-14 6 28-10 12 22 46H20l22-46-10-12z"/>',
    top: '<path d="M30 12l20 11 20-11 18 22-15 10-4-5v48H31V39l-4 5-15-10z"/>',
    skirt: '<path d="M33 12h34l18 76H15z"/><path d="M33 12l6 18M67 12l-6 18"/>',
    pants: '<path d="M30 10h40l6 80H54L50 46l-4 44H24z"/>',
    outfit: '<path d="M32 8l18 9 18-9 12 18-11 7-3-3v22H34V31l-3 3-11-7z"/><path d="M30 60h40l12 32H18z"/>',
    bag: '<rect x="18" y="36" width="64" height="52" rx="7"/><path d="M34 36v-8a16 16 0 0 1 32 0v8"/>',
    ring: '<circle cx="50" cy="62" r="24"/><path d="M38 30l12-18 12 18-12 9z"/>'
  };
  const HP = [["#14305E", "#2F7BFF"], ["#0E2240", "#5FA8FF"], ["#1B2740", "#7C93B8"], ["#102A4F", "#00A8F0"], ["#18213A", "#4C6FB0"], ["#0B2A55", "#1E88FF"]];
  const FP = [["#FFC2DA", "#FF6FA5"], ["#FFD3E6", "#E0457B"], ["#E9D5FF", "#B07CF0"], ["#FFD8CE", "#F0877A"], ["#FFD9EC", "#D63384"], ["#F4CCF4", "#C26AD6"]];

  function art(item, theme, i) {
    i = i || 0;
    const u = Math.random().toString(36).slice(2, 8);
    const pal = theme === "homme" ? HP : FP, c = pal[i % pal.length];
    const deco = theme === "homme"
      ? `<pattern id="p${u}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="2" height="16" fill="#fff" opacity=".07"/></pattern><rect width="300" height="400" fill="url(#p${u})"/><path d="M0 310L300 226V400H0z" fill="#000" opacity=".2"/><circle cx="150" cy="160" r="98" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="2"/><circle cx="150" cy="160" r="72" fill="#fff" fill-opacity=".07"/>`
      : `<circle cx="250" cy="56" r="92" fill="#fff" opacity=".24"/><circle cx="26" cy="334" r="112" fill="#fff" opacity=".16"/><circle cx="150" cy="160" r="80" fill="#fff" opacity=".3"/><path d="M0 292C80 250 160 334 300 270V400H0z" fill="#fff" opacity=".2"/>`;
    return `<svg class="art" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect width="300" height="400" fill="url(#g${u})"/>${deco}<g transform="translate(90 100) scale(1.2)" fill="none" stroke="#fff" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round">${G[item.icon] || G.sparkle}</g></svg>`;
  }
  const visual = (item, theme, i) => item.img ? `<img class="photo" src="${esc(item.img)}" alt="${esc(item.name)}" loading="lazy">` : art(item, theme, i);

  /* ---------- état ---------- */
  const state = { sub: { homme: "Tous", femme: "Toutes", shop: "Tout" }, favOnly: false, draft: "", size: "", qty: 1 };
  const favs = () => store.get("favs", []);
  const cart = () => store.get("cart", []);
  const catItems = c => D.categories[c].items;
  const findItem = id => { for (const c of ["homme", "femme"]) { const x = catItems(c).find(i => i.id === id); if (x) return { item: x, cat: c }; } const p = D.shop.items.find(i => i.id === id); return p ? { item: p, cat: "shop" } : null; };
  const cartCount = () => cart().reduce((n, l) => n + l.qty, 0);

  /* ---------- liens de contact ---------- */
  const waURL = m => `https://wa.me/${S.whatsapp}?text=${enc(m)}`;
  const hello = `Bonjour ${S.name}, `;
  function openURL(u) { const a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); }
  function copy(t) { try { if (navigator.clipboard) return navigator.clipboard.writeText(t); } catch (e) {} const x = document.createElement("textarea"); x.value = t; document.body.appendChild(x); x.select(); try { document.execCommand("copy"); } catch (e) {} x.remove(); }
  let toastT;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2600); }

  function deliver(text, ch) {
    if (ch === "wa") openURL(waURL(text));
    else if (ch === "sms") location.href = `sms:${S.phone}?body=${enc(text)}`;
    else { copy(text); toast("Message copié : collez-le dans Messenger"); setTimeout(() => openURL(S.messenger), 700); }
  }

  /* ---------- feuilles (bottom sheets) ---------- */
  let sheetOpen = false, expecting = false, afterClose = null;
  function openSheet(html) {
    const root = $("#sheet-root");
    root.innerHTML = `<div class="backdrop" data-act="close"></div><section class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</section>`;
    if (!sheetOpen) history.pushState({ sheet: 1 }, "", location.href);
    sheetOpen = true; document.body.style.overflow = "hidden";
  }
  function hideSheetDOM() { $("#sheet-root").innerHTML = ""; document.body.style.overflow = ""; }
  function closeSheet(cb) {
    if (!sheetOpen) { if (cb) cb(); return; }
    hideSheetDOM(); sheetOpen = false; expecting = true; afterClose = cb || null; history.back();
  }
  addEventListener("popstate", () => {
    if (sheetOpen) { hideSheetDOM(); sheetOpen = false; return; }
    if (expecting) { expecting = false; const f = afterClose; afterClose = null; if (f) f(); }
  });
  addEventListener("keydown", e => { if (e.key === "Escape" && sheetOpen) closeSheet(); });

  /* ---------- thèmes ---------- */
  const THEME_COLOR = { brand: "#0A0A0B", homme: "#060C16", femme: "#FFF0F6" };
  let lastTheme = "brand", px = innerWidth / 2, py = innerHeight / 2;
  addEventListener("pointerdown", e => { px = e.clientX; py = e.clientY; }, true);
  const themeFor = r => r === "homme" ? "homme" : (r === "femme" || r === "boutique") ? "femme" : r === "messages" ? lastTheme : "brand";

  /* ---------- barre du haut & du bas ---------- */
  function barHTML(r) {
    const cartBtn = `<button class="icon-btn" data-act="cart-open" aria-label="Panier">${ic.cart}${cartCount() ? `<span class="badge">${cartCount()}</span>` : ""}</button>`;
    if (r === "home") return `<img class="bar-logo" src="icons/icon-96.png" alt=""><h1 class="bar-title brand">${esc(S.name)}</h1><button class="icon-btn" data-act="wa" data-msg="${esc(hello)}" aria-label="WhatsApp">${ic.wa}</button>`;
    const titles = { vitrines: "Vitrines", homme: D.categories.homme.title, femme: D.categories.femme.title, boutique: D.shop.title, messages: "Messages", infos: "Infos & contact" };
    const back = `<button class="icon-btn" data-act="back" aria-label="Retour">${ic.back}</button>`;
    let right = "";
    if (r === "homme" || r === "femme") right = `<button class="icon-btn ${state.favOnly ? "on" : ""}" data-act="favfilter" aria-label="Mes favoris" aria-pressed="${state.favOnly}">${state.favOnly ? ic.heartOn : ic.heart}</button>`;
    if (r === "boutique") right = cartBtn;
    return `${back}<h1 class="bar-title h">${esc(titles[r] || "")}</h1>${right}`;
  }
  function tabsHTML(r) {
    const act = r === "home" ? "home" : (r === "vitrines" || r === "homme" || r === "femme") ? "vitrines" : r;
    const T = [["home", "Accueil", ic.home], ["vitrines", "Vitrines", ic.scissors], ["boutique", "Boutique", ic.bag], ["messages", "Messages", ic.chat], ["infos", "Infos", ic.info]];
    return T.map(t => `<a class="tab ${act === t[0] ? "on" : ""}" href="#/${t[0] === "home" ? "" : t[0]}" ${act === t[0] ? 'aria-current="page"' : ""}>${t[2]}<span>${t[1]}</span></a>`).join("");
  }

  /* ---------- cartes ---------- */
  function cardHTML(item, cat, i) {
    const shop = cat === "shop", theme = shop ? "femme" : cat;
    const isFav = favs().includes(item.id);
    const price = shop ? `<span class="price">${esc(item.price || "Prix sur demande")}</span>` : "";
    const favBtn = shop ? `<button class="add" data-act="quick-add" data-id="${item.id}" aria-label="Ajouter ${esc(item.name)} au panier">${ic.plus}</button>`
      : `<button class="fav ${isFav ? "on" : ""}" data-act="fav" data-id="${item.id}" aria-label="Favori" aria-pressed="${isFav}">${isFav ? ic.heartOn : ic.heart}</button>`;
    return `<div class="card ${shop ? "prod" : ""}" role="button" tabindex="0" style="animation-delay:${Math.min(i, 12) * 45}ms" data-act="${shop ? "open-product" : "open-style"}" data-id="${item.id}" aria-label="${esc(item.name)}">
      ${visual(item, theme, i)}<div class="meta"><small>${esc(item.sub)}</small><b>${esc(item.name)}</b>${price}</div>${favBtn}</div>`;
  }
  const chipsHTML = (scope, subs) => `<div class="chips" role="tablist">${subs.map(s => `<button class="chip ${state.sub[scope] === s ? "on" : ""}" role="tab" data-act="chip" data-scope="${scope}" data-sub="${esc(s)}">${esc(s)}</button>`).join("")}</div>`;
  const demoNote = () => S.demoNotice ? `<div class="demo">${ic.info}<span>Aperçu : les visuels seront remplacés par les vraies photos du salon.</span></div>` : "";

  /* ---------- décors d'en-tête de catégorie ---------- */
  const heroArt = t => t === "homme"
    ? `<svg class="art" viewBox="0 0 400 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g fill="none" stroke="#5FA8FF" stroke-opacity=".35" stroke-width="2"><path d="M260 0L400 140M290 0L400 110M320 0L400 80M350 0L400 50"/></g><g fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(270 40) scale(1.1)">${G.scissors}</g></svg>`
    : `<svg class="art" viewBox="0 0 400 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><circle cx="350" cy="30" r="90" fill="#fff" opacity=".28"/><circle cx="300" cy="170" r="60" fill="#fff" opacity=".2"/><g fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(278 34) scale(1.15)">${G.flower}</g></svg>`;

  /* ---------- vues ---------- */
  const views = {
    home() {
      const shopTeaser = D.shop.items.slice(0, 6).map((it, i) => cardHTML(it, "shop", i)).join("");
      return `
      <section class="hero">
        <img class="hero-img" src="img/cover.jpg" alt="Nathy Beauty Hair">
        <div class="hero-in">
          <h2 class="h">${esc(S.tagline)}</h2>
          <p>${esc(S.tagline2)}</p>
          <div class="btn-row">
            <button class="btn primary" data-act="wa" data-msg="${esc(hello + "je souhaite prendre rendez-vous. Pouvez-vous me communiquer vos disponibilités ?")}">${ic.wa} Réserver</button>
            <a class="btn line" href="tel:${S.phone}">${ic.phone} Appeler</a>
          </div>
        </div>
      </section>

      <section class="sec">
        <div class="sec-h"><div><p class="eyebrow">Vitrines</p><h2 class="h">Votre univers</h2></div></div>
        <div class="univers">
          <a class="u-card homme" href="#/homme">
            <svg class="u-art" viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="#5FA8FF" stroke-opacity=".3" stroke-width="2"><path d="M80 0L200 120M110 0L200 90M140 0L200 60"/></g><g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(72 8) scale(.95)">${G.razor}</g></svg>
            <small>Coupes &amp; barbe</small><h3>Homme</h3><p>Dégradés, barbe, style</p><span class="go">Voir la vitrine →</span>
          </a>
          <a class="u-card femme" href="#/femme">
            <svg class="u-art" viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="170" cy="30" r="70" fill="#fff" opacity=".28"/><circle cx="20" cy="220" r="80" fill="#fff" opacity=".2"/><g fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(70 6) scale(1)">${G.flower}</g></svg>
            <small>Coiffures &amp; soins</small><h3>Femme</h3><p>Tresses, tissages, soins</p><span class="go">Voir la vitrine →</span>
          </a>
        </div>
      </section>

      <section class="sec">
        <div class="quick">
          <button class="q" data-act="chatfill" data-msg="${esc(hello + "j'aimerais un conseil coiffure : ")}"><i>${ic.sparkle}</i>Conseil coiffure</button>
          <a class="q" href="#/boutique"><i>${ic.bag}</i>Commander un produit</a>
          <button class="q" data-act="chatfill" data-msg="${esc(hello + "je souhaite prendre rendez-vous le ... à ... pour : ")}"><i>${ic.clock}</i>Prendre rendez-vous</button>
        </div>
      </section>

      <section class="sec">
        <div class="sec-h"><div><p class="eyebrow">${esc(S.tagline2)}</p><h2 class="h">La boutique</h2></div><a href="#/boutique">Tout voir →</a></div>
        <div class="hscroll">${shopTeaser}</div>
      </section>

      <section class="sec">
        <div class="sec-h"><div><p class="eyebrow">Restons en contact</p><h2 class="h">Suivez-nous</h2></div></div>
        <div class="social">
          <a class="btn ghost" href="${esc(S.facebook)}" target="_blank" rel="noopener">${ic.fb} Facebook</a>
          <button class="btn ghost" data-act="send-ch" data-ch="msgr" data-msg="${esc(hello)}">${ic.msgr} Messenger</button>
          ${S.instagram ? `<a class="btn ghost" href="${esc(S.instagram)}" target="_blank" rel="noopener">${ic.ig} Instagram</a>` : ""}
          <a class="btn ghost" href="tel:${S.phone}">${ic.phone} ${esc(S.phoneDisplay)}</a>
        </div>
      </section>
      <p class="fine">${esc(S.facebookFollowers)} abonnés sur Facebook</p>`;
    },

    vitrines() {
      return `<section class="split">
        <a class="half homme" href="#/homme">
          <svg class="art" viewBox="0 0 400 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g stroke="#5FA8FF" stroke-opacity=".28" stroke-width="2"><path d="M200 0L400 200M240 0L400 160M280 0L400 120M320 0L400 80"/></g><g fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(262 40) scale(1.3)">${G.razor}</g></svg>
          <h2>Homme</h2><p>Dégradés · Barbe · Style</p><span class="go">Entrer ${ic.back.replace("<svg", '<svg style="width:16px;height:16px;transform:rotate(180deg)"')}</span>
        </a>
        <a class="half femme" href="#/femme">
          <svg class="art" viewBox="0 0 400 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><circle cx="330" cy="70" r="120" fill="#fff" opacity=".26"/><circle cx="60" cy="280" r="110" fill="#fff" opacity=".18"/><g fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(262 60) scale(1.3)">${G.flower}</g></svg>
          <h2>Femme</h2><p>Tresses · Tissages · Soins</p><span class="go">Entrer ${ic.back.replace("<svg", '<svg style="width:16px;height:16px;transform:rotate(180deg)"')}</span>
        </a>
      </section>`;
    },

    category(c) {
      const cat = D.categories[c], sub = state.sub[c], fv = favs();
      let list = catItems(c).filter(i => (sub === cat.subs[0] || i.sub === sub) && (!state.favOnly || fv.includes(i.id)));
      const grid = list.length ? list.map((it, i) => cardHTML(it, c, i)).join("") : `<p class="empty">${state.favOnly ? "Aucun favori pour le moment. Touchez le cœur d'une coiffure pour l'enregistrer." : "Aucune coiffure dans cette catégorie."}</p>`;
      return `<section class="cat-hero">${heroArt(c)}<p class="eyebrow">Vitrine · ${catItems(c).length} coiffures</p><h1 class="h">${esc(cat.label)}</h1><p>${esc(cat.tagline)}</p></section>
        ${chipsHTML(c, cat.subs)}<div class="grid" id="grid">${grid}</div>${demoNote()}
        <div class="stack" style="padding-top:22px"><button class="btn primary block" data-act="chatfill" data-msg="${esc(hello + "j'aimerais un conseil pour une coiffure " + cat.label.toLowerCase() + " : ")}">${ic.sparkle} Demander conseil</button></div>`;
    },

    boutique() {
      const sub = state.sub.shop;
      const list = D.shop.items.filter(i => sub === "Tout" || i.sub === sub);
      return `<div class="shop-banner">${ic.bag}<div><b>Commandez en quelques touches</b><span>Ajoutez au panier puis envoyez votre commande par WhatsApp ou par message.</span></div></div>
        ${chipsHTML("shop", D.shop.subs)}<div class="grid" id="grid">${list.map((it, i) => cardHTML(it, "shop", i)).join("")}</div>${demoNote()}`;
    },

    messages() {
      const hist = store.get("chat", []), ch = store.get("channel", "wa"), name = store.get("name", "");
      const bubbles = hist.map(m => `<div class="bub me">${esc(m.text)}<small>Envoyé via ${m.ch === "wa" ? "WhatsApp" : m.ch === "sms" ? "SMS" : "Messenger"} · ${new Date(m.t).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</small></div>`).join("");
      const Q = [["Commander un produit", hello + "je souhaite commander un produit de la boutique : "], ["Demander conseil", hello + "j'aimerais un conseil coiffure : "], ["Prendre rendez-vous", hello + "je souhaite prendre rendez-vous le ... à ... pour : "], ["Connaître les prix", hello + "pouvez-vous m'indiquer vos tarifs pour : "]];
      return `<div class="chat">
        <div class="channels" role="radiogroup" aria-label="Envoyer via">
          <button class="chan ${ch === "wa" ? "on" : ""}" role="radio" aria-checked="${ch === "wa"}" data-act="channel" data-ch="wa">${ic.wa} WhatsApp</button>
          <button class="chan ${ch === "msgr" ? "on" : ""}" role="radio" aria-checked="${ch === "msgr"}" data-act="channel" data-ch="msgr">${ic.msgr} Messenger</button>
          <button class="chan ${ch === "sms" ? "on" : ""}" role="radio" aria-checked="${ch === "sms"}" data-act="channel" data-ch="sms">${ic.sms} SMS</button>
        </div>
        <div class="msgs" id="msgs">
          <div class="note">Écrivez votre message ci-dessous : il est transmis directement au salon par le canal choisi (commande, conseil ou rendez-vous).</div>
          ${bubbles}
        </div>
        <div class="quicks">${Q.map(q => `<button class="chip" data-act="quick" data-msg="${esc(q[1])}">${esc(q[0])}</button>`).join("")}</div>
        <div class="composer">
          <input class="field" id="who" placeholder="Votre prénom (optionnel)" value="${esc(name)}" autocomplete="given-name" aria-label="Votre prénom">
          <div class="row"><textarea class="field" id="msg" rows="1" placeholder="Votre message…" aria-label="Votre message">${esc(state.draft)}</textarea><button class="send" data-act="send" aria-label="Envoyer">${ic.send}</button></div>
        </div></div>`;
    },

    infos() {
      const rows = [];
      rows.push(`<a class="rowi" href="tel:${S.phone}"><i>${ic.phone}</i><div><b>${esc(S.phoneDisplay)}</b><span>Appeler le salon</span></div></a>`);
      rows.push(`<button class="rowi" style="border:0;background:none;width:100%;text-align:left;color:inherit;border-bottom:1px solid var(--line)" data-act="wa" data-msg="${esc(hello)}"><i>${ic.wa}</i><div><b>WhatsApp</b><span>Écrire au salon</span></div></button>`);
      rows.push(`<a class="rowi" href="${esc(S.facebook)}" target="_blank" rel="noopener"><i>${ic.fb}</i><div><b>Facebook</b><span>${esc(S.name)} · ${esc(S.facebookFollowers)} abonnés</span></div></a>`);
      if (S.instagram) rows.push(`<a class="rowi" href="${esc(S.instagram)}" target="_blank" rel="noopener"><i>${ic.ig}</i><div><b>Instagram</b><span>Nathy Beauty Hair</span></div></a>`);
      if (S.address) rows.push(`<a class="rowi" href="https://www.google.com/maps/search/?api=1&query=${enc(S.address)}" target="_blank" rel="noopener"><i>${ic.pin}</i><div><b>Adresse</b><span>${esc(S.address)}</span></div></a>`);
      if (S.hours && S.hours.length) rows.push(`<div class="rowi"><i>${ic.clock}</i><div><b>Horaires</b>${S.hours.map(h => `<span>${esc(h[0])} : ${esc(h[1])}</span><br>`).join("")}</div></div>`);
      return `<div class="card-info"><div class="id"><img src="icons/icon-192.png" alt=""><div><h2 class="h">${esc(S.name)}</h2><p>${esc(S.tagline)}<br>${esc(S.tagline2)}</p></div></div><div class="rows">${rows.join("")}</div></div>
        <div class="stack" style="padding-top:16px">
          ${deferredPrompt ? `<button class="btn primary block" data-act="install">${ic.download} Installer l'application</button>` : ""}
          <button class="btn ghost block" data-act="share">${ic.share} Partager l'application</button>
        </div><p class="fine">Version 1.0</p>`;
    }
  };

  /* ---------- rendu & routage ---------- */
  const parse = () => (location.hash.replace(/^#\/?/, "").split("?")[0]) || "home";
  function paint(r, t) {
    const root = document.documentElement; root.dataset.theme = t;
    $('meta[name="theme-color"]').setAttribute("content", THEME_COLOR[t]);
    const v = r === "homme" || r === "femme" ? views.category(r) : (views[r] ? views[r]() : views.home());
    $("#bar").innerHTML = barHTML(r in views || r === "homme" || r === "femme" ? r : "home");
    $("#view").innerHTML = v;
    $("#tabs").innerHTML = tabsHTML(r in views || r === "homme" || r === "femme" ? r : "home");
    scrollTo(0, 0);
    if (r === "messages") { const m = $("#msgs"); if (m) m.lastElementChild && m.lastElementChild.scrollIntoView({ block: "end" }); autosize(); }
  }
  function render() {
    const r = parse(), t = themeFor(r);
    if (t !== lastTheme && document.startViewTransition && !reduce) {
      const vt = document.startViewTransition(() => paint(r, t));
      vt.ready.then(() => {
        const R = Math.hypot(Math.max(px, innerWidth - px), Math.max(py, innerHeight - py));
        document.documentElement.animate({ clipPath: [`circle(0px at ${px}px ${py}px)`, `circle(${R}px at ${px}px ${py}px)`] },
          { duration: 700, easing: "cubic-bezier(.2,.75,.2,1)", pseudoElement: "::view-transition-new(root)" });
      }).catch(() => {});
    } else paint(r, t);
    lastTheme = t;
  }
  addEventListener("hashchange", () => closeSheetThen(render));
  function closeSheetThen(f) { if (sheetOpen) { hideSheetDOM(); sheetOpen = false; } f(); }
  const refreshBar = () => { const r = parse(); $("#bar").innerHTML = barHTML(r in views || r === "homme" || r === "femme" ? r : "home"); };
  const refreshGrid = () => { const r = parse(); const v = r === "boutique" ? views.boutique() : views.category(r); $("#view").innerHTML = v; };

  /* ---------- feuilles de détail ---------- */
  function styleSheet(id) {
    const f = findItem(id); if (!f) return; const { item, cat } = f, theme = cat, fv = favs().includes(id), i = catItems(cat).indexOf(item);
    openSheet(`<button class="sheet-x" data-act="close" aria-label="Fermer">${ic.close}</button>
      <div class="s-art">${visual(item, theme, i)}</div>
      <div class="s-body"><span class="tag">${esc(D.categories[cat].label)} · ${esc(item.sub)}</span><h2 class="h">${esc(item.name)}</h2><p>${esc(item.desc)}</p></div>
      <div class="stack">
        <button class="btn wa block" data-act="wa" data-msg="${esc(hello + "je souhaite la coiffure « " + item.name + " » (" + D.categories[cat].label + "). Pouvez-vous m'indiquer le prix et un créneau disponible ? Merci.")}">${ic.wa} Réserver cette coiffure</button>
        <button class="btn primary block" data-act="wa" data-msg="${esc(hello + "j'aimerais un conseil au sujet de la coiffure « " + item.name + " » : ")}">${ic.sparkle} Demander conseil</button>
        <div class="btn-row"><button class="btn ghost" data-act="chatfill" data-msg="${esc(hello + "je souhaite la coiffure « " + item.name + " ». ")}">${ic.chat} Message dans l'appli</button>
        <button class="btn ghost" data-act="fav-sheet" data-id="${id}" id="favs">${fv ? ic.heartOn : ic.heart} Favori</button></div>
      </div>`);
  }
  function productSheet(id) {
    const f = findItem(id); if (!f) return; const { item } = f, i = D.shop.items.indexOf(item);
    state.size = ""; state.qty = 1;
    openSheet(`<button class="sheet-x" data-act="close" aria-label="Fermer">${ic.close}</button>
      <div class="s-art">${visual(item, "femme", i)}</div>
      <div class="s-body"><span class="tag">${esc(item.sub)}</span><h2 class="h">${esc(item.name)}</h2><p>${esc(item.desc)}</p><b>${esc(item.price || "Prix sur demande")}</b></div>
      <div class="stack">
        ${item.sizes && item.sizes.length ? `<div><div class="lbl">Taille</div><div class="sizes">${item.sizes.map(s => `<button class="size" data-act="size" data-size="${s}">${s}</button>`).join("")}</div></div>` : ""}
        <div><div class="lbl">Quantité</div><div class="stepper"><button data-act="qty" data-d="-1" aria-label="Moins">${ic.minus}</button><span id="qty">1</span><button data-act="qty" data-d="1" aria-label="Plus">${ic.plus}</button></div></div>
        <button class="btn primary block" style="margin-top:8px" data-act="add" data-id="${id}">${ic.cart} Ajouter au panier</button>
        <button class="btn wa block" data-act="order-now" data-id="${id}">${ic.wa} Commander sur WhatsApp</button>
      </div>`);
  }
  function cartSheet() {
    const c = cart();
    if (!c.length) { openSheet(`<button class="sheet-x" data-act="close" aria-label="Fermer">${ic.close}</button><div class="s-body" style="padding-top:34px;text-align:center"><h2 class="h">Panier vide</h2><p>Ajoutez des articles depuis la boutique.</p><button class="btn primary" data-act="goshop">Voir la boutique</button></div>`); return; }
    const lines = c.map((l, k) => { const f = findItem(l.id); if (!f) return ""; const it = f.item, i = D.shop.items.indexOf(it);
      return `<div class="cline"><div class="th">${visual(it, "femme", i)}</div><div><b>${esc(it.name)}</b><small>${l.size ? "Taille " + esc(l.size) + " · " : ""}${esc(it.price || "Prix sur demande")}</small></div>
        <div class="ctrl"><div class="stepper"><button data-act="cqty" data-k="${k}" data-d="-1" aria-label="Moins">${ic.minus}</button><span>${l.qty}</span><button data-act="cqty" data-k="${k}" data-d="1" aria-label="Plus">${ic.plus}</button></div><button class="del" data-act="cdel" data-k="${k}">${ic.trash} Retirer</button></div></div>`; }).join("");
    openSheet(`<button class="sheet-x" data-act="close" aria-label="Fermer">${ic.close}</button><div class="s-body" style="padding-top:22px"><p class="eyebrow">Votre sélection</p><h2 class="h">Panier (${cartCount()})</h2></div>
      <div class="lines">${lines}</div>
      <div class="stack" style="padding-top:14px"><input class="field" id="cname" placeholder="Votre prénom" value="${esc(store.get("name", ""))}" autocomplete="given-name"><textarea class="field" id="cnote" rows="2" placeholder="Précision (couleur, livraison…) — optionnel"></textarea>
        <button class="btn wa block" data-act="cart-send" data-ch="wa">${ic.wa} Envoyer la commande sur WhatsApp</button>
        <div class="btn-row"><button class="btn ghost" data-act="cart-send" data-ch="msgr">${ic.msgr} Messenger</button><button class="btn ghost" data-act="cart-send" data-ch="app">${ic.chat} Message dans l'appli</button></div></div>`);
  }
  function orderText(lines, name, note) {
    let t = `${hello}je souhaite commander :\n` + lines.map(l => { const f = findItem(l.id); return f ? `• ${l.qty} × ${f.item.name}${l.size ? " (taille " + l.size + ")" : ""}` : ""; }).join("\n");
    if (note) t += `\nPrécision : ${note}`;
    if (name) t += `\nNom : ${name}`;
    return t + "\nMerci de me confirmer la disponibilité et le prix.";
  }
  function addToCart(id, size, qty) {
    const c = cart(), k = c.findIndex(l => l.id === id && l.size === size);
    if (k >= 0) c[k].qty += qty; else c.push({ id, size, qty });
    store.set("cart", c); refreshBar();
  }

  /* ---------- actions ---------- */
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-act]"); if (!el) return;
    const d = el.dataset, a = d.act;
    switch (a) {
      case "close": closeSheet(); break;
      case "back": history.length > 1 && !(parse() === "home") ? history.back() : (location.hash = "#/"); break;
      case "open-style": styleSheet(d.id); break;
      case "open-product": productSheet(d.id); break;
      case "fav": { e.stopPropagation(); toggleFav(d.id); el.classList.toggle("on"); el.innerHTML = el.classList.contains("on") ? ic.heartOn : ic.heart; el.setAttribute("aria-pressed", el.classList.contains("on")); if (state.favOnly) refreshGrid(); break; }
      case "fav-sheet": { toggleFav(d.id); const on = favs().includes(d.id); el.innerHTML = (on ? ic.heartOn : ic.heart) + " Favori"; toast(on ? "Ajouté aux favoris" : "Retiré des favoris"); break; }
      case "favfilter": state.favOnly = !state.favOnly; refreshBar(); refreshGrid(); break;
      case "chip": state.sub[d.scope] = d.sub; refreshGrid(); { const c = $(".chip.on"); c && c.scrollIntoView({ inline: "center", block: "nearest" }); } break;
      case "wa": openURL(waURL(d.msg || hello)); break;
      case "send-ch": deliver(d.msg || hello, d.ch); break;
      case "chatfill": state.draft = d.msg || ""; closeSheet(() => { if (parse() === "messages") render(); else location.hash = "#/messages"; }); break;
      case "quick": state.draft = d.msg; { const m = $("#msg"); m.value = d.msg; m.focus(); autosize(); } break;
      case "channel": store.set("channel", d.ch); $$(".chan").forEach(b => { const on = b.dataset.ch === d.ch; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); }); break;
      case "send": sendChat(); break;
      case "quick-add": { e.stopPropagation(); const it = findItem(d.id).item; if (it.sizes && it.sizes.length) productSheet(d.id); else { addToCart(d.id, "", 1); toast(it.name + " ajouté au panier"); } break; }
      case "size": state.size = d.size; $$(".size").forEach(b => b.classList.toggle("on", b === el)); break;
      case "qty": state.qty = Math.max(1, Math.min(20, state.qty + (+d.d))); $("#qty").textContent = state.qty; break;
      case "add": { const it = findItem(d.id).item; if (it.sizes && it.sizes.length && !state.size) { toast("Choisissez une taille"); break; } addToCart(d.id, state.size, state.qty); closeSheet(() => toast(it.name + " ajouté au panier")); break; }
      case "order-now": { const it = findItem(d.id).item; if (it.sizes && it.sizes.length && !state.size) { toast("Choisissez une taille"); break; } openURL(waURL(orderText([{ id: d.id, size: state.size, qty: state.qty }], store.get("name", ""), ""))); break; }
      case "cart-open": cartSheet(); break;
      case "goshop": closeSheet(() => { location.hash = "#/boutique"; }); break;
      case "cqty": { const c = cart(), l = c[+d.k]; l.qty = Math.max(1, Math.min(20, l.qty + (+d.d))); store.set("cart", c); closeSheetKeep(); break; }
      case "cdel": { const c = cart(); c.splice(+d.k, 1); store.set("cart", c); closeSheetKeep(); break; }
      case "cart-send": {
        const name = ($("#cname").value || "").trim(), note = ($("#cnote").value || "").trim(); if (name) store.set("name", name);
        const text = orderText(cart(), name, note);
        if (d.ch === "app") { state.draft = text; closeSheet(() => { if (parse() === "messages") render(); else location.hash = "#/messages"; }); }
        else deliver(text, d.ch);
        break;
      }
      case "install": installApp(); break;
      case "share": shareApp(); break;
    }
  });
  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches('.card[role="button"]')) { e.preventDefault(); e.target.click(); }
    if (e.key === "Enter" && !e.shiftKey && e.target.id === "msg" && matchMedia("(hover:hover)").matches) { e.preventDefault(); sendChat(); }
  });
  document.addEventListener("input", e => {
    if (e.target.id === "msg") { state.draft = e.target.value; autosize(); }
    if (e.target.id === "who") store.set("name", e.target.value.trim());
  });
  function closeSheetKeep() { // met à jour le panier sans refermer la feuille
    const y = $(".sheet") ? $(".sheet").scrollTop : 0; sheetOpen = false; $("#sheet-root").innerHTML = ""; cartSheet(); sheetOpen = true; refreshBar(); const s = $(".sheet"); if (s) s.scrollTop = y;
  }
  function toggleFav(id) { const f = favs(), k = f.indexOf(id); if (k >= 0) f.splice(k, 1); else f.push(id); store.set("favs", f); }
  function autosize() { const m = $("#msg"); if (!m) return; m.style.height = "auto"; m.style.height = Math.min(m.scrollHeight, 130) + "px"; }
  function sendChat() {
    const m = $("#msg"), text = (m.value || "").trim(); if (!text) { toast("Écrivez votre message"); return; }
    const name = (store.get("name", "") || "").trim(), ch = store.get("channel", "wa");
    const hist = store.get("chat", []); hist.push({ t: Date.now(), text, ch }); store.set("chat", hist.slice(-60));
    state.draft = ""; m.value = ""; autosize();
    const box = $("#msgs"), b = document.createElement("div"); b.className = "bub me";
    b.innerHTML = `${esc(text)}<small>Envoyé via ${ch === "wa" ? "WhatsApp" : ch === "sms" ? "SMS" : "Messenger"} · ${new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</small>`;
    box.appendChild(b); b.scrollIntoView({ block: "end", behavior: "smooth" });
    deliver(name ? `${text}\n— ${name}` : text, ch);
  }

  /* ---------- installation & partage ---------- */
  let deferredPrompt = null;
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; if (parse() === "infos") render(); });
  addEventListener("appinstalled", () => { deferredPrompt = null; toast("Application installée"); });
  async function installApp() { if (!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; render(); }
  async function shareApp() {
    const data = { title: S.name, text: S.tagline + " — " + S.name, url: location.href.split("#")[0] };
    try { if (navigator.share) await navigator.share(data); else { copy(data.url); toast("Lien copié"); } } catch (e) {}
  }

  /* ---------- démarrage ---------- */
  render();
  const splash = $("#splash"), t0 = performance.now();
  const hideSplash = () => splash.classList.add("hide");
  addEventListener("load", () => setTimeout(hideSplash, Math.max(0, 2500 - (performance.now() - t0))));
  splash.addEventListener("click", () => { if (performance.now() - t0 > 1200) hideSplash(); });
  setTimeout(hideSplash, 4500);

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(() => {});
  window.__nbh = { render, store };
})();
