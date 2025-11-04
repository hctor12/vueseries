import { createRouter, createWebHistory } from "vue-router";
import HomeComponent from "./components/HomeComponent.vue";
import CreatePersonaje from "./components/CreatePersonaje.vue";
import UpdatePersonaje from "./components/UpdatePersonaje.vue";
import SerieComponent from "./components/SerieComponent.vue";
import PersonajesComponent from "./components/PersonajesComponent.vue";

const rutas = [
  { path: "/", component: HomeComponent },
  { path: "/create", component: CreatePersonaje },
  { path: "/update", component: UpdatePersonaje },
  { path: "/serie/:id", component: SerieComponent },
  { path: "/personajes/:id", component: PersonajesComponent },
];

const router = createRouter({
  history: createWebHistory(),
  routes: rutas,
});

export default router;
