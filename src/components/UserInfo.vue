<template>
  <div v-if="user" class="card p-3 my-4">
    <h5>User Info</h5>
    <p><strong>Name:</strong> {{ user.name }}</p>
    <p><strong>Email:</strong> {{ user.email }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return { user: null };
  },
  async mounted() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
    this.user = await res.json();
  }
};
</script>
