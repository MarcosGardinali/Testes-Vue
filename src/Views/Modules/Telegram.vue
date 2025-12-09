<template>
  <div class="telegram">
    <h1>Telegram</h1>
    <p>Módulo de testes do Telegram</p>

    <div class="telegram__form">
      <GenericInput v-model="message" type="text" title="Mensagem" placeholder="Digite sua mensagem" />
      <GenericButton title="Enviar" @submit="sendMessage" />
    </div>
  </div>
</template>

<script>
import GenericInput from '@/Components/Shared/GenericInput/GenericInput.vue'
import GenericButton from '@/Components/Shared/GenericButton/GenericButton.vue'
import { useTelegramStore } from '@/stores/Telegram/Telegram';
import { mapActions } from 'pinia';

export default {
  name: 'Telegram',
  components: { GenericInput, GenericButton },
  data() {
    return {
      message: ''
    }
  },
  methods: {
    ...mapActions(useTelegramStore, ['sendTelegramMessage']),
    sendMessage() {
      this.sendTelegramMessage(this.message)
      console.log('Mensagem enviada:', this.message)
      this.message = ''
    }
  }
}
</script>

<style src="./Telegram.scss" lang="scss" scoped></style>
