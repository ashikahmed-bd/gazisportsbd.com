export const useCollectionStore = defineStore("collection", {
  state: () => ({
    loading: false,
    errors: [],
    collections: [],
    collection: null,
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
  },
});
