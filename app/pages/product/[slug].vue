<script setup>
const route = useRoute();

const cartStore = useCartStore();
const productStore = useProductStore();

const {
  data: product,
  pending,
  error,
  refresh,
} = await useAsyncData(
  `product-${route.params.slug}`,
  () => productStore.getProduct(route.params.slug),
  {
    watch: [() => route.params.slug],
  },
);

const quantity = ref(1);

const selectedAttributes = reactive({});

const selectAttribute = (attribute, option) => {
  selectedAttributes[attribute] = option.slug;
};

const selectedVariant = computed(() => {
  if (!product.value?.variants?.length) {
    return null;
  }

  if (!Object.keys(selectedAttributes).length) {
    return null;
  }

  return product.value.variants.find((variant) => {
    return Object.entries(selectedAttributes).every(([attribute, option]) => {
      return variant.options.some(
        (item) =>
          item.attribute.slug === attribute && item.option.slug === option,
      );
    });
  });
});

const addToCart = async (product) => {
  await cartStore.add({
    product_id: product.id,
    variant_id: selectedVariant.value?.id,
    quantity: Number(quantity.value),
    options: selectedAttributes,
  });

  await cartStore.getItems();
};

const buyNow = async (product) => {
  await cartStore.buyNow({
    product_id: product.id,
    variant_id: selectedVariant.value?.id,
    quantity: Number(quantity.value),
    options: selectedAttributes,
  });

  await cartStore.getItems();
  navigateTo("/checkout");
};
</script>

