<script setup>
import SeriesService from "@/services/SeriesService";
import { onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
let id = route.params.id;
let serie = ref(null);

onMounted(() => {
  SeriesService.getSerie(id).then(
    (result) => ((serie.value = result), console.log(result))
  );
});

watch(
  () => route.params.id,
  (newSerie) => {
    SeriesService.getSerie(newSerie).then(
      (result) => ((serie.value = result), console.log(result))
    );
  }
);
</script>

<template>
  <div class="container-fluid mt-3">
    <hr class="border border-primary opacity-100" />
    <div class="card" v-if="serie != null">
      <img
        class="card-img-top"
        alt="imgSerie"
        :src="serie.imagen"
        style="height: 250px; width: 250px; display: block"
      />
      <div class="card-body">
        <h5 class="card-title">{{ serie.nombre }}</h5>
        <p class="card-text">IMDB: {{ serie.puntuacion }}</p>
        <router-link class="btn btn-primary w-100" :to="'/personajes/' + id"
          >Personajes</router-link
        >
      </div>
    </div>
  </div>
</template>
