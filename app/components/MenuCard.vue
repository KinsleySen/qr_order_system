<template>
  <UCard>
    <div class="flex flex-row align-start items-start content-start">
      <div class="w-1/3 aspect-square flex-shrink-0 relative p-1">
        <img :src="item.image" :alt="item.name" class="menu-image" />
      </div>

      
      <div class="w-2/3 flex flex-col px-4">
        <h3 class="text-lg font-bold">{{ item.name }}</h3>
        <p class="text-gray-500 text-sm mt-1 mb-3 flex-grow">{{ item.description }}</p>

        <div class="flex justify-between items-center mt-auto">
          <span class="text-primary-500 font-semibold">
            Rp{{ item.price.toLocaleString('id-ID') }}
          </span>

          <div v-if="itemInCart" class="flex items-center border border-gray-300 rounded-md overflow-hidden">
            <UButton icon="i-heroicons-minus"variant="subtle" color="error" square @click="decreaseQuantity"
              class="border-r border-gray-300" />
            <div class="w-8 h-8 flex items-center justify-center bg-white text-sm font-medium text-black">
              {{ itemInCart.quantity }}
            </div>
            <UButton icon="i-heroicons-plus" variant="subtle" color="primary" square @click="increaseQuantity"
              class="border-l border-gray-300" />
          </div>

          <UButton v-else icon="i-heroicons-plus" label="Tambah" color="primary" @click="addToCart" />
        </div>
      </div>
    </div>
  </UCard>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  cartItems: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['add-to-cart', 'update-quantity']);

const itemInCart = computed(() => {
  return props.cartItems.find(cartItem => cartItem.id === props.item.id);
});

const addToCart = () => {
  emit('add-to-cart', props.item);
};

const increaseQuantity = () => {
  emit('update-quantity', props.item.id, itemInCart.value.quantity + 1);
};

const decreaseQuantity = () => {
  const newQuantity = itemInCart.value.quantity - 1;
  if (newQuantity <= 0) {
    // Hapus item jika kuantitasnya 0
    emit('update-quantity', props.item.id, 0);
  } else {
    emit('update-quantity', props.item.id, newQuantity);
  }
};
</script>

<style scoped>
.menu-card {
  /* Trik untuk membuat gambar persegi dan tulisan di sampingnya */
  display: flex;
  overflow: hidden;
  height: 200px;
}

.menu-image {
  width: 100%;
  /* height: 100%; */
  object-fit: cover;
  border-radius: 8px;
  aspect-ratio: 1/1;
  /* Menambah border radius agar terlihat serasi dengan UCard */
}
</style>