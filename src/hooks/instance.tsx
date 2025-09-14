import axios from "axios";

export const instance = () => {
  return axios.create({
    baseURL: "http://localhost:3000", 
  });
};
