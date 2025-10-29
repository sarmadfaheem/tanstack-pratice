import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const fetchPosts = async (pagenumber) => {
  try {
    const response = await api.get(`/posts?_start=${pagenumber}&_limit=4`);
    return response.status === 200 ? response.data : [];
  } catch (error) {
    console.log(error);
  }
};

export const fetchIndPost = async (id) => {
  try {
    const response = await api.get(`/posts/${id}`);
    return response.status === 200 ? response.data : [];
  } catch (error) {
    console.log(error);
  }
};

export const deletePost = (id) => {
  return api.delete(`/posts/${id}`);
};

export const updatePost = (id) => {
  return api.patch(`/posts/${id}`, { title: "I have updated" });
};

export const fetchUsers = async ({ pageParam = 1 }) => {
  try {
    const response = await axios.get(
      `https://api.github.com/users?per_page10&page=${pageParam}`
    );
    return response.data;
  } catch (error) {
    console.log(error);
  }
};
