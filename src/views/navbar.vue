<template>
  <nav class="navbar">
    <router-link to="/auctions">Auctions</router-link>
    <router-link v-if="isLoggedIn" to="/create-auction">Create Auction</router-link>
    <router-link v-if="!isLoggedIn" to="/login">Login</router-link>
    <router-link v-if="!isLoggedIn" to="/register">Register</router-link>
    <button v-if="isLoggedIn" @click="logout">Logout</button>
  </nav>
</template>

<script>
export default {
  computed: {
    isLoggedIn() {
      return localStorage.getItem("token") !== null;
    }
  },
  methods: {
    async logout() {
      const token = localStorage.getItem("token");
      await fetch("http://localhost:3333/logout", {
        method: "POST",
        headers: { "X-Authorization": token }
      });
      localStorage.removeItem("token");
      localStorage.removeItem("user_id");
      this.$router.push("/login");
    }
  }
};
</script>