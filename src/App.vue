<!-- src/App.vue -->
<template>
  <div id="app">
    <nav class="navbar navbar-expand navbar-dark bg-success">
      <div class="container-fluid">
        <router-link class="navbar-brand" to="/items">Lost & Found Portal</router-link>
        <div class="collapse navbar-collapse">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <router-link class="nav-link" to="/items">Items</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/userinfo">User Info</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <main class="container mt-3">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App'
};
</script>

<style>
body {
  background-color: #f8f9fa;
}
</style>
