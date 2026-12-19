<script setup>
import { onMounted, ref } from "vue";
import axios from "axios";

import "bootstrap/dist/css/bootstrap.min.css";
import { signin, getProducts } from "./api/axios";
const loginStatus = ref(false);
const products = ref([]);
const username = ref("");
const password = ref("");
const tempProduct = ref(null);
const savedToken = document.cookie
  .split("; ")
  .find((item) => item.startsWith("hexToken="))
  ?.slice("hexToken=".length);

if (savedToken) {
  axios.defaults.headers.common["Authorization"] = savedToken;
}
const handleSubmit = async () => {
  try {
    const loginData = await signin(username.value, password.value);
    if (loginData.success) {
      const { token, expired } = loginData;
      document.cookie = `hexToken=${token}; expires=${new Date(expired).toUTCString()}; path=/`;
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      products.value = await getProducts();
    }
    loginStatus.value = loginData.success;
  } catch (error) {
    console.error(error);
  }
};
onMounted(async () => {
  if (savedToken) {
    loginStatus.value = true;
    products.value = await getProducts();
  }
});
</script>

<template>
  <div v-if="loginStatus">
    <div class="container">
      <div class="row py-3">
        <div class="col-md-6">
          <h2>產品列表</h2>

          <table class="table table-hover mt-4">
            <thead>
              <tr>
                <th width="150">產品名稱</th>
                <th width="120">原價</th>
                <th width="120">售價</th>
                <th width="150">是否啟用</th>
                <th width="120">查看細節</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in products" :key="product.id">
                <td width="150">{{ product.title }}</td>
                <td width="120">{{ product.origin_price }}</td>
                <td width="120">{{ product.price }}</td>
                <td width="150">
                  <span v-if="product.is_enabled" class="text-success"
                    >啟用</span
                  >
                  <span v-else>未啟用</span>
                </td>
                <td width="120">
                  <button
                    type="button"
                    class="btn btn-primary"
                    @click="tempProduct = product"
                  >
                    查看細節
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          <p>
            目前有 <span>{{ products.length }}</span> 項產品
          </p>
        </div>

        <div class="col-md-6">
          <h2>單一產品細節</h2>
          <div v-if="tempProduct">
            <h3 class="text-primary fw-bold">{{ tempProduct?.title }}</h3>
            <p>產品描述：{{ tempProduct?.description }}</p>
            <p class="text-secondary">
              產品價格：
              <del>{{ tempProduct?.origin_price }}</del>
              <span class="display-5 text-danger fw-bold">{{
                tempProduct?.price
              }}</span>
            </p>
            <img
              :src="tempProduct?.imageUrl"
              :alt="tempProduct?.title"
              class="img-fluid"
            />
          </div>
          <div class="text-secondary" v-if="!tempProduct">
            請選擇一個商品查看
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else>
    <div class="container">
      <form id="form" class="form-signin col-6 mx-auto">
        <h1 class="text-center">請登入</h1>
        <div class="mb-3">
          <label for="username" class="form-label">電子郵件：</label>
          <input
            type="email"
            class="form-control"
            id="username"
            placeholder="請輸入電子郵件"
            v-model.trim="username"
            required
          />
        </div>
        <div class="mb-3">
          <label for="password" class="form-label">密碼：</label>
          <input
            type="password"
            class="form-control"
            id="password"
            placeholder="請輸入密碼"
            v-model.trim="password"
            required
          />
        </div>
        <button
          type="submit"
          class="btn btn-primary"
          @click.prevent="handleSubmit()"
        >
          登入
        </button>
      </form>
    </div>
  </div>
</template>
