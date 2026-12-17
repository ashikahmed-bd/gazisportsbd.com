export const useCollectionStore = defineStore("collection", {
  state: () => ({
    loading: false,
    errors: [],
    collections: [],
    collection: null,
    products: [],
  }),

  getters: {},

  actions: {
    async get() {
      const { $api } = useNuxtApp();
      try {
        const response = await $api("/api/v1/collections");
        this.collections = response;
        return response;
      } catch (error) {
        this.errors = error?.response?._data?.errors;
        throw error;
      }
    },

    async store(payload) {
      const { $api } = useNuxtApp();
      this.loading = true;
      try {
        const response = await $api("/api/v1/collections", {
          method: "POST",
          body: payload,
        });
        return response;
      } catch (error) {
        this.errors = error?.response;
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async show(id) {
      const { $api } = useNuxtApp();
      try {
        const response = await $api(`/api/v1/collections/${id}`);
        this.collection = response;
        return response;
      } catch (error) {
        this.errors = error?.response;
        throw error;
      }
    },

    async update(id, payload) {
      const { $api } = useNuxtApp();
      this.loading = true;
      try {
        const response = await $api(`/api/v1/collections/${id}`, {
          method: "PUT",
          body: payload,
        });
        return response;
      } catch (error) {
        this.errors = error?.response;
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async delete(id) {
      const { $api } = useNuxtApp();
      try {
        const response = await $api(`/api/v1/collections/${id}`, {
          method: "DELETE",
        });
        return response;
      } catch (error) {
        this.errors = error?.response;
        throw error;
      }
    },

    async getCollectionProducts(id) {
      const { $api } = useNuxtApp();
      try {
        return await $api(`/api/v1/collections/${id}/products`);
      } catch (error) {
        this.errors = error?.response;
        throw error;
      }
    },

    async addProduct(id, product) {
      const { $api } = useNuxtApp();
      try {
        const response = await $api(`/api/v1/collections/${id}/products`, {
          method: "POST",
          body: { product_id: product.id },
        });
        this.products = response;
        return response;
      } catch (error) {
        this.errors = error?.response;
        throw error;
      }
    },

    async removeProduct(id, product) {
      const { $api } = useNuxtApp();
      try {
        const response = await $api(
          `/api/v1/collections/${id}/products/${product.id}`,
          {
            method: "DELETE",
          },
        );
        return response;
      } catch (error) {
        this.errors = error?.response;
        throw error;
      }
    },

    async getCollectionBySlug(slug) {
      const { $api } = useNuxtApp();
      try {
        const response = await $api(`/api/collections/${slug}`);
        return response;
      } catch (error) {
        this.errors = error?.response;
        throw error;
      }
    },
  },
});
