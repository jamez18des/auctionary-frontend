import { createRouter, createWebHistory } from "vue-router";

import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import Auctions from "../views/Auctions.vue";
import AuctionDetails from "../views/AuctionDetails.vue";
import CreateAuction from "../views/CreateAuction.vue";

const routes = [
  { path: "/", redirect: "/auctions" },
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/auctions", component: Auctions },
  { path: "/auctions/:id", component: AuctionDetails },
  { path: "/create-auction", component: CreateAuction }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;