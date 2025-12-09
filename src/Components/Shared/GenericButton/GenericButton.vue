<template>
  <button class="button" @click="$emit('submit')">
    {{ title }}
  </button>
</template>

<script>
export default {
  name: 'GenericButton',
  props: {
    title: {
      type: String,
      required: true
    }
  },
  emits: ['submit']
}
</script>

<style src="./GenericButton.scss" lang="scss" scoped></style>
