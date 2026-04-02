<template>
  <header class="main-header">
    <div class="logo">
      <img src="/zeus.webp" alt="Zeus" />
      <span class="brand">ClimaApp <span>Pro</span></span>
    </div>
  </header>
  <router-view />
</template>

<style>
.main-header {
  background: var(--header-bg); padding: 15px 0;
  position: sticky; top: 0; z-index: 1100;
  display: flex; justify-content: center;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}
.logo { display: flex; align-items: center; gap: 12px; }
.logo img { width: 70px; filter: drop-shadow(0 0 8px var(--primary)); }
.brand { color: white; font-weight: 800; font-size: 1.4rem; letter-spacing: -0.04em; }
.brand span { background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
</style>