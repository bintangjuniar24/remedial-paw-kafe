<script lang="ts">
  import { onMount } from "svelte";
  import { session, restoreSession, logout } from "../lib/auth.svelte";
  let { children } = $props();
  onMount(restoreSession);
</script>
<svelte:head><meta name="theme-color" content="#f4efe6" /><meta name="description" content="KOPI RUANG coffee and kitchen" /></svelte:head>
<header class="site-header">
  <a class="brand" href="/"><span class="brand-icon">KR</span><span>KOPI RUANG<small>COFFEE & KITCHEN</small></span></a>
  <nav><a href="/">Beranda</a><a href="/menu">Menu</a>{#if session.token}<a href="/admin/menu">Dashboard</a><button class="nav-button" onclick={logout}>Keluar</button>{:else}<a class="login-link" href="/login">Masuk Admin ↗</a>{/if}</nav>
</header>
<main>{@render children()}</main>
<footer><span>KOPI RUANG © 2026</span><span>BREWED WITH INTENTION.</span></footer>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap');
:global(*){box-sizing:border-box}:global(body){margin:0;background:#f4efe6;color:#29231e;font-family:'DM Sans',sans-serif}:global(a){color:inherit;text-decoration:none}.site-header{height:88px;padding:0 7vw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ddd3c5}.brand{display:flex;gap:12px;align-items:center;font-weight:800;letter-spacing:2px}.brand-icon{background:#33251d;color:#f4efe6;padding:12px;border-radius:50%;font-family:'Playfair Display';letter-spacing:0}.brand small{display:block;font:9px 'DM Mono';letter-spacing:2px;color:#94765c;margin-top:4px}nav{display:flex;gap:28px;align-items:center;font-size:13px}nav a:hover{color:#b65c32}.login-link{background:#30251e;color:#fff;padding:12px 17px;border-radius:3px}.nav-button{border:0;background:transparent;font:inherit;cursor:pointer}main{min-height:calc(100vh - 160px);padding:42px 7vw 80px}footer{display:flex;justify-content:space-between;padding:25px 7vw;border-top:1px solid #ddd3c5;color:#927e6c;font:10px 'DM Mono';letter-spacing:1.5px}
</style>
