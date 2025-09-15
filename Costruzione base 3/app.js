const app = Vue.createApp({
  data() {
    return { userInput: "", enteredInput: "" };
  },
  methods: {
    showAlert() {
      alert("Funziona!");
    },
    saveInput(event) {
      this.userInput = event.target.value;
    },
    enterInput() {
      this.enteredInput = this.userInput;
    },
  },
});

app.mount("#assignment");
