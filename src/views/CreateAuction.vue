<template>
  <div class="container">
    <h1>Create New Auction</h1>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <p v-if="successMessage" class="success">{{ successMessage }}</p>
    <div class="card">
      <form @submit.prevent="handleCreate">
        <label>Item Name:</label>
        <input v-model="name" type="text" />
        <label>Description:</label>
        <textarea v-model="description"></textarea>
        <label>Starting Bid (£):</label>
        <input type="number" v-model.number="starting_bid" />
        <label>End Date:</label>
        <input type="datetime-local" v-model="end_date" />
        <button>Create Auction</button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      name: "",
      description: "",
      starting_bid: null,
      end_date: "",
      errorMessage: "",
      successMessage: ""
    };
  },
  methods: {
    async handleCreate() {
      if (!this.name || !this.description || !this.starting_bid || !this.end_date) {
        this.errorMessage = "All fields are required.";
        return;
      }
      const token = localStorage.getItem("token");
      if (!token) {
        this.errorMessage = "You must be logged in.";
        return;
      }
      try {
        const res = await fetch("http://localhost:3333/item", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Authorization": token
          },
          body: JSON.stringify({
            name: this.name,
            description: this.description,
            starting_bid: this.starting_bid,
            end_date: new Date(this.end_date).getTime()
          })
        });
        if (res.status === 400) {
          this.errorMessage = "Invalid details. Check all fields.";
          return;
        }
        this.successMessage = "Auction created!";
        setTimeout(() => this.$router.push("/auctions"), 800);
      } catch {
        this.errorMessage = "Server error.";
      }
    }
  }
};
</script>