<script setup>
import SeriesService from "@/services/SeriesService";
import { onMounted, ref } from "vue";

const series = ref([]);
onMounted(() => {
  SeriesService.getSeries().then((result) => {
    series.value = result;
  });
});

const paths = [
  { to: "/", name: "Home" },
  { to: "/create", name: "Nuevo personaje" },
  { to: "/update", name: "Modificar personaje" },
];
</script>

<template>
  <nav class="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
    <div class="container-fluid">
      <img src="../assets/images/logo.png" alt="logo" style="width: 80px" />
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNavDropdown"
        aria-controls="navbarNavDropdown"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNavDropdown">
        <ul class="navbar-nav">
          <li class="nav-item" v-for="path in paths" :key="path">
            <router-link
              class="nav-link active"
              aria-current="page"
              :to="path.to"
              >{{ path.name }}</router-link
            >
          </li>
          <li class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Series
            </a>
            <ul class="dropdown-menu" id="dropdown">
              <router-link
                :to="'/serie/' + serie.idSerie"
                class="dropdown-item"
                v-for="serie in series"
                :key="serie.idSerie"
              >
                {{ serie.nombre }}
              </router-link>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
