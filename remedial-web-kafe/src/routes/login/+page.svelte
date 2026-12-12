<script lang="ts">
  import { goto } from "$app/navigation";
  import { saveSession } from "../../lib/auth.svelte";
  import { API } from "../../lib/api";
  let email=$state("admin@kafe.com"), password=$state(""), message=$state(""), busy=$state(false);
  async function login(e:SubmitEvent){e.preventDefault();message="";busy=true;try{const r=await fetch(`${API}/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});const d=await r.json();if(!r.ok||!d.success){message=d.message||"Login gagal";return;}saveSession(d.data.token,email);goto("/admin/menu");}catch{message="API tidak dapat dihubungi.";}finally{busy=false;}}
</script>
<div class="auth"><p class="eyebrow">KOPI RUANG / STAFF ACCESS</p><h1>Selamat <em>datang.</em></h1><p>Masuk untuk mengelola katalog dan ketersediaan menu.</p><form onsubmit={login}><label>Email<input type="email" bind:value={email} required/></label><label>Password<input type="password" bind:value={password} required placeholder="Masukkan password"/></label><button disabled={busy}>{busy?"MEMERIKSA...":"MASUK KE DASHBOARD ↗"}</button></form>{#if message}<p class="error">{message}</p>{/if}<small>Demo akun: admin@kafe.com / rahasia123</small></div>
<style>
.auth{max-width:470px;margin:40px auto 80px;background:#e9dfd1;padding:42px}.eyebrow{font:10px 'DM Mono';letter-spacing:2px;color:#a15c38}.auth h1{font:48px 'Playfair Display';margin:15px 0}.auth h1 em{color:#a85e37}.auth p{color:#817368}.auth form{display:grid;gap:18px;margin:30px 0}.auth label{display:grid;gap:8px;font-size:12px}.auth input{padding:14px;border:1px solid #cdbca9;background:#f7f2ea}.auth button{padding:16px;border:0;background:#30251e;color:white;cursor:pointer}.error{color:#a13c2b!important}.auth small{color:#927e6c}
</style>
