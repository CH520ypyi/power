<script setup lang="ts">
import { ChevronLeft, Send, CheckCircle2 } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { ref } from 'vue';

const router = useRouter();
const { t } = useI18n();
const feedbackText = ref('');
const isSubmitted = ref(false);

const handleSubmit = () => {
  if (!feedbackText.value.trim()) return;
  isSubmitted.value = true;
  setTimeout(() => {
    router.back();
  }, 2000);
};
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pb-10 font-sans text-gray-900 select-none">
    <div class="bg-gradient-to-br from-[#004A82] to-[#005596] pt-12 pb-8 px-6 text-white overflow-hidden relative shadow-lg">
      <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      <div class="flex items-center gap-4 relative z-10">
        <button @click="router.back()" class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center border border-white/10 active:scale-95 transition-all">
          <ChevronLeft class="w-6 h-6" />
        </button>
        <h2 class="text-lg font-bold tracking-widest uppercase">{{ t('tariff.feedbackTitle') }}</h2>
      </div>
    </div>

    <div class="px-6 -mt-4 relative z-20">
      <div v-if="!isSubmitted" class="bg-white rounded-[24px] p-8 shadow-xl shadow-blue-900/5 border border-white space-y-6">
        <div class="space-y-4">
          <label class="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] px-2">{{ t('tariff.feedbackLabel') }}</label>
          <textarea 
            v-model="feedbackText"
            :placeholder="t('tariff.feedbackPlaceholder')"
            class="w-full h-48 bg-gray-50 border border-gray-100 rounded-3xl p-6 text-sm outline-none focus:border-blue-200 focus:bg-white transition-all resize-none"
          ></textarea>
        </div>

        <button 
          @click="handleSubmit"
          :disabled="!feedbackText.trim()"
          class="w-full bg-[#005596] text-white py-4 rounded-full font-bold shadow-lg shadow-blue-900/10 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
        >
          <div class="flex items-center justify-center gap-2">
            <Send class="w-4 h-4" />
            <span>{{ t('tariff.submit') }}</span>
          </div>
        </button>
      </div>

      <div v-else class="bg-white rounded-[24px] p-12 shadow-xl shadow-blue-900/5 border border-white flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in zoom-in duration-300">
        <div class="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
          <CheckCircle2 class="w-10 h-10 text-green-500" />
        </div>
        <h3 class="text-lg font-bold text-gray-900">{{ t('tariff.feedbackSuccess') }}</h3>
        <p class="text-xs text-gray-400">{{ t('tariff.feedbackSuccessDesc') }}</p>
      </div>
    </div>
  </div>
</template>
