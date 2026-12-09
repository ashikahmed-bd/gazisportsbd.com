<script setup>
definePageMeta({
  layout: "admin",
});

const collectionStore = useCollectionStore();
const { collections } = storeToRefs(collectionStore);

onMounted(async () => {
  await collectionStore.get();
});

useSeoMeta({
  title: "All Collections",
});

const deleteCollection = async (collectionId) => {
  if (confirm("Are you sure you want to delete this collection?")) {
    await collectionStore.delete(collectionId);
    await collectionStore.get();
  }
};
</script>

<template>
  <div class="space-y-4">
    <!-- Header -->
    <div class="flex items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-semibold text-gray-900">All Collections</h1>
        <p class="mt-1 text-sm text-gray-500">
          Manage your product collections and organize your storefront.
        </p>
      </div>

      <NuxtLink
        to="/admin/collections/create"
        class="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary/90"
      >
        <UIcon name="i-lucide-plus" class="size-4" />
        Create Collection
      </NuxtLink>
    </div>

    <!-- Collection List -->
    <div class="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div
        class="flex flex-col justify-between gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center"
      >
        <div>
          <h2 class="font-semibold text-gray-900">Collections</h2>
          <p class="mt-1 text-xs text-gray-500">
            {{ collections.data?.length ?? 0 }} collections found.
          </p>
        </div>
      </div>

      <div v-if="collections.data?.length">
        <div
          v-for="collection in collections.data"
          :key="collection.id"
          class="flex flex-col gap-4 p-4 transition hover:bg-gray-50/70 sm:flex-row sm:items-center"
        >
          <div
            class="size-20 shrink-0 overflow-hidden rounded border border-gray-100 bg-gray-50"
          >
            <NuxtImg
              :src="collection.image_url"
              :alt="collection.title"
              class="size-full object-cover"
            />
          </div>

          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="font-semibold text-gray-900">
                {{ collection.title }}
              </h3>

              <span
                :class="{
                  'bg-emerald-50 text-emerald-700':
                    collection.status === 'active',
                  'bg-gray-100 text-gray-600': collection.status === 'inactive',
                  'bg-amber-50 text-amber-700': collection.status === 'draft',
                  'bg-blue-50 text-blue-700': collection.status === 'scheduled',
                }"
                class="rounded-full px-2.5 py-1 text-xs font-medium capitalize"
              >
                {{ collection.status }}
              </span>
            </div>

            <p class="mt-1 text-sm text-gray-500">
              {{ collection.description ?? "No description available" }}
            </p>

            <div
              class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500"
            >
              <span class="inline-flex items-center gap-1">
                <UIcon name="i-lucide-link" class="size-3.5" />
                {{ collection.slug }}
              </span>

              <span class="inline-flex items-center gap-1 capitalize">
                <UIcon name="i-lucide-layout-grid" class="size-3.5" />
                {{ collection.layout }}
              </span>

              <span class="inline-flex items-center gap-1">
                <UIcon name="i-lucide-package" class="size-3.5" />
                {{ collection.products_count }} Products
              </span>

              <span class="inline-flex items-center gap-1">
                <UIcon name="i-lucide-arrow-down-up" class="size-3.5" />
                Order: {{ collection.sort_order }}
              </span>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex shrink-0 items-center gap-2">
            <NuxtLink
              :to="`/admin/collections/${collection.id}/products`"
              class="flex size-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-emerald-500 hover:text-emerald-600"
              title="Add products"
            >
              <UIcon name="i-lucide-package-plus" class="size-4" />
            </NuxtLink>

            <NuxtLink
              :to="`/admin/collections/${collection.id}/edit`"
              class="flex size-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-primary hover:text-primary"
              title="Edit collection"
            >
              <UIcon name="i-lucide-pencil" class="size-4" />
            </NuxtLink>

            <button
              type="button"
              @click="deleteCollection(collection.id)"
              :disabled="collectionStore.loading"
              class="flex size-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              title="Delete collection"
            >
              <UIcon name="i-lucide-trash-2" class="size-4" />
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="px-4 py-16 text-center">
        <div
          class="mx-auto flex size-14 items-center justify-center rounded-full bg-gray-100"
        >
          <UIcon name="i-lucide-layers" class="size-7 text-gray-400" />
        </div>

        <h3 class="mt-4 font-semibold text-gray-900">No collections found</h3>
        <p class="mt-1 text-sm text-gray-500">
          Get started by creating your first collection.
        </p>

        <NuxtLink
          to="/collections/create"
          class="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90"
        >
          <UIcon name="i-lucide-plus" class="size-4" />
          Create Collection
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
