<script setup>
import SiteRegistration from './components/layout/SiteRegistration.vue'
import { defineAsyncComponent } from 'vue'
const BlueExperience = defineAsyncComponent(() => import('./views/BlueExperience.vue'))
</script>

<template>
  <BlueExperience />
  <SiteRegistration />
</template>
<style>
.site-registration a{color:#7590ad;background:#fbfdffdb}
</style>
