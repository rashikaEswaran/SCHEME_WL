import axios from "axios";

const API=axios.create({
    baseURL:"https://scheme-wl-tufd.vercel.app/"
})

export default API;
