<script lang="ts">
 import { onMount } from "svelte"; import { goto } from "$app/navigation"; import { session, restoreSession, logout } from "../../lib/auth.svelte";
 let {children}=$props();
 onMount(()=>{restoreSession();if(!session.token)goto("/login");});
</script>
{#if session.token}<div class="admin-head"><div><small>WORKSPACE / KOPI RUANG</small><h1>Dashboard pengelola</h1><p>{session.email}</p></div><button onclick={logout}>Keluar ↗</button></div>{@render children()}{:else}<p>Memeriksa sesi admin...</p>{/if}
<style>.admin-head{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d8cbbb;padding-bottom:20px;margin-bottom:30px}.admin-head small{font:10px 'DM Mono';letter-spacing:2px;color:#a15c38}.admin-head h1{font:36px 'Playfair Display';margin:8px 0}.admin-head p{font-size:12px;color:#817368}.admin-head button{background:#30251e;color:white;border:0;padding:12px 18px;cursor:pointer}</style>
