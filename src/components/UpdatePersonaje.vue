<script setup>
import SeriesService from "@/services/SeriesService";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const series = ref([]);
const personajes = ref([]);
let idPersonaje = ref(1);
let idSerie = ref(1);

const updatePersonaje = () => {
  console.log(idSerie.value);
  SeriesService.updatePersonaje(
    parseInt(idPersonaje.value),
    parseInt(idSerie.value)
  ).then(() => router.push(`/personajes/${idSerie.value}`));
};

onMounted(() => {
  SeriesService.getSeries().then((result) => {
    series.value = result;
  });

  SeriesService.getPersonajes().then((result) => {
    personajes.value = result;
  });
});
</script>
<template>
  <div class="container-fluid mt-3">
    <h1>Modificar personaje</h1>
    <hr class="border border-primary opacity-100" />
    <form>
      <div class="mt-3">
        <label class="form-label">Serie</label
        ><select class="form-select" v-model="idSerie">
          <option
            v-for="serie in series"
            :key="serie.idSerie"
            :value="serie.idSerie"
          >
            {{ serie.nombre }}
          </option>
        </select>
      </div>
      <div class="mt-3">
        <label class="form-label">Personaje</label
        ><select class="form-select" v-model="idPersonaje">
          <option
            v-for="personaje in personajes"
            :key="personaje.idPersonaje"
            :value="personaje.idPersonaje"
          >
            {{ personaje.nombre }}
          </option>
        </select>
      </div>
      <button
        class="btn btn-success w-100 mt-3"
        v-on:click.prevent="updatePersonaje"
      >
        Modificar personaje
      </button>
    </form>
    <div class="row mt-3"></div>
  </div>
</template>
