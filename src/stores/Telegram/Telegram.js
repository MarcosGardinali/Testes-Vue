import axios from 'axios';
import { defineStore } from 'pinia';

const defaultState = () => ({

});

export const useTelegramStore = defineStore('telegram', {
    state: () => defaultState(),
    getters: {

    },
    actions: {
        async sendTelegramMessage(message) {
            try {
                const token = "Token do Bot";
                const chatId = "Id do Chat";

                const response = await axios.post(`https://api.telegram.org/bot${token}/sendMessage`, {
                    chat_id: chatId,
                    text: message
                });

                return response;
            } catch (error) {
                console.error('Erro ao enviar mensagem:', error);
                throw error;
            }
        },
    },
    persist: false,
});
