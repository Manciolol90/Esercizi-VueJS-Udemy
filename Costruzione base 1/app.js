const app = Vue.createApp({
  data() {
    return {
      name: "Daniele",
      age: 34,
      imgurl:
        "https://www.altrasoluzione.com//images/blog/siti-per-scaricare-immagini-gratis-legalmente/immagini-gratis.jpg",
    };
  },
  methods: {
    calcolaNumero() {
      return Math.random();
    },
    calcolaEta() {
      return this.age + 5;
    },
  },
});

app.mount("#assignment");
