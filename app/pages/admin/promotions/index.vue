<script setup>
definePageMeta({
  layout: "admin",
});

const promoStore = usePromoStore();
const { promotions } = storeToRefs(promoStore);

onMounted(async () => {
  await promoStore.all();
});

useSeoMeta({
  title: "All Promotions",
});
</script>

<template>
  <main class="space-y-6">
    <div class="card">
      <div class="card__header">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-gray-900">
            Promotions
          </h1>

          <p class="mt-1 text-sm text-gray-500">
            Manage your promotions and their information.
          </p>
        </div>

        <NuxtLink to="/admin/promotions/create" class="base__button">
          Add Promotion
        </NuxtLink>
      </div>

      <div class="card__body">
        <div
          class="overflow-hidden rounded-xl border border-border overflow-x-auto"
        >
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Position</th>
                <th>Status</th>
                <th class="text-right">Action</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="promo in promotions.data" :key="promo.id">
                <td>
                  <NuxtImg
                    :src="promo.image_url"
                    :alt="promo.name"
                    class="h-14 w-auto rounded object-cover"
                  />
                </td>

                <td class="font-medium">
                  {{ promo.name }}
                </td>

                <td>
                  {{ promo.position || "—" }}
                </td>

                <td>
                  <span
                    :class="
                      promo.is_active
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    "
                    class="inline-flex rounded-full px-3 py-1 text-xs font-medium"
                  >
                    {{ promo.is_active ? "Active" : "Inactive" }}
                  </span>
                </td>

                <td>
                  <div class="flex justify-end gap-2">
                    <NuxtLink
                      :to="`/admin/promotions/${promo.id}/edit`"
                      class="action__edit"
                      >Edit</NuxtLink
                    >

                    <button
                      type="button"
                      class="action__delete"
                      @click="deletePromo(promo.id)"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>

              <tr v-if="!promotions.data?.length">
                <td colspan="10" class="py-8 text-center text-gray-500">
                  No promotions found.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </main>
</template>
