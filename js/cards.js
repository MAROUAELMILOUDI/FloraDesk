import { initialiser } from "./api.js";

const plants = await initialiser();
console.log(plants);