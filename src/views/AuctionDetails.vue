<template>
  <div class="container">
    <h1>Auction Details</h1>
    <p v-if="loading">Loading...</p>
    <p v-if="error" class="error">{{ error }}</p>

    <div v-if="item">
      <div class="card">
        <h2>{{ item.name }}</h2>
        <p>{{ item.description }}</p>
        <p>Starting Bid: £{{ item.starting_bid }}</p>
        <p>Current Bid: £{{ item.current_bid }}</p>
        <p>Seller: {{ item.first_name }} {{ item.last_name }}</p>
        <p>Ends: {{ new Date(item.end_date).toLocaleString() }}</p>
      </div>

      <h3>Bid History</h3>
      <div v-if="bids.length === 0">No bids yet.</div>
      <ul>
        <li v-for="bid in bids" :key="bid.user_id" class="card">
          £{{ bid.amount }} — {{ bid.first_name }} {{ bid.last_name }}
        </li>
      </ul>

      <h3>Place a Bid</h3>
      <div v-if="!isLoggedIn">
        <p>You must <router-link to="/login">log in</router-link> to bid.</p>
      </div>
      <div v-else-if="isOwner">
        <p>You cannot bid on your own auction.</p>
      </div>
      <div v-else>
        <input type="number" v-model.number="bidAmount" placeholder="Enter bid amount" />
        <button @click="placeBid">Submit Bid</button>
        <p v-if="bidError" class="error">{{ bidError }}</p>
        <p v-if="bidSuccess" class="success">{{ bidSuccess }}</p>
      </div>

      <h3>Questions</h3>
      <div v-if="questions.length === 0">No questions yet.</div>
      <ul>
        <li v-for="q in questions" :key="q.question_id" class="card">
          <strong>Q: {{ q.question_text }}</strong>
          <p v-if="q.answer_text">A: {{ q.answer_text }}</p>
          <div v-else-if="isOwner">
            <input v-model="q.answerDraft" placeholder="Write an answer..." />
            <button @click="answerQuestion(q.question_id, q.answerDraft)">Answer</button>
          </div>
          <p v-else>No answer yet.</p>
        </li>
      </ul>

      <h3>Ask a Question</h3>
      <div v-if="!isLoggedIn">
        <p>You must <router-link to="/login">log in</router-link> to ask a question.</p>
      </div>
      <div v-else-if="isOwner">
        <p>You cannot ask a question on your own auction.</p>
      </div>
      <div v-else>
        <textarea v-model="newQuestion" placeholder="Write your question..."></textarea>
        <button @click="askQuestion">Submit Question</button>
        <p v-if="qError" class="error">{{ qError }}</p>
        <p v-if="qSuccess" class="success">{{ qSuccess }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      item: null,
      bids: [],
      questions: [],
      loading: true,
      error: "",
      bidAmount: null,
      bidError: "",
      bidSuccess: "",
      newQuestion: "",
      qError: "",
      qSuccess: ""
    };
  },
  computed: {
    isLoggedIn() {
      return localStorage.getItem("token") !== null;
    },
    isOwner() {
      return this.item && Number(localStorage.getItem("user_id")) === this.item.creator_id;
    }
  },
  async created() {
    const id = this.$route.params.id;
    try {
      const itemRes = await fetch(`http://localhost:3333/item/${id}`);
      if (!itemRes.ok) { this.error = "Auction not found."; this.loading = false; return; }
      this.item = await itemRes.json();

      const bidsRes = await fetch(`http://localhost:3333/item/${id}/bid`);
      this.bids = bidsRes.ok ? await bidsRes.json() : [];

      const qRes = await fetch(`http://localhost:3333/item/${id}/question`);
      this.questions = qRes.ok ? await qRes.json() : [];

      this.loading = false;
    } catch {
      this.error = "Cannot connect to server.";
      this.loading = false;
    }
  },
  methods: {
    async placeBid() {
      this.bidError = "";
      this.bidSuccess = "";
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3333/item/${this.$route.params.id}/bid`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Authorization": token },
        body: JSON.stringify({ amount: this.bidAmount })
      });
      if (res.status === 201) {
        this.bidSuccess = "Bid placed!";
        this.bidAmount = null;
        const updated = await fetch(`http://localhost:3333/item/${this.$route.params.id}/bid`);
        this.bids = await updated.json();
        const itemRes = await fetch(`http://localhost:3333/item/${this.$route.params.id}`);
        this.item = await itemRes.json();
      } else {
        this.bidError = "Bid failed. Must be higher than current bid.";
      }
    },
    async askQuestion() {
      this.qError = "";
      this.qSuccess = "";
      if (!this.newQuestion) { this.qError = "Question cannot be empty."; return; }
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3333/item/${this.$route.params.id}/question`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Authorization": token },
        body: JSON.stringify({ question_text: this.newQuestion })
      });
      if (res.ok) {
        this.qSuccess = "Question submitted!";
        this.newQuestion = "";
        const updated = await fetch(`http://localhost:3333/item/${this.$route.params.id}/question`);
        this.questions = await updated.json();
      } else {
        this.qError = "Could not submit question.";
      }
    },
    async answerQuestion(questionId, text) {
      if (!text) return;
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3333/question/${questionId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Authorization": token },
        body: JSON.stringify({ answer_text: text })
      });
      if (res.ok) {
        const updated = await fetch(`http://localhost:3333/item/${this.$route.params.id}/question`);
        this.questions = await updated.json();
      }
    }
  }
};
</script>