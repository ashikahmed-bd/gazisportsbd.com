export const usePromoStore = defineStore("promo", {
  state: () => ({
    loading: false,
    errors: null,
    promotions: [],
    promotion: null,
  }),

  getters: {},

  actions: {
    async all() {
      const { $api } = useNuxtApp();
      try {
        const response = await $api("/api/v1/promotions");
        this.promotions = response;
        return response;
      } catch (error) {
        this.errors = error?.response?._data?.errors;
        throw error;
      }
    },

    async store(payload) {
      const { $api } = useNuxtApp();
      try {
        const response = await $api("/api/v1/promotions", {
          method: "POST",
          body: payload,
        });
        return response;
      } catch (error) {
        this.errors = error?.response?._data?.errors;
        throw error;
      }
    },

    async show(id) {
      const { $api } = useNuxtApp();
      try {
        const response = await $api(`/api/v1/promotions/${id}`);
        this.promotion = response.data;
        return response;
      } catch (error) {
        this.errors = error?.response?._data?.errors;
        throw error;
      }
    },

    async update(id, payload) {
      const { $api } = useNuxtApp();
      this.loading = true;
      try {
        const response = await $api(`/api/v1/promotions/${id}`, {
          method: "PUT",
          body: payload,
        });
        return response;
      } catch (error) {
        this.errors = error?.response?._data?.errors;
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async destroy(id) {
      const { $api } = useNuxtApp();
      try {
        const response = await $api(`/api/v1/promotions/${id}`, {
          method: "DELETE",
        });
        return response;
      } catch (error) {
        this.errors = error?.response?._data?.errors;
        throw error;
      }
    },

    async banner(id, payload) {
      const { $api } = useNuxtApp();
      try {
        const response = await $api(`/api/v1/promotions/${id}/banner`, {
          method: "POST",
          body: payload,
        });
        return response;
      } catch (error) {
        this.errors = error?.response?._data?.errors;
        throw error;
      }
    },

    async getByPosition(position) {
      const { $api } = useNuxtApp();
      this.loading = true;
      try {
        const response = await $api("/api/promos", {
          query: {
            position: position,
          },
        });
        return response.data;
      } catch (error) {
        this.errors = error?.response?._data;
        throw error;
      } finally {
        this.loading = false;
      }
    },
  },
});
