<script setup>
definePageMeta({
  layout: "admin",
});

const route = useRoute();
const router = useRouter();
const toast = useToast();

const promoStore = usePromoStore();
const { promotion, loading } = storeToRefs(promoStore);

const form = reactive({
  name: "",
  position: "hero",
  url: "",
  starts_at: "",
  ends_at: "",
  sort_order: 0,
  is_active: true,
});

const media = reactive({
  image: null,
});

const formatDate = (date) => {
  if (!date) return "";
  return date.split("T")[0];
};

onMounted(async () => {
  const response = await promoStore.show(route.params.id);

  Object.assign(form, {
    name: response.data?.name ?? "",
    position: response.data?.position ?? "hero",
    url: response.data?.url ?? "",
    starts_at: formatDate(response.data?.starts_at),
    ends_at: formatDate(response.data?.ends_at),
    sort_order: response.data?.sort_order ?? 0,
    is_active: response.data?.is_active,
  });
});

const submit = async () => {
  const response = await promoStore.update(route.params.id, {
    ...form,
    starts_at: form.starts_at,
    ends_at: form.ends_at,
  });

  toast.add({
    title: response.message,
    color: "success",
  });
};

const bannerUpload = async () => {
  if (!media.image) return;

  const payload = new FormData();
  payload.append("image", media.image);

  await promoStore.banner(route.params.id, payload);
};

useSeoMeta({
  title: "Edit Promotion",
});
</script>

<template>
  <main class="bg-gray-50 min-h-screen">
    <div class="p-6">
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Edit Promotion</h1>
          <p class="mt-1 text-sm text-gray-500">
            Update promotion banner information.
          </p>
        </div>

        <button
          @click="router.back()"
          class="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100"
        >
          Back
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <!-- Promotion Information -->
        <form
          @submit.prevent="submit"
          class="col-span-2 space-y-6 rounded-xl border border-gray-200 bg-white p-6"
        >
          <div>
            <label class="mb-2 block text-sm font-medium text-gray-700">
              Promotion Name
            </label>

            <input
              v-model="form.name"
              type="text"
              required
              placeholder="e.g. Summer Sale"
              class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-gray-700">
              Position
            </label>

            <select
              v-model="form.position"
              class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:outline-none"
            >
              <option value="hero">Hero</option>
              <option value="middle">Middle</option>
              <option value="bottom">Bottom</option>
            </select>
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-gray-700">
              Redirect URL
            </label>

            <input
              v-model="form.url"
              type="url"
              placeholder="https://example.com/products"
              class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:outline-none"
            />
          </div>

          <div class="grid gap-6 md:grid-cols-2">
            <div>
              <label class="mb-2 block text-sm font-medium text-gray-700">
                Starts At
              </label>

              <input
                v-model="form.starts_at"
                type="date"
                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium text-gray-700">
                Ends At
              </label>

              <input
                v-model="form.ends_at"
                type="date"
                :min="form.starts_at || undefined"
                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div class="grid gap-6 md:grid-cols-2">
            <div>
              <label class="mb-2 block text-sm font-medium text-gray-700">
                Sort Order
              </label>

              <input
                v-model.number="form.sort_order"
                type="number"
                min="0"
                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium text-gray-700">
                Status
              </label>

              <select
                v-model="form.is_active"
                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:outline-none"
              >
                <option :value="true">Active</option>
                <option :value="false">Inactive</option>
              </select>
            </div>
          </div>

          <div class="flex justify-end border-t border-gray-100 pt-5">
            <BaseButton :loading="loading"> Update Promotion </BaseButton>
          </div>
        </form>

        <!-- Promotion Image -->
        <form
          @submit.prevent="bannerUpload"
          class="h-fit rounded-xl border border-gray-200 bg-white p-5"
        >
          <div class="mb-4">
            <h2 class="text-lg font-semibold text-gray-900">Promotion Image</h2>
            <p class="mt-1 text-sm text-gray-500">
              Upload your promotion banner.
            </p>
          </div>

          <div class="space-y-4">
            <UFileUpload
              v-model="media.image"
              icon="i-lucide-image"
              label="Choose banner image"
              accept="image/*"
              class="w-full"
            />

            <div
              v-if="promoStore.promo?.image"
              class="overflow-hidden rounded-lg border border-gray-200"
            >
              <NuxtImg
                :src="promoStore.promo.image"
                alt="Promotion banner"
                class="w-full object-contain"
              />
            </div>

            <BaseButton
              :loading="loading"
              :disabled="!media.image"
              class="w-full"
            >
              Upload Image
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </main>
</template>
