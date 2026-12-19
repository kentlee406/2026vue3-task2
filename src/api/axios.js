import axios from "axios";
const baseURL = import.meta.env.VITE_API_URL;
const apiPath = import.meta.env.VITE_API_PATH;
export async function signin(username, password) {
  try {
    const url = `${baseURL}/admin/signin`;
    const response = await axios.post(url, { username, password });
    return response.data;
  } catch (err) {
    console.error(err);
  }
}

export async function getProducts() {
  try {
    const url = `${baseURL}/api/${apiPath}/admin/products/all`;
    const response = await axios.get(url);
    return Object.values(response.data.products);
  } catch (err) {
    console.log(err);
  }
}
