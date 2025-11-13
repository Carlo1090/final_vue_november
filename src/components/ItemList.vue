<template>
  <div class="container my-4">
    <h2>Lost & Found Portal</h2>
    <ItemForm @item-added="addItem" />
    <div class="my-3 d-flex gap-3">
      <button @click="filterStatus = 'all'" :class="{'btn-primary': filterStatus==='all'}" class="btn btn-outline-primary">All</button>
      <button @click="filterStatus = 'lost'" :class="{'btn-primary': filterStatus==='lost'}" class="btn btn-outline-primary">Lost</button>
      <button @click="filterStatus = 'found'" :class="{'btn-primary': filterStatus==='found'}" class="btn btn-outline-primary">Found</button>
    </div>
    <ul class="list-group">
      <li v-for="item in filteredItems" :key="item.id" class="list-group-item d-flex justify-content-between align-items-center">
        <div>
          <h5>{{ item.title }} <small class="text-muted">[{{ item.category }}]</small></h5>
          <p>{{ item.description }}</p>
          <small>Status: <strong>{{ item.status }}</strong></small>
          <div v-if="item.photoUrl" class="mt-2">
            <img :src="item.photoUrl" alt="Item photo" class="img-thumbnail" style="max-width:150px" />
          </div>
        </div>
        <div>
          <button class="btn btn-secondary btn-sm me-2" @click="editItem(item)">Edit</button>
          <button class="btn btn-danger btn-sm" @click="deleteItem(item.id)">Delete</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
import ItemForm from './ItemForm.vue';

export default {
  components: { ItemForm },
  data() {
    return {
      items: [],
      filterStatus: 'all',
    };
  },
  computed: {
    filteredItems() {
      if (this.filterStatus === 'all') return this.items;
      return this.items.filter(i => i.status === this.filterStatus);
    }
  },
  mounted() {
    const stored = localStorage.getItem('lostFoundItems');
    this.items = stored ? JSON.parse(stored) : [];
  },
  methods: {
    saveItems() {
      localStorage.setItem('lostFoundItems', JSON.stringify(this.items));
    },
    addItem(item) {
      this.items.push(item);
      this.saveItems();
    },
    deleteItem(id) {
      this.items = this.items.filter(i => i.id !== id);
      this.saveItems();
    },
    editItem(item) {
      const newTitle = prompt('Edit title', item.title);
      if (newTitle === null) return;

      const newStatus = prompt('Edit status (lost or found)', item.status);
      if (newStatus === null) return;

      if (newStatus !== 'lost' && newStatus !== 'found') {
        alert('Status must be "lost" or "found".');
        return;
      }

      item.title = newTitle.trim();
      item.status = newStatus.trim();
      this.saveItems();
    }
  }
};
</script>
