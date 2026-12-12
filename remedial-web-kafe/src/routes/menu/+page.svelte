<script lang="ts">
  import { onMount } from "svelte";
  import MenuCard from "../../lib/MenuCard.svelte";
  import { listMenu, type Menu } from "../../lib/api";
  let menus = $state<Menu[]>([]);
  let loading = $state(true);
  let online = $state(false);
  let search = $state("");
  let category = $state("Semua");
  const fallback: Menu[] = [
    {id:1,nama:"Es Kopi Aren",kategori:"Kopi",harga:22000,stok:12},
    {id:2,nama:"Matcha Cloud",kategori:"Non-Kopi",harga:26000,stok:0},
    {id:3,nama:"Butter Croissant",kategori:"Makanan",harga:18000,stok:7}
  ];
  const filtered = $derived(menus.filter(m => m.nama.toLowerCase().includes(search.toLowerCase()) && (category==="Semua" || m.kategori===category)));
  onMount(async()=>{try{menus=await listMenu();online=true;}catch{menus=fallback;}finally{loading=false;}});
</script>
<div class="page-title"><div><p class="eyebrow">OUR SELECTION / 2026</p><h1>Menu <em>pilihan.</em></h1><p>Diracik setiap hari, disajikan untuk menemani harimu.</p></div><span class:offline={!online} class="status">{online?"● LIVE DATABASE":"● MODE OFFLINE"}</span></div>
<div class="filters"><input placeholder="Cari minuman atau makanan..." bind:value={search}/><select bind:value={category}><option>Semua</option><option>Kopi</option><option>Non-Kopi</option><option>Makanan</option></select></div>
<p class="count">{loading?"Memuat menu...":`${filtered.length} ITEM DITEMUKAN`}</p>
{#if filtered.length}<div class="grid">{#each filtered as item (item.id)}<MenuCard menu={item}/>{/each}</div>{:else}<div class="empty">Belum ada menu yang sesuai dengan pencarian.</div>{/if}
<style>
.eyebrow{font:10px 'DM Mono';letter-spacing:2px;color:#a15c38}.page-title{display:flex;justify-content:space-between;align-items:end;margin:20px 0 40px}.page-title h1{font:clamp(48px,7vw,76px) 'Playfair Display';margin:10px 0}.page-title h1 em{color:#a85e37}.page-title p{color:#817368}.status{font:10px 'DM Mono';letter-spacing:1px;color:#52744c}.status.offline{color:#b65c32}.filters{display:flex;gap:12px;margin-bottom:22px}.filters input,.filters select{padding:15px;background:#eee6da;border:1px solid #d8cbbb;font:13px 'DM Sans';color:#30251e}.filters input{flex:1}.count{font:10px 'DM Mono';letter-spacing:1.5px;color:#998777;margin:25px 0}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.empty{padding:50px;text-align:center;border:1px dashed #c9b9a8;color:#817368}
</style>
