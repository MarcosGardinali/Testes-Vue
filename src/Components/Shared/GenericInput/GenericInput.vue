<template>
  <div class="input">
    <label v-if="title" class="input__label">{{ title }}</label>
    <input
      :type="type"
      :placeholder="placeholder"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      class="input__field"
    />
  </div>
</template>

<script>
export default {
  name: 'GenericInput',
  props: {
    type: {
      type: String,
      default: 'text'
    },
    title: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: ''
    },
    modelValue: {
      type: [String, Number],
      default: ''
    }
  },
  emits: ['update:modelValue']
}
</script>

<style src="./GenericInput.scss" lang="scss" scoped></style>
