<template>
  <div class="start-menu">
    <!-- HEADER USER -->
    <div class="start-header">
      <img class="avatar" src="/avatar.png" />
      <div>
        <div class="name">Dr. Andi</div>
        <small>Admin Klinik</small>
      </div>
    </div>

    <!-- MENU -->
    <div class="menu">
      <button class="item">
        <i class="mdi mdi-account-switch"></i>
        Switch User
      </button>

      <button class="item logout">
        <i class="mdi mdi-logout"></i>
        Logout
      </button>
    </div>
  </div>
</template>

<style scoped>
.start-menu {
  position: absolute;
  bottom: 56px;
  left: 12px;
  width: 260px;
  background: rgba(255,255,255,.85);
  backdrop-filter: blur(12px);
  border-radius: 14px;
  box-shadow: 0 10px 40px rgba(0,0,0,.2);
}

.start-header {
  display: flex;
  gap: 12px;
  padding: 14px;
  border-bottom: 1px solid #ddd;
}

.avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
}

.menu {
  padding: 8px;
}

.item {
  width: 100%;
  padding: 10px;
  border: none;
  background: transparent;
  text-align: left;
  border-radius: 10px;
  cursor: pointer;
}

.item:hover {
  background: #e0f2fe;
}

.logout {
  color: #dc2626;
}
</style>
