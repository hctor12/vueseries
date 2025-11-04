import Global from "@/Global";
import axios from "axios";

export default {
  getSeries() {
    return new Promise(function (resolve) {
      let request = "/api/Series";
      fetch(Global.api + request)
        .then((response) => response.json())
        .then((data) => {
          resolve(data);
        });
    });
  },

  getPersonajes() {
    return new Promise(function (resolve) {
      let request = "api/Personajes";
      fetch(Global.api + request)
        .then((response) => response.json())
        .then((data) => resolve(data));
    });
  },

  getSerie(id) {
    return new Promise(function (resolve) {
      let request = "api/Series/" + parseInt(id);
      fetch(Global.api + request)
        .then((response) => response.json())
        .then((data) => resolve(data));
    });
  },

  getPersonajesSerie(id) {
    return new Promise(function (resolve) {
      let request = "api/Series/PersonajesSerie/" + parseInt(id);
      fetch(Global.api + request)
        .then((response) => response.json())
        .then((data) => resolve(data));
    });
  },

  insertPersonaje(personaje) {
    return new Promise(function (resolve) {
      let request = "api/Personajes";
      axios
        .post(Global.api + request, personaje)
        .then((response) => resolve(response));
    });
  },

  updatePersonaje(idPersonaje, idSerie) {
    return new Promise(function (resolve) {
      let request = `/api/Personajes/${idPersonaje}/${idSerie}`;
      axios.put(Global.api + request).then((response) => resolve(response));
    });
  },
};
