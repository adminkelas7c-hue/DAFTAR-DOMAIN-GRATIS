const NOMOR_WA = "62895321155104";
const $ = id => document.getElementById(id);

$("domain").addEventListener("input", e => {
  e.target.value = e.target.value.toLowerCase().replace(/\s+/g, "-");
});

$("formulir").addEventListener("submit", e => {
  e.preventDefault();
  const pesan = [
    "*PENDAFTARAN DOMAIN GRATIS*",
    "",
    "Nama: " + $("nama").value.trim(),
    "Email: " + $("email").value.trim(),
    "Domain: " + $("domain").value + $("ekstensi").value,
    "Tujuan: " + document.querySelector('input[name="tujuan"]:checked').value,
    "Deskripsi: " + $("deskripsi").value.trim(),
    "Persetujuan S&K: Ya"
  ].join("\n");
  const url = "https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(pesan);
  $("linkWa").href = url;
  $("formulir").style.display = "none";
  $("sukses").style.display = "block";
  $("sukses").focus();
  window.open(url, "_blank", "noopener");
});

// Efek miring 3D pada beranda (hanya untuk perangkat dengan mouse)
if (matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) {
  document.querySelectorAll(".tilt").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateX(${-y*7}deg) rotateY(${x*7}deg)`;
    });
    el.addEventListener("mouseleave", () => el.style.transform = "");
  });
}