<template>
  <main>
    <template v-if="pending">
      <LoadingState />
    </template>
    <template v-else-if="error">
      <ErrorState :retry="refresh" />
    </template>
    <template v-else-if="product">
      <SeoMeta
        :title="product.meta_title ?? product.name"
        :description="product.meta_description ?? product.summary"
        :keywords="product.meta_keywords ?? product.name"
      />

      <div class="bg-gray-50">
        <div class="bg-white border-b border-gray-200">
          <div class="max-w-7xl mx-auto px-4 py-3 overflow-x-auto">
            <nav
              class="flex items-center gap-2 text-xs sm:text-sm text-gray-500 whitespace-nowrap"
            >
              <a href="#" class="hover:text-gray-800 transition-colors">Home</a>
              <span class="text-gray-300">&rsaquo;</span>
              <a href="#" class="hover:text-gray-800 transition-colors">{{
                product.category?.name
              }}</a>
              <span class="text-gray-300">&rsaquo;</span>
              <a href="#" class="hover:text-gray-800 transition-colors">{{
                product.club?.name
              }}</a>
              <span class="text-gray-300">&rsaquo;</span>
              <span class="text-gray-800 font-medium truncate max-w-none">{{
                product.name
              }}</span>
            </nav>
          </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 py-6">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10">
            <div class="w-full">
              <ProductGallery
                :images="
                  [product.cover_url, ...(product.gallery || [])].filter(
                    Boolean,
                  )
                "
              />
            </div>

            <div class="flex flex-col gap-4">
              <div class="block">
                <h1
                  class="text-xl sm:text-2xl font-bold text-title leading-snug"
                >
                  {{ product.name }}
                </h1>
                <p class="text-sm text-body">
                  {{ product.brand?.name }} &middot; {{ product.club?.name }}
                </p>
              </div>

              <div class="flex items-center gap-3 flex-wrap">
                <span class="text-2xl sm:text-3xl font-bold text-body">
                  {{ $currency(selectedVariant?.price ?? product.price) }}
                </span>

                <span
                  v-if="selectedVariant?.base_price ?? product.has_discount"
                  class="text-lg text-gray-400 line-through"
                >
                  {{
                    $currency(selectedVariant?.base_price ?? product.base_price)
                  }}
                </span>

                <span
                  v-if="product.has_discount"
                  class="bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded"
                >
                  -{{
                    Math.round(
                      (1 -
                        Number(selectedVariant?.price ?? product.price) /
                          Number(
                            selectedVariant?.base_price ?? product.base_price,
                          )) *
                        100,
                    )
                  }}%
                </span>
                <div v-if="selectedVariant" class="text-sm">
                  <span v-if="selectedVariant.stock > 0" class="text-green-600">
                    In Stock: {{ selectedVariant.stock }}
                  </span>

                  <span v-else class="text-red-600"> Out of Stock </span>
                </div>
              </div>

              <MDC :value="product.summary" class="prose max-w-none" />

              <div
                v-for="attribute in product.attributes"
                :key="attribute.id"
                class="space-y-2"
              >
                <h3 class="text-sm font-semibold">
                  {{ attribute.name }}
                </h3>

                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="option in attribute.options"
                    :key="option.id"
                    type="button"
                    @click="selectAttribute(attribute.slug, option)"
                    :class="[
                      'rounded cursor-pointer border px-4 py-2 text-sm font-medium transition',
                      selectedAttributes[attribute.slug] === option.slug
                        ? 'border-black bg-black text-white'
                        : 'border-border bg-white text-gray-700 hover:border-primary',
                    ]"
                  >
                    {{ option.name }}
                  </button>
                </div>
              </div>

              <div class="space-y-4">
                <div
                  class="flex items-center justify-between rounded-xl border border-border bg-gray-50 px-4 py-3"
                >
                  <span class="text-sm font-medium text-body"> Quantity </span>

                  <div
                    class="flex items-center overflow-hidden rounded border border-border bg-white"
                  >
                    <button
                      type="button"
                      @click="quantity > 1 && quantity--"
                      :disabled="quantity <= 1"
                      class="flex h-11 w-11 items-center justify-center text-gray-600 transition hover:bg-gray-100 hover:text-black disabled:opacity-40"
                    >
                      <UIcon name="i-lucide-minus" class="size-4" />
                    </button>

                    <input
                      v-model.number="quantity"
                      type="number"
                      min="1"
                      class="h-11 w-14 border-x border-gray-200 text-center text-base font-bold outline-none"
                    />

                    <button
                      type="button"
                      @click="quantity++"
                      class="flex h-11 w-11 items-center justify-center text-gray-600 transition hover:bg-gray-100 hover:text-black disabled:opacity-40"
                    >
                      <UIcon name="i-lucide-plus" class="size-4" />
                    </button>
                  </div>
                </div>

                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <BaseButton
                    @click="addToCart(product)"
                    :loading="cartStore.loading"
                    :disabled="cartStore.loading"
                    class="rounded text-base font-semibold transition hover:scale-105"
                  >
                    <UIcon name="i-lucide-shopping-cart" class="mr-2 size-5" />
                    Add to Cart
                  </BaseButton>

                  <button
                    type="button"
                    @click="buyNow(product)"
                    :disabled="cartStore.loading"
                    class="inline-flex items-center justify-center px-4 py-2.5 rounded bg-black text-gray-100 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <template v-if="cartStore.loading">
                      <UIcon
                        name="i-lucide-loader-circle"
                        class="mr-2 size-5 animate-spin"
                      />
                      Processing...
                    </template>

                    <template v-else>
                      <UIcon name="i-lucide-zap" class="mr-2 size-5" />
                      Buy Now
                    </template>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            v-if="product.description"
            class="mt-10 bg-white rounded-xl border border-border p-4"
          >
            <h2 class="text-lg font-bold text-gray-900 mb-3">Description</h2>

            <MDC :value="product.description" class="prose max-w-none" />
          </div>

          <!-- You May Also Like -->
          <div v-if="false" class="mt-10">
            <div class="flex items-center justify-between mb-5">
              <h2 class="text-lg font-bold text-gray-900">You May Also Like</h2>
              <a
                href="#"
                class="text-sm font-medium text-red-600 hover:underline"
                >View all</a
              >
            </div>
            <div
              class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
            >
              <div
                v-for="related in relatedProducts"
                :key="related.name"
                class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow group cursor-pointer"
              >
                <div class="relative aspect-square bg-gray-50 overflow-hidden">
                  <img
                    :src="related.img"
                    :alt="related.name"
                    class="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                  />
                  <button
                    class="absolute top-2 right-2 w-7 h-7 bg-white rounded-full shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <svg
                      class="w-3.5 h-3.5 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </button>
                </div>
                <div class="p-2.5 sm:p-3">
                  <p class="text-xs text-gray-500">{{ related.club }}</p>
                  <p
                    class="text-xs sm:text-sm font-semibold text-gray-800 mt-0.5 leading-tight"
                  >
                    {{ related.name }}
                  </p>
                  <div class="flex items-center gap-2 mt-2 flex-wrap">
                    <span class="text-sm font-bold text-gray-900">
                      &#x0E3F;{{ related.price.toLocaleString() }}
                    </span>
                    <span
                      v-if="related.original"
                      class="text-xs text-gray-400 line-through"
                    >
                      &#x0E3F;{{ related.original.toLocaleString() }}
                    </span>
                    <span
                      v-if="related.discount"
                      class="bg-red-100 text-red-600 text-xs font-medium px-1.5 py-0.5 rounded"
                    >
                      -{{ related.discount }}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
    <template v-else>
      <EmptyState />
    </template>
  </main>
</template>
