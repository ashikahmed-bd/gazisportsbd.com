<script setup>
definePageMeta({
  layout: "admin",
});

const route = useRoute();
const collectionStore = useCollectionStore();

const search = ref("");
const selectedProducts = ref([]);

const products = ref([
  {
    id: 1,
    name: "Wireless Bluetooth Earbuds",
    sku: "PRD-1001",
    price: 1250,
    image: null,
    status: "active",
  },
  {
    id: 2,
    name: "Smart Watch Series 8",
    sku: "PRD-1002",
    price: 2450,
    image: null,
    status: "active",
  },
  {
    id: 3,
    name: "Portable Bluetooth Speaker",
    sku: "PRD-1003",
    price: 1850,
    image: null,
    status: "active",
  },
]);

const filteredProducts = computed(() =>
  products.value.filter(
    (product) =>
      product.name.toLowerCase().includes(search.value.toLowerCase()) ||
      product.sku.toLowerCase().includes(search.value.toLowerCase()),
  ),
);

const toggleProduct = (id) => {
  selectedProducts.value = selectedProducts.value.includes(id)
    ? selectedProducts.value.filter((item) => item !== id)
    : [...selectedProducts.value, id];
};

const selectAll = (checked) => {
  selectedProducts.value = checked
    ? filteredProducts.value.map((product) => product.id)
    : [];
};

useSeoMeta({
  title: "Add Products",
});
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div
      class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
    >
      <div>
        <h1 class="text-2xl font-semibold text-gray-900">Add Products</h1>
        <p class="mt-1 text-sm text-gray-500">
          Select products to add to this collection.
        </p>
      </div>

      <NuxtLink
        to="/admin/collections"
        class="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
      >
        <UIcon name="i-lucide-arrow-left" class="size-4" />
        Back to Collections
      </NuxtLink>
    </div>

    <!-- Collection Info -->
    <div class="rounded-xl border border-gray-200 bg-white p-5">
      <div class="flex items-center gap-3">
        <div
          class="flex size-12 items-center justify-center rounded-lg bg-primary/10"
        >
          <UIcon name="i-lucide-layers" class="size-6 text-primary" />
        </div>

        <div>
          <h2 class="font-semibold text-gray-900">
            Collection #{{ route.params.id }}
          </h2>
          <p class="text-sm text-gray-500">
            Manage products in this collection
          </p>
        </div>
      </div>
    </div>

    <!-- Products -->
    <div class="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div
        class="flex flex-col justify-between gap-4 border-b border-gray-200 p-4 sm:flex-row sm:items-center"
      >
        <div>
          <h2 class="font-semibold text-gray-900">All Products</h2>
          <p class="mt-1 text-sm text-gray-500">
            {{ filteredProducts.length }} products found
          </p>
        </div>

        <div class="relative w-full sm:max-w-xs">
          <UIcon
            name="i-lucide-search"
            class="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400"
          />
          <input
            v-model="search"
            type="text"
            placeholder="Search products..."
            class="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
          />
        </div>
      </div>

      <!-- Selection Bar -->
      <div
        class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-gray-50 px-4 py-3"
      >
        <label
          class="flex cursor-pointer items-center gap-2 text-sm text-gray-600"
        >
          <input
            type="checkbox"
            :checked="
              filteredProducts.length > 0 &&
              filteredProducts.every((product) =>
                selectedProducts.includes(product.id),
              )
            "
            @change="selectAll($event.target.checked)"
            class="size-4 rounded border-gray-300 text-primary focus:ring-primary"
          />
          Select all
        </label>

        <span class="text-sm font-medium text-primary">
          {{ selectedProducts.length }} selected
        </span>
      </div>

      <!-- Product List -->
      <div v-if="filteredProducts.length" class="divide-y divide-gray-100">
        <div
          v-for="product in filteredProducts"
          :key="product.id"
          class="flex items-center gap-3 p-4 transition hover:bg-gray-50"
          :class="selectedProducts.includes(product.id) ? 'bg-primary/5' : ''"
        >
          <input
            type="checkbox"
            :checked="selectedProducts.includes(product.id)"
            @change="toggleProduct(product.id)"
            class="size-4 shrink-0 rounded border-gray-300 text-primary focus:ring-primary"
          />

          <div
            class="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-100 bg-gray-50"
          >
            <UIcon name="i-lucide-image" class="size-6 text-gray-300" />
          </div>

          <div class="min-w-0 flex-1">
            <h3 class="truncate text-sm font-medium text-gray-900">
              {{ product.name }}
            </h3>
            <p class="mt-1 text-xs text-gray-500">SKU: {{ product.sku }}</p>
          </div>

          <div class="hidden text-right sm:block">
            <p class="text-sm font-semibold text-gray-900">
              ৳{{ product.price.toLocaleString() }}
            </p>
            <span class="text-xs text-emerald-600">
              {{ product.status }}
            </span>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="px-4 py-16 text-center">
        <UIcon
          name="i-lucide-package-search"
          class="mx-auto size-10 text-gray-300"
        />
        <h3 class="mt-3 font-medium text-gray-900">No products found</h3>
        <p class="mt-1 text-sm text-gray-500">
          Try searching with a different keyword.
        </p>
      </div>

      <!-- Footer -->
      <div
        class="flex flex-col-reverse justify-between gap-3 border-t border-gray-200 p-4 sm:flex-row sm:items-center"
      >
        <p class="text-sm text-gray-500">
          {{ selectedProducts.length }} products selected
        </p>

        <button
          type="button"
          :disabled="!selectedProducts.length"
          class="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <UIcon name="i-lucide-plus" class="size-4" />
          Add Selected Products
        </button>
      </div>
    </div>
  </div>
</template>
