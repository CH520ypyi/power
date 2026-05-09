<script setup lang="ts">
import { ChevronLeft, ShieldCheck, FileText } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';

const router = useRouter();
const { t } = useI18n();
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pb-10 font-sans text-gray-900 select-none">
    <div class="bg-gradient-to-br from-[#004A82] to-[#005596] pt-12 pb-8 px-6 text-white overflow-hidden relative shadow-lg">
      <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      <div class="flex items-center gap-4 relative z-10">
        <button @click="router.back()" class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center border border-white/10 active:scale-95 transition-all">
          <ChevronLeft class="w-6 h-6" />
        </button>
        <h2 class="text-lg font-bold tracking-widest uppercase">{{ t('tariff.policyTitle') }}</h2>
      </div>
    </div>

    <div class="px-6 -mt-4 relative z-20">
      <div class="bg-white rounded-[24px] p-8 shadow-xl shadow-blue-900/5 border border-white space-y-6">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
            <ShieldCheck class="w-6 h-6 text-blue-600" />
          </div>
          <h3 class="text-sm font-bold text-gray-800 uppercase tracking-wider">{{ t('tariff.legalTitle') }}</h3>
        </div>

        <p class="text-xs text-gray-500 leading-relaxed indent-4">
          {{ t('tariff.policyContent') }}
        </p>

        <div class="space-y-4 pt-4 border-t border-gray-50">
          <div class="flex gap-4">
            <div class="w-1 h-auto bg-blue-100 rounded-full"></div>
            <div class="space-y-1">
              <h4 class="text-[11px] font-bold text-gray-800 uppercase tracking-widest">{{ t('tariff.section1Title') }}</h4>
              <p class="text-[10px] text-gray-400 leading-tight">{{ t('tariff.section1Desc') }}</p>
            </div>
          </div>
          <div class="flex gap-4">
            <div class="w-1 h-auto bg-blue-100 rounded-full"></div>
            <div class="space-y-1">
              <h4 class="text-[11px] font-bold text-gray-800 uppercase tracking-widest">{{ t('tariff.section2Title') }}</h4>
              <p class="text-[10px] text-gray-400 leading-tight">{{ t('tariff.section2Desc') }}</p>
            </div>
          </div>
          <div class="flex gap-4">
            <div class="w-1 h-auto bg-blue-100 rounded-full"></div>
            <div class="space-y-1">
              <h4 class="text-[11px] font-bold text-gray-800 uppercase tracking-widest">{{ t('tariff.section3Title') }}</h4>
              <p class="text-[10px] text-gray-400 leading-tight">{{ t('tariff.section3Desc') }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
