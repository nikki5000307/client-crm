import axios from "axios";

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL + "/api",
  withCredentials: true,
});

export const fetchGroups = () => API.get("/superadmin/groups");
export const fetchLeverages = () => API.get("/superadmin/leverages");
export const createAccount = (data) => API.post("/client/account/open", data);

export default API;
