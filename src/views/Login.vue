<template>
  <div class="container">
    <h1>Login</h1>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <div class="card">
      <form @submit.prevent="handleLogin">
        <label>Email:</label>
        <input v-model="email" type="email" />
        <label>Password:</label>
        <input v-model="password" type="password" />
        <button>Login</button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      email: "",
      password: "",
      errorMessage: ""
    };
  },
  methods: {
    async handleLogin() {
      try {
        const res = await fetch("http://localhost:3333/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: this.email, password: this.password })
        });
        if (!res.ok) {
          this.errorMessage = "Invalid email or password.";
          return;
        }
        const data = await res.json();
        localStorage.setItem("token", data.session_token);
        localStorage.setItem("user_id", data.user_id);
        this.$router.push("/auctions");
      } catch {
        this.errorMessage = "Server error.";
      }
    }
  }
};
</script>