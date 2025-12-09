<template>
  <div class="modal" @click.self="$emit('close')">
    <div class="modal__content" :style="{ width: width, height: height }">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GenericModal',
  props: {
    width: {
      type: String,
      default: '500px'
    },
    height: {
      type: String,
      default: 'auto'
    }
  },
  emits: ['close']
}
</script>

<style src="./GenericModal.scss" lang="scss" scoped></style>
