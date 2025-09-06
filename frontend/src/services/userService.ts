import axios from "axios";
import type { RegisterUser, LoginUser } from "../types/User";

const API_URL = "http://localhost:8000/api";


export const registerUser = (data: Omit<RegisterUser, "id" | "confirmPassword">) =>
  axios.post(API_URL + "/register", data);

export const loginUser = (data: LoginUser) =>
  axios.post(API_URL + "/login", data);
