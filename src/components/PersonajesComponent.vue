<script setup>
import { ref, watch } from "vue";
import { useRoute } from "vue-router";
import SeriesService from "@/services/SeriesService";

const route = useRoute();
let id = ref(route.params.id);
let personajes = ref([]);

const cargarPersonajes = () => {
  SeriesService.getPersonajesSerie(id.value).then(
    (result) => (personajes.value = result)
  );
};

watch(
  () => route.params.id,
  (newId) => {
    id.value = newId;
    cargarPersonajes();
  },
  { immediate: true }
);
</script>
<template>
  <div class="container-fluid mt-3">
    <h1>Personajes de {{ id }}</h1>
    <hr class="border border-primary opacity-100" />
    <router-link class="btn btn-danger w-100" :to="'/serie/' + id"
      >Volver a serie</router-link
    >
    <table class="table mt-3">
      <thead class="border-primary">
        <tr>
          <th>Personaje</th>
          <th>Imagen</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="personaje in personajes" :key="personaje.idPersonaje">
          <td>{{ personaje.nombre }}</td>
          <td>
            <img
              class="img-fluid"
              alt="imgPersonaje"
              :src="personaje.imagen"
              style="height: 150px; width: 150px"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
