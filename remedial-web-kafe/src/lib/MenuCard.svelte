<script lang="ts">
  import type { Menu } from "./api";
  let { menu }: { menu: Menu } = $props();
  const available = $derived(menu.stok > 0);
</script>
<article class:empty={!available} class="menu-card">
  <div class="card-top"><span>{menu.kategori}</span><b>{available ? `STOK ${menu.stok}` : "HABIS"}</b></div>
  <div class="dish-mark">{menu.kategori === "Makanan" ? "✳" : "◉"}</div>
  <h3>{menu.nama}</h3>
  <div class="card-bottom"><strong>Rp {menu.harga.toLocaleString("id-ID")}</strong><small>{available ? "Tersedia hari ini" : "Segera hadir kembali"}</small></div>
</article>
<style>
.menu-card{background:#e9dfd1;padding:24px;min-height:245px;display:flex;flex-direction:column;border:1px solid #dfd2c1}.card-top,.card-bottom{display:flex;justify-content:space-between;align-items:center}.card-top{font:10px 'DM Mono';letter-spacing:1px;color:#8a7563}.card-top b{font-weight:400;color:#56724c}.dish-mark{height:95px;display:grid;place-items:center;font-size:54px;color:#b56a42}.menu-card h3{font:24px 'Playfair Display';margin:0 0 22px}.card-bottom strong{font-size:14px}.card-bottom small{font-size:10px;color:#8b7a6b}.empty .dish-mark,.empty .card-top b{color:#a15c38}
</style>
