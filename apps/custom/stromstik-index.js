const host = {
  log: (msg) => console.log(`%c ${msg}`, "background: white; color: black"),
  error: (msg) => console.log(`%c ${msg}`, "background: red; color: black")
}