import { API_BASE_URL } from "@/config/api";
import axios from "axios";

const instance = axios.create({});

instance.defaults.headers.common["Content-Type"] = "application/json";
instance.defaults.withCredentials = true;

instance.defaults.baseURL = API_BASE_URL;

instance.defaults.validateStatus = function () {
    return true;
};

export default instance;
