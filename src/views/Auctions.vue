<template>
  <div class="container">
    <h1>All Auctions</h1>
    <input v-model="search" placeholder="Search auctions..." @input="fetchAuctions" />
    <p v-if="loading">Loading...</p>
    <div v-for="item in items" :key="item.item_id" class="card">
      <h3>{{ item.name }}</h3>
      <p>{{ item.description }}</p>
      <p>Starting Bid: £{{ item.starting_bid }}</p>
      <router-link :to="`/auctions/${item.item_id}`">View Auction</router-link>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      items: [],
      search: "",
      loading: false
    };
  },
  async created() {
    this.fetchAuctions();
  },
  methods: {
    async fetchAuctions() {
      this.loading = true;
      try {
        const q = this.search ? `?q=${this.search}` : "";
        const res = await fetch(`http://localhost:3333/search${q}`);
        this.items = await res.json();
      } catch {
        this.items = [];
      }
      this.loading = false;
    }
  }
};
</script>