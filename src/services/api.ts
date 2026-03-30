import axios from "axios";

const BACKENDLESS_APP_ID = "27BB7B0D-2F52-4E8A-B055-E0DBCD937ABF";
const BACKENDLESS_API_KEY = "79D1317E-7453-454F-B965-7664A3C5EA06";

const api = axios.create({
  baseURL: "https://jovialsun-us.backendless.app/api",
  headers: {
    "Content-Type": "application/json",
    "application-id": BACKENDLESS_APP_ID,
    "secret-key": BACKENDLESS_API_KEY,
  },
});

// Auth
export async function loginUser(email: string, password: string) {
  const res = await api.post("/users/login", { login: email, password });
  return res.data;
}

export async function registerUser(
  email: string,
  password: string,
  name: string,
) {
  const res = await api.post("/users/register", { email, password, name });
  return res.data;
}

export async function logoutUser(userToken: string) {
  await api.get("/users/logout", { headers: { "user-token": userToken } });
}

// Articles
export async function fetchArticles() {
  const res = await api.get("/data/articles?sortBy=created%20desc");
  return res.data;
}

export async function fetchArticleById(id: string) {
  const res = await api.get(`/data/articles/${id}`);
  return res.data;
}

export async function createArticle(
  data: { title: string; content: string; tag: string },
  userToken: string,
) {
  const res = await api.post("/data/articles", data, {
    headers: { "user-token": userToken },
  });
  return res.data;
}

export async function likeArticle(articleId: string, currentLikes: number) {
  const res = await api.put(`/data/articles/${articleId}`, {
    likes: currentLikes + 1,
  });
  return res.data;
}

// Authors
export async function fetchAuthors() {
  const res = await api.get("/data/authors");
  return res.data;
}

// Team (randomuser.me)
export async function fetchTeamMembers(count = 12) {
  const res = await axios.get(
    `https://randomuser.me/api/?results=${count}&seed=rpn`,
  );
  return res.data.results;
}

export default api;
