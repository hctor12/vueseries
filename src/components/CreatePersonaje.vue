<script setup>
import SeriesService from "@/services/SeriesService";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const series = ref([]);
let nombre = ref("");
let imagen = ref("");
let selectSerie = ref(1);

const insertPersonaje = () => {
  let personaje = {
    idPersonaje: 0,
    nombre: nombre.value,
    imagen: imagen.value,
    idSerie: parseInt(selectSerie.value),
  };
  SeriesService.insertPersonaje(personaje).then(() =>
    router.push(`/serie/${selectSerie.value}`)
  );
};

onMounted(() => {
  SeriesService.getSeries().then((result) => (series.value = result));
});
</script>

<template>
  <div class="container-fluid mt-3">
    <h1>Crear personaje</h1>
    <hr class="border border-primary opacity-100" />
    <form>
      <div class="mt-3">
        <label class="form-label">Nombre</label
        ><input class="form-control" type="text" v-model="nombre" />
      </div>
      <div class="mt-3">
        <label class="form-label">Imagen</label
        ><input class="form-control" type="text" v-model="imagen" />
      </div>
      <div class="mt-3">
        <label class="form-label">Serie</label
        ><select class="form-select" v-model="selectSerie">
          <option
            v-for="serie in series"
            :key="serie.idSerie"
            :value="serie.idSerie"
          >
            {{ serie.nombre }}
          </option>
        </select>
      </div>
      <button
        class="btn btn-success mt-3 w-100"
        v-on:click.prevent="insertPersonaje"
      >
        Crear personaje
      </button>
    </form>
  </div>
</template>
