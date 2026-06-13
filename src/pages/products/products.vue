<template>
    <div class="">halaman produk</div>
    <Button variant="default" @click="test">
        Primary Button
    </Button>
    <div>{{ a }}</div>
</template>

<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { ref } from 'vue'
var a = ref(0)
function test() {
  a.value = a.value + 1
}
</script>