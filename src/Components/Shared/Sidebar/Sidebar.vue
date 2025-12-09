<template>
  <aside class="sidebar" :class="{ 'sidebar--collapsed': isCollapsed }">
    <div class="sidebar__header">
      <h2 v-if="!isCollapsed" class="sidebar__title">Módulos</h2>
      <button class="sidebar__toggle" @click="toggleSidebar">
        <ChevronLeft v-if="!isCollapsed" :size="20" />
        <ChevronRight v-else :size="20" />
      </button>
    </div>
    <nav class="sidebar__nav">
      <router-link v-for="module in modules" :key="module.path" :to="module.path" class="sidebar__link"
        :title="module.name">
        <component :is="module.icon" :size="20" />
        <span v-if="!isCollapsed" class="sidebar__link-text">{{ module.name }}</span>
      </router-link>
    </nav>
  </aside>
</template>

<script>
import { ChevronLeft, ChevronRight, Send } from 'lucide-vue-next'

export default {
  name: 'Sidebar',
  components: { ChevronLeft, ChevronRight, Send },
  data() {
    return {
      isCollapsed: false,
      moduleIcons: {
        Telegram: Send
      }
    }
  },
  computed: {
    modules() {
      return this.$router.options.routes[0].children.map(route => {
        const name = route.name
        return {
          name,
          path: route.path,
          icon: this.moduleIcons[name] || Send
        }
      })
    }
  },
  methods: {
    toggleSidebar() {
      this.isCollapsed = !this.isCollapsed
    }
  }
}
</script>

<style src="./Sidebar.scss" lang="scss" scoped></style>
