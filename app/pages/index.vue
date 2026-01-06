<template>
  <UContainer class="pt-12 pb-24">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-4xl font-bold">Nama Toko</h1>
      <NuxtLink to="/keranjang">
        <UButton :label="`Keranjang (${cartItems.length})`" icon="i-heroicons-shopping-cart" color="neutral"
          variant="solid" />
      </NuxtLink>
    </div>
    <div class="py-4"> Meja : 09</div>
    <div class="flex items-center gap-2 mb-8 flex-wrap">
      <UInput v-model="searchKeyword" placeholder="Cari menu..." icon="i-heroicons-magnifying-glass"
        class="w-full lg:w-1/3" />
      <UButton label="Semua" :variant="activeCategory === 'all' ? 'solid' : 'ghost'"
        :color="activeCategory === 'all' ? 'primary' : 'gray'" @click="filterByCategory('all')" />
      <UButton v-for="category in uniqueCategories" :key="category" :label="category"
        :variant="activeCategory === category ? 'solid' : 'ghost'"
        :color="activeCategory === category ? 'primary' : 'gray'" @click="filterByCategory(category)" />
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <MenuCard v-for="item in filteredMenuItems" :key="item.id" :item="item" :cart-items="cartItems"
        @add-to-cart="handleAddToCart" @update-quantity="handleUpdateQuantity" />
    </div>
  </UContainer>
  <!-- Floating "Continue Ordering" Button -->
  <div class="fixed bottom-0 left-0 right-0 p-4 bg-elevated/30 shadow-xl">
    <div class="w-full max-w-sm mx-auto">
      <NuxtLink to="/keranjang">
        <UButton UButton :label="`Keranjang (${cartItems.length})`" icon="i-heroicons-shopping-cart" color="primary"
          variant="solid" block size="xl" />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
// import { ref, useState } from 'vue';
import MenuCard from '~/components/MenuCard.vue';
const activeCategory = ref('all');
const searchKeyword = ref('');
const menuItems = ref([
  {
    id: 1,
    name: 'Nasi Goreng Spesial',
    description: 'Nasi goreng dengan telur, sosis, dan bakso.',
    price: 25000,
    image: '/gambar/nasigoreng.png',
    category: 'nasi'
  },
  {
    id: 2,
    name: 'Mie Ayam Bakso',
    description: 'Mie ayam dengan toping bakso dan pangsit.',
    price: 20000,
    image: '/gambar/mieayambakso.png',
    category: 'mie'
  },
  {
    id: 3,
    name: 'Ayam Geprek',
    description: 'Ayam goreng tepung dengan sambal pedas.',
    price: 22000,
    image: '/gambar/ayampenyet.png',
    category: 'ayam'
  },
  {
    id: 4,
    name: 'Bir',
    description: 'Segelas Bir dingin nan Nikmat',
    price: 22000,
    image: '/gambar/bir.png',
    category: 'minuman'
  },

]);

const cartItems = useState('cartItems', () => []);

// Computed property untuk mendapatkan kategori unik
const uniqueCategories = computed(() => {
  const categories = menuItems.value.map(item => item.category);
  return [...new Set(categories)]; // Menggunakan Set untuk mendapatkan nilai unik
});
// Computed property untuk memfilter menu
const filteredMenuItems = computed(() => {
  let filtered = menuItems.value;

  // Filter berdasarkan kategori
  if (activeCategory.value !== 'all') {
    filtered = filtered.filter(item => item.category === activeCategory.value);
  }

  // Filter berdasarkan keyword pencarian
  if (searchKeyword.value.trim() !== '') {
    // console.log(searchKeyword.value)
    const keyword = searchKeyword.value.toLowerCase().trim();
    filtered = filtered.filter(item =>
      item.name.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword)
    );
  }
  // console.log(filtered)

  return filtered;
});

const filterByCategory = (category) => {
  activeCategory.value = category;
  if (category === 'all')
    searchKeyword.value = '';
};

// Menangani event dari MenuCard untuk menambah item
const handleAddToCart = (item) => {
  const existingItem = cartItems.value.find(cartItem => cartItem.id === item.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cartItems.value.push({ ...item, quantity: 1 });
  }
};

// Menangani event dari MenuCard untuk memperbarui kuantitas
const handleUpdateQuantity = (itemId, newQuantity) => {
  const index = cartItems.value.findIndex(cartItem => cartItem.id === itemId);
  if (index !== -1) {
    if (newQuantity === 0) {
      cartItems.value.splice(index, 1); // Hapus item jika kuantitasnya 0
    } else {
      cartItems.value[index].quantity = newQuantity;
    }
  }
};
</script>