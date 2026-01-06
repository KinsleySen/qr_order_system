<template>
  <UContainer class="py-12">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-4xl font-bold">Keranjang Belanja</h1>
      <NuxtLink to="/">
        <UButton label="Kembali ke Menu" color="gray" variant="ghost" icon="i-heroicons-arrow-left" />
      </NuxtLink>
    </div>

    <div v-if="cartItems.length === 0">
      <UAlert icon="i-heroicons-shopping-bag" title="Keranjang masih kosong"
        description="Tambahkan beberapa item dari menu." color="gray" variant="solid" />
    </div>

    <div v-else>
      <div class="space-y-4">
        <UCard v-for="item in cartItems" :key="item.id">
          <div class="flex justify-between items-center">
            <div class="flex-1">
              <h4 class="font-semibold">{{ item.name }}</h4>
              <p class="text-gray-500 text-sm">Jumlah: {{ item.quantity }}</p>
              <p class="text-primary-500 font-medium">Rp{{ (item.price * item.quantity).toLocaleString('id-ID') }}</p>
            </div>
            <div class="ml-4">
              <UButton icon="i-heroicons-minus" variant="soft" color="error" @click="removeItem(item.id)" />
            </div>
          </div>
        </UCard>
      </div>

      <div class="mt-8 pt-4 border-t border-gray-200 dark:border-gray-700">
        <h3 class="text-xl font-bold text-right">
          Total Pesanan: Rp{{ totalPrice.toLocaleString('id-ID') }}
        </h3>
        <div class="text-right mt-4">

          <!-- <NuxtLink to="/hasil"> -->
            <UButton @click="viewBill()" label="Pesan Sekarang" icon="i-heroicons-check-circle" color="primary" size="lg" />
          <!-- </NuxtLink> -->
        </div>
      </div>
    </div>
  </UContainer>
</template>

<script setup>
import { computed } from 'vue';
const { $swal } = useNuxtApp();

const cartItems = useState('cartItems', () => [{ name: "Nasi Goreng", quantity: 1, price: 1000, id: 1 }]);

const totalPrice = computed(() => {
  return cartItems.value.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
});

const removeItem = (id) => {
  cartItems.value = cartItems.value.filter(item => item.id !== id);
};

const viewBill = () => {
  $swal.fire({
    title: 'Lanjutkan Pesanan?',
    text: 'Pastikan pesanan kamu sudah sesuai ya',
    
    icon: 'question',
    confirmButtonText: 'Ya',
    confirmButtonColor:'#08CB00',
    showCancelButton:true,
    cancelButtonColor:'#FB4141'
  }).then((v)=>{
    if(v.value){
      navigateTo("/hasil")
    }

  });
};
</script>