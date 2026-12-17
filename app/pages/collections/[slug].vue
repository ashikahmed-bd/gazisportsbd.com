<script setup>
const route = useRoute();

const collectionStore = useCollectionStore();

const {
  data: collection,
  pending,
  error,
  refresh,
} = await useAsyncData(
  `collection-${route.params.slug}`,
  () => collectionStore.getCollectionBySlug(route.params.slug),
  {
    watch: [() => route.params.slug],
  },
);

const page = ref(1);

const form = reactive({
  page: page.value,
});
</script>

<template>
  <main>
    <template v-if="pending">
      <LoadingState />
    </template>
    <template v-else-if="error">
      <ErrorState :retry="refresh" />
    </template>
    <template v-else-if="collection">
      <!-- Breadcrumb -->
      <div class="border-b border-border bg-white">
        <div class="mx-auto max-w-7xl px-4 py-3">
          <nav class="flex items-center gap-2 text-sm text-body">
            <NuxtLink to="/">Home</NuxtLink>
            <UIcon name="i-lucide-chevron-right" class="size-4" />
            <NuxtLink to="/collections">Collections</NuxtLink>
            <UIcon name="i-lucide-chevron-right" class="size-4" />
            <span class="font-medium text-body">{{
              collection.collection?.title
            }}</span>
          </nav>
        </div>
      </div>

      <div class="mx-auto max-w-7xl px-4 py-6">
        <!-- Collection Banner -->
        <div class="relative overflow-hidden mb-6">
          <div class="relative z-10 max-w-2xl">
            <span
              class="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-[#009bb8]"
            >
              <UIcon name="i-lucide-sparkles" class="size-3.5" />
              Featured Collection
            </span>

            <h1 class="text-2xl font-bold text-title sm:text-3xl">
              {{ collection.collection?.title }}
            </h1>

            <p class="max-w-xl text-sm leading-6 text-body">
              {{ collection.collection?.description }}
            </p>
          </div>

          <UIcon
            name="i-lucide-shopping-bag"
            class="absolute -bottom-8 right-8 size-40 text-cyan-50"
          />
        </div>

        <!-- Products Section -->
        <div
          class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5"
        >
          <ProductCard
            v-for="product in collection.data"
            :key="product.id"
            :product="product"
          />
        </div>

        <div class="flex justify-center py-8">
          <UPagination
            v-model:page="form.page"
            show-edges
            :sibling-count="1"
            :total="products?.meta?.total"
            :items-per-page="products?.meta?.per_page"
          />
        </div>
      </div>
    </template>
    <template v-else>
      <EmptyState />
    </template>
  </main>
</template>
