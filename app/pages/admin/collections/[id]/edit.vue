<script setup>
definePageMeta({
  layout: "admin",
});

const toast = useToast();
const route = useRoute();
const collectionStore = useCollectionStore();

const form = reactive({
  title: "",
  slug: "",
  description: "",
  layout: "carousel",
  status: "active",
  sort_order: 5,
  starts_at: "",
  ends_at: "",
});

onMounted(async () => {
  const response = await collectionStore.show(route.params.id);
  Object.assign(form, {
    title: response.data?.title,
    slug: response.data?.slug,
    description: response.data?.description ?? "",
    layout: response.data?.layout,
    status: response.data?.status,
    sort_order: response.data?.sort_order,
    starts_at: response.data?.starts_at ?? "",
    ends_at: response.data?.ends_at ?? "",
  });
});

const layouts = [
  { label: "Carousel", value: "carousel", icon: "i-lucide-gallery-horizontal" },
  { label: "Grid", value: "grid", icon: "i-lucide-grid-2x2" },
  { label: "List", value: "list", icon: "i-lucide-list" },
];

useSeoMeta({
  title: "Create Collection",
});

const submit = async () => {
  const response = await collectionStore.update(route.params.id, form);
  try {
    toast.add({
      title: response.message,
      color: "success",
    });
    await navigateTo("/admin/collections");
  } catch (error) {
    toast.add({
      title: error.message,
      color: "error",
    });
  }
};
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-semibold text-gray-900">Create Collection</h1>
        <p class="mt-1 text-sm text-gray-500">
          Create a new product collection and configure its settings.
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

    <form
      @submit.prevent="submit"
      class="grid grid-cols-1 gap-6 lg:grid-cols-3"
    >
      <div class="space-y-6 lg:col-span-2">
        <div class="rounded-xl border border-gray-200 bg-white p-5">
          <div class="mb-5">
            <h2 class="font-semibold text-gray-900">General Information</h2>
            <p class="mt-1 text-sm text-gray-500">
              Basic details about your collection.
            </p>
          </div>

          <div class="space-y-5">
            <div>
              <label class="mb-2 block text-sm font-medium text-gray-700">
                Collection Title <span class="text-red-500">*</span>
              </label>
              <input
                v-model="form.title"
                type="text"
                placeholder="Enter collection title"
                required
                class="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium text-gray-700">
                Slug <span class="text-red-500">*</span>
              </label>
              <input
                v-model="form.slug"
                type="text"
                placeholder="coming-soon"
                required
                class="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
              <p class="mt-1.5 text-xs text-gray-400">
                URL-friendly identifier for this collection.
              </p>
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                v-model="form.description"
                rows="4"
                placeholder="Write a short description..."
                class="w-full resize-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>
          </div>
        </div>

        <!-- Layout Settings -->
        <div class="rounded-xl border border-gray-200 bg-white p-5">
          <div class="mb-5">
            <h2 class="font-semibold text-gray-900">Display Layout</h2>
            <p class="mt-1 text-sm text-gray-500">
              Choose how products appear in this collection.
            </p>
          </div>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              v-for="layout in layouts"
              :key="layout.value"
              type="button"
              @click="form.layout = layout.value"
              class="flex flex-col items-center gap-3 rounded-xl border p-5 transition"
              :class="
                form.layout === layout.value
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-gray-200 text-gray-500 hover:border-gray-300'
              "
            >
              <UIcon :name="layout.icon" class="size-7" />
              <span class="text-sm font-medium">
                {{ layout.label }}
              </span>

              <UIcon
                v-if="form.layout === layout.value"
                name="i-lucide-check-circle-2"
                class="size-4"
              />
            </button>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Status -->
        <div class="rounded-xl border border-gray-200 bg-white p-5">
          <h2 class="font-semibold text-gray-900">Publishing</h2>
          <p class="mt-1 text-sm text-gray-500">
            Manage collection visibility.
          </p>

          <div class="mt-5">
            <label class="mb-2 block text-sm font-medium text-gray-700">
              Status
            </label>

            <select
              v-model="form.status"
              class="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-primary"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        <!-- Sorting -->
        <div class="rounded-xl border border-gray-200 bg-white p-5">
          <h2 class="font-semibold text-gray-900">Display Order</h2>
          <p class="mt-1 text-sm text-gray-500">Lower numbers appear first.</p>

          <div class="mt-4">
            <label class="mb-2 block text-sm font-medium text-gray-700">
              Sort Order
            </label>
            <input
              v-model.number="form.sort_order"
              type="number"
              min="0"
              class="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-primary"
            />
          </div>
        </div>

        <!-- Schedule -->
        <div class="rounded-xl border border-gray-200 bg-white p-5">
          <div class="mb-5">
            <h2 class="font-semibold text-gray-900">Schedule</h2>
            <p class="mt-1 text-sm text-gray-500">
              Set when this collection should be available.
            </p>
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-gray-700">
              Start Date
            </label>
            <input
              v-model="form.starts_at"
              type="datetime-local"
              class="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-gray-700">
              End Date
            </label>
            <input
              v-model="form.ends_at"
              type="datetime-local"
              class="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-primary"
            />
          </div>
        </div>

        <!-- Actions -->
        <div class="rounded-xl border border-gray-200 bg-white p-5">
          <button
            type="submit"
            :disabled="collectionStore.loading"
            class="flex w-full items-center justify-center gap-2 rounded bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <UIcon
              :name="
                collectionStore.loading ? 'i-lucide-loader' : 'i-lucide-save'
              "
              :class="['size-4', collectionStore.loading && 'animate-spin']"
            />
            Save Changes
          </button>

          <NuxtLink
            to="/collections"
            class="mt-3 flex w-full items-center justify-center rounded border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </NuxtLink>
        </div>
      </div>
    </form>
  </div>
</template>
