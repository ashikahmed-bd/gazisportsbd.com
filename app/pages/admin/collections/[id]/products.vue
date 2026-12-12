<script setup>
definePageMeta({
  layout: "admin",
});

const route = useRoute();
const productStore = useProductStore();
const collectionStore = useCollectionStore();

const { products } = storeToRefs(productStore);

const collectionProducts = ref([]);
const page = ref(1);
const search = ref("");

const loadCollectionProducts = async () => {
  const response = await collectionStore.getCollectionProducts(route.params.id);
  collectionProducts.value = response.data ?? response;
};

const searchProducts = async () => {
  await productStore.all(page.value, search.value);
};

const addProduct = async (product) => {
  if (confirm("Are you sure you want to add this product?")) {
    await collectionStore.addProduct(route.params.id, product);
    await loadCollectionProducts();
  }
};

const removeProduct = async (product) => {
  if (confirm("Are you sure you want to remove this product?")) {
    await collectionStore.removeProduct(route.params.id, product);
    await loadCollectionProducts();
  }
};

const isAdded = (id) => {
  return collectionProducts.value.some((item) => item.id === id);
};

onMounted(() => {
  loadCollectionProducts();
  searchProducts();
});
</script>

<template>
  <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
    <section class="overflow-hidden rounded-xl bg-white">
      <div class="border-b border-gray-100 p-4">
        <h2 class="text-base font-semibold text-gray-900">
          Collection Products
        </h2>
        <p class="mt-1 text-xs text-gray-500">
          Products already added to this collection.
        </p>
      </div>

      <div class="divide-y divide-gray-100">
        <article
          v-for="product in collectionProducts"
          :key="product.id"
          class="flex items-center gap-3 p-4"
        >
          <div class="flex-1 min-w-0">
            <p class="truncate text-sm font-medium text-gray-900">
              {{ product.name }}
            </p>
            <p class="text-xs text-gray-500">Price: {{ product.price }}</p>
          </div>

          <button
            @click="removeProduct(product)"
            class="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
          >
            Remove
          </button>
        </article>

        <div
          v-if="!collectionProducts.length"
          class="p-8 text-center text-sm text-gray-500"
        >
          No products added yet.
        </div>
      </div>
    </section>

    <!-- Right: All Products -->
    <section class="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div class="border-b border-gray-100 p-4">
        <h2 class="text-base font-semibold text-gray-900">All Products</h2>
        <p class="mt-1 text-xs text-gray-500">
          Search and add products to this collection.
        </p>

        <div class="mt-4 flex gap-2">
          <input
            v-model="search"
            type="text"
            placeholder="Search products..."
            class="min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-primary"
            @keyup.enter="searchProducts"
          />

          <button
            @click="searchProducts"
            :disabled="productStore.loading"
            class="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white disabled:opacity-50"
          >
            Search
          </button>
        </div>
      </div>

      <div class="divide-y divide-gray-100">
        <article
          v-for="product in products.data"
          :key="product.id"
          class="flex items-center gap-3 p-4"
        >
          <div class="flex-1 min-w-0">
            <p class="truncate text-sm font-medium text-gray-900">
              {{ product.name }}
            </p>
            <p class="text-xs text-gray-500">Price: {{ product.price }}</p>
          </div>

          <button
            v-if="!isAdded(product.id)"
            @click="addProduct(product)"
            class="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white"
          >
            Add
          </button>

          <span
            v-else
            class="rounded-lg bg-green-50 px-4 py-2 text-xs font-medium text-green-600"
          >
            Added
          </span>
        </article>

        <div
          v-if="!products.data?.length"
          class="p-8 text-center text-sm text-gray-500"
        >
          No products found.
        </div>
      </div>
    </section>
  </div>
</template>
