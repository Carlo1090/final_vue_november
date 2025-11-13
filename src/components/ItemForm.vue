<template>
  <form @submit.prevent="submitItem" class="p-3 border rounded bg-light">
    <input v-model="title" class="form-control mb-2" placeholder="Item title" required />
    <textarea v-model="description" class="form-control mb-2" placeholder="Description"></textarea>
    <select v-model="category" class="form-select mb-2" required>
      <option disabled value="">Select category</option>
      <option>Electronics</option>
      <option>Clothing</option>
      <option>Accessories</option>
      <option>People</option>
      <option>Others</option>
    </select>
    <select v-model="status" class="form-select mb-2" required>
      <option value="lost">Lost</option>
      <option value="found">Found</option>
    </select>
    <input type="text" v-model="photoUrl" class="form-control mb-2" placeholder="Photo URL (optional)" />
    <button type="submit" class="btn btn-primary">Add Item</button>
  </form>
</template>

<script>
export default {
  data() {
    return {
      title: '',
      description: '',
      category: '',
      status: 'lost',
      photoUrl: ''
    };
  },
  methods: {
    submitItem() {
      const newItem = {
        id: Date.now(),
        title: this.title,
        description: this.description,
        category: this.category,
        photoUrl: this.photoUrl,
        status: this.status
      };
      this.$emit('item-added', newItem);
      this.title = '';
      this.description = '';
      this.category = '';
      this.status = 'lost';
      this.photoUrl = '';
    }
  }
};
</script>
