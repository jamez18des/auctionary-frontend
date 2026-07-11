<template>
  <div class="container">
    <h1>Register</h1>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <p v-if="successMessage" class="success">{{ successMessage }}</p>
    <div class="card">
      <form @submit.prevent="handleRegister">
        <label>First Name:</label>
        <input v-model="first_name" type="text" />
        <label>Last Name:</label>
        <input v-model="last_name" type="text" />
        <label>Email:</label>
        <input v-model="email" type="email" />
        <label>Password:</label>
        <input v-model="password" type="password" />
        <button>Register</button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      errorMessage: "",
      successMessage: ""
    };
  },
  methods: {
    async handleRegister() {
      if (!this.first_name || !this.last_name || !this.email || !this.password) {
        this.errorMessage = "All fields are required.";
        return;
      }
      try {
        const res = await fetch("http://localhost:3333/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            first_name: this.first_name,
            last_name: this.last_name,
            email: this.email,
            password: this.password
          })
        });
        if (res.status === 400) {
          this.errorMessage = "Invalid details or email already in use.";
          return;
        }
        this.successMessage = "Account created! You can now log in.";
        this.errorMessage = "";
      } catch {
        this.errorMessage = "Server error.";
      }
    }
  }
};
</script>
