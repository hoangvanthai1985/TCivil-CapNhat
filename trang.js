{
const $ = id => document.getElementById(id);
const BAI = Object.fromEntries(LOAT_VIDEO.flatMap(l => l.bai).map(b => [b.so, b]));
const phut = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const nutBai = s => `<button data-bai="${s}"><span>${BAI[s].ten}</span><time>${phut(BAI[s].dai)}</time></button>`;

// Phân hệ
$("ray").innerHTML = PHAN_HE.map(p =>
  `<button role="tab" id="nut-${p.ma}" aria-controls="o-${p.ma}" data-ma="${p.ma}"><img src="img/i/${p.ma}.svg" alt="">${p.ngan || p.ten}</button>`).join("");
$("cac-o").innerHTML = PHAN_HE.map(p => `
  <div class="o" role="tabpanel" id="o-${p.ma}" aria-labelledby="nut-${p.ma}" hidden>
    <img src="img/${p.ma}.jpg" loading="lazy" width="1200" height="675" alt="Màn hình phân hệ ${p.ten} trong AutoCAD">
    <div class="hai">
      <div><h3>${p.ten}</h3><p class="cau">${p.cau}</p><ul>${p.y.map(y => `<li>${y}</li>`).join("")}</ul></div>
      <div><strong>Video hướng dẫn</strong>${p.video.length
        ? `<div class="bai">${p.video.map(nutBai).join("")}</div>`
        : `<p class="chua">Video của phần này đang được quay. Trong lúc chờ, bấm Trợ giúp trên bảng của phần mềm để đọc hướng dẫn.</p>`}</div>
    </div>
  </div>`).join("");
$("them").innerHTML = THEM.map(t => `<div id="${t.ma}"><img src="img/i/${t.ma}.svg" alt=""><h3>${t.ten}</h3><p>${t.cau}</p><div class="bai">${t.video.map(nutBai).join("")}</div></div>`).join("");

function chon(ma) {
  for (const p of PHAN_HE) {
    const n = $("nut-" + p.ma), dung = p.ma === ma;
    n.setAttribute("aria-selected", dung);
    n.tabIndex = dung ? 0 : -1;
    $("o-" + p.ma).hidden = !dung;
    if (dung) $("ray").scrollTo({ left: n.offsetLeft - $("ray").offsetLeft - 60 });
  }
}
$("ray").addEventListener("click", e => {
  const n = e.target.closest("button");
  if (!n) return;
  chon(n.dataset.ma);
  history.replaceState(null, "", "#" + n.dataset.ma);
});
$("ray").addEventListener("keydown", e => {
  const b = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!b) return;
  e.preventDefault();
  const i = PHAN_HE.findIndex(p => p.ma === document.activeElement.dataset.ma);
  const ma = PHAN_HE[(i + b + PHAN_HE.length) % PHAN_HE.length].ma;
  chon(ma);
  $("nut-" + ma).focus();
});

// Video
$("cac-loat").innerHTML = LOAT_VIDEO.map(l => `<div class="loat"><h3>${l.ten}</h3><div class="luoi">${l.bai.map(b =>
  `<button class="phim" data-bai="${b.so}"><b><img src="poster/${b.so}.jpg" loading="lazy" alt=""><i>${phut(b.dai)}</i></b>${b.ten}</button>`).join("")}</div></div>`).join("");

function chieu(so) {
  const b = BAI[so];
  if (!b) return;
  $("chieu-ten").textContent = b.ten;
  let v;
  if (b.yt) {
    v = document.createElement("iframe");
    v.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.yt)}?autoplay=1&rel=0&start=${b.giay || 0}&end=${(b.giay || 0) + b.dai + 1}`;
    v.allow = "autoplay; fullscreen; encrypted-media";
    v.allowFullscreen = true;
    v.title = b.ten;
  } else {
    v = document.createElement("video");
    v.src = `video/${b.so}.mp4`;
    v.poster = `poster/${b.so}.jpg`;
    v.controls = v.playsInline = true;
  }
  $("tren-yt").hidden = !b.yt;
  if (b.yt) $("tren-yt").href = `https://www.youtube.com/watch?v=${encodeURIComponent(b.yt)}&t=${b.giay || 0}s`;
  $("man").replaceChildren(v);
  if (!$("chieu").open) $("chieu").showModal();
  if (v.play) v.play().catch(() => {});
}
document.addEventListener("click", e => {
  const n = e.target.closest("[data-bai]");
  if (n) chieu(n.dataset.bai);
});
$("dong").addEventListener("click", () => $("chieu").close());
$("chieu").addEventListener("click", e => { if (e.target === $("chieu")) $("chieu").close(); });
$("chieu").addEventListener("close", () => $("man").replaceChildren());

// Địa chỉ: #san-nen mở phân hệ, #bai-1-3 mở video 1.3
function theoDiaChi() {
  const h = location.hash.slice(1);
  if (PHAN_HE.some(p => p.ma === h)) {
    chon(h);
    $("ray").parentElement.scrollIntoView();
  } else if (h.startsWith("bai-")) {
    $("video").scrollIntoView();
    chieu(h.slice(4).replace("-", "."));
  }
}
chon(PHAN_HE[0].ma);
theoDiaChi();
addEventListener("hashchange", theoDiaChi);

// Bản phát hành: hiện số có sẵn, rồi lấy số mới nhất từ tệp mà phần mềm cũng đọc
function hienBan(r) {
  document.querySelectorAll(".js-ban").forEach(e => e.textContent = r.phienBan);
  document.querySelectorAll(".js-tai").forEach(e => e.href = r.taiVe);
  $("mb").textContent = (r.dungLuong / 1e6).toFixed(0);
  $("ngay").textContent = r.ngay;
  $("sha").textContent = r.sha256;
  $("moi").replaceChildren(...r.noiDungMoi.map(t => Object.assign(document.createElement("li"), { textContent: t })));
}
hienBan(PHAT_HANH);
fetch(PHAT_HANH.url).then(r => r.json()).then(j => {
  const chu = new TextDecoder().decode(Uint8Array.from(atob(j.noiDung), c => c.charCodeAt(0)));
  const r = { ...PHAT_HANH, ...JSON.parse(chu) };
  if (r.taiVe.startsWith("https://raw.githubusercontent.com/hoangvanthai1985/TCivil-CapNhat/")) hienBan(r);
}).catch(() => {});
}
