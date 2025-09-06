import axios from "axios";
import type { Post } from "../types/Post";

const API_URL = 'http://localhost:8000/api';

export const getPosts = () => axios.get<Post[]>(API_URL + '/posts');
export const createPost = (data: Omit<Post, 'id'>) => axios.post<Post>(API_URL + '/posts', data);
export const getPost = (id: number | string) => axios.get<Post>(API_URL + '/posts/' + id);
export const updatePost = (id: number | string, data: Omit<Post, 'id'>) => axios.put<Post>(API_URL + '/posts/' + id, data);
export const deletePost = (id: number | string) => axios.delete<Post>(API_URL + '/posts/' + id);