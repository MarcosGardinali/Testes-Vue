<template>
  <div class="structure">
    <Sidebar />
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script>
import Sidebar from '@/Components/Shared/Sidebar/Sidebar.vue'

export default {
  name: 'Structure',
  components: { Sidebar }
}
</script>

<style src="./Structure.scss" lang="scss" scoped></style>
