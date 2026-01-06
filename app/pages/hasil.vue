<template>
    <div class="min-h-screen bg-gray-100 flex flex-col items-center pb-24 p-8">
        <!-- Header Section -->
        <div class="flex flex-col items-center text-center mt-6 mb-6">
            <!-- <UIcon name="i-heroicons-check-circle" class="text-green-500 w-16 h-16 mb-2" /> -->

            <div class="h-24 w-24">
                <Lottie :data="CheckJson" />

            </div>
            <h1 class="text-xl font-semibold text-green-600">Your Order has been successfully sent to kitchen</h1>
        </div>

        <!-- Order Summary Card -->
        <UCard class="w-full max-w-sm rounded-3xl bg-amber-500 shadow-xl"
            :ui="{ body: { base: 'p-0', padding: 'sm:p-4' }, rounded: 'rounded-3xl' }">
            <div
                class="relative w-full rounded-3xl bg-gray-900 bg-opacity-80 p-6 flex flex-col items-center text-white">
                <h2 class="font-bold text-lg mb-2 text-center text-gray-400">
                    <UIcon name="i-heroicons-building-storefront" class="w-6 h-6 mr-1" />
                    Table 22
                </h2>
                <div class="text-4xl font-extrabold mb-2">
                    Rp123,200.00
                </div>
                <div class="text-sm text-gray-400 mb-6">
                    Sep 14, 2025 15:05
                </div>

                <div class="flex justify-between w-full text-center border-t border-b border-gray-700 py-4">
                    <div class="flex-1">
                        <div class="text-gray-400 text-sm">ORDER ID</div>
                        <div class="font-semibold">812707129</div>
                    </div>
                    <div class="h-full border-r border-gray-700 mx-2"></div>
                    <div class="flex-1">
                        <div class="text-gray-400 text-sm">QUEUE NUMBER</div>
                        <div class="font-semibold">0091</div>
                    </div>
                </div>

                <div class="mt-6">
                    <UButton icon="i-heroicons-document-text" label="View Bill" variant="ghost" class="text-invert" />
                </div>
            </div>
        </UCard>

        <!-- My Order & Bill Details -->
        <div class="w-full max-w-sm mt-6 space-y-4">
            <UCard :ui="{ body: { padding: 'sm:p-4' } }" class="bg-white shadow-xl">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="font-bold text-xl text-gray-900">My Order</h3>
                </div>

                <div class="space-y-4">

                    <div v-for="(item, index) in orderItems.slice(0, 2)" :key="index"
                        class="flex justify-between items-center text-gray-800">
                        <div class="font-semibold">{{ item.name }}</div>
                        <div class="flex-1 mx-4 border-b border-dashed border-gray-300"></div>
                        <div class="text-sm text-gray-500">x{{ item.quantity }}</div>
                        <div class="font-bold ml-4">Rp{{ item.price }}</div>
                    </div>

                    <div v-if="showAll">
                        <div v-for="(item, index) in orderItems.slice(2)" :key="index"
                            class="flex justify-between items-center text-gray-800">
                            <div class="font-semibold">{{ item.name }}</div>
                            <div class="flex-1 mx-4 border-b border-dashed border-gray-300"></div>
                            <div class="text-sm text-gray-500">x{{ item.quantity }}</div>
                            <div class="font-bold ml-4">Rp{{ item.price }}</div>
                        </div>
                    </div>
                </div>
                <div v-if="orderItems.length > 2">
                    <div class="mt-4 text-center">
                        <UButton variant="ghost" class="text-gray-500 text-sm font-semibold" @click="showAllClick()">
                            Show {{ showAll?'Less':'All' }} Items</UButton>
                    </div>
                </div>

            </UCard>

            <UCard :ui="{ body: { padding: 'sm:p-4' } }" class="bg-white shadow-xl">
                <div class="space-y-2 text-gray-800">
                    <div class="flex justify-between">
                        <span>Subtotal</span>
                        <span>Rp112,000</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span>PB1 (10%)</span>
                        <span class="text-xs font-semibold text-green-600">+Rp11,200</span>
                    </div>
                    <div class="flex justify-between font-bold text-lg border-t border-gray-200 pt-4 mt-4">
                        <span>Grand Total</span>
                        <span>Rp123,200.00</span>
                    </div>
                    <div class="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
                        <div class="flex-col">
                            <div class="text-gray-500 text-sm font-semibold">Payment Method:</div>
                            <div class="font-semibold">Pay At Counter</div>
                        </div>
                        <UIcon name="i-heroicons-banknotes" class="w-8 h-8 text-green-600" />
                    </div>
                </div>
            </UCard>
        </div>

        <!-- Footer Section -->
        <div class="w-full max-w-sm mt-6 text-center text-gray-600 text-sm">
            <div class="flex items-center justify-center space-x-2">
                <UIcon name="i-heroicons-building-storefront" class="w-4 h-4" />
                <span>Nama Toko @ Cemara Asri</span>
            </div>
            <div class="flex items-center justify-center space-x-2 mt-1">
                <UIcon name="i-heroicons-heart" class="w-4 h-4" />
                <a target="_blank" href="https://www.instagram.com/fitbyforce_id">
                    <span>Social Media Toko</span>
                </a>
            </div>
        </div>

        <!-- Floating "Continue Ordering" Button -->
        <div class="fixed bottom-0 left-0 right-0 p-4 bg-white shadow-xl">
            <div class="w-full max-w-sm mx-auto">
                <NuxtLink to="/">
                    <UButton label="Kembali" color="primary" variant="solid" block size="xl" />
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script setup>
import CheckJson from './assets/lottie/Checked.json';
const showAll = ref(false)
const orderItems = [
    { name: 'SAMCAN', quantity: 1, price: '48,000' },
    { name: 'SAMBEL EMBE AYAM PAHA', quantity: 1, price: '48,000' },
    { name: 'SAMBEL BAKAR BEBEK PAHA', quantity: 1, price: '52,000' },
    { name: 'ES TEH MANIS', quantity: 1, price: '12,000' },
];
async function showAllClick() {
    console.log("AYAYAY")
    showAll.value = !showAll.value
}
</script>
