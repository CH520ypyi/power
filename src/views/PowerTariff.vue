<script setup lang="ts">
import { ChevronLeft, Zap, ShieldCheck, HelpCircle, FileText, Globe } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { computed } from 'vue';

const router = useRouter();
const { t, locale, tm, rt } = useI18n();

const baseTariffs = [
  { type: 'Residential Tier 1', usage: '0-240 kWh/mo', price: 0.0678, desc: 'Standard lighting and power usage' },
  { type: 'Residential Tier 2', usage: '241-400 kWh/mo', price: 0.0747, desc: 'Extended comfort increment' },
  { type: 'Residential Tier 3', usage: '401+ kWh/mo', price: 0.1095, desc: 'High demand surcharge' },
  { type: 'Off-Peak (Night)', usage: '22:00 - 06:00', price: 0.0400, desc: 'Encouraged efficiency period' },
];

const tariffsData = computed(() => {
  const currentLocale = locale.value;
  const rate = Number(rt(tm('common.exchangeRate'))) || 1;
  return baseTariffs.map(t => ({
    ...t,
    displayPrice: (t.price * rate).toFixed(4)
  }));
});

const handleComingSoon = () => {
  // Simple visual feedback
  const btn = document.activeElement as HTMLElement;
  if (btn) {
    btn.classList.add('scale-95');
    setTimeout(() => btn.classList.remove('scale-95'), 100);
  }
};
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pb-24 font-sans text-gray-900 overflow-x-hidden select-none">
    <!-- Corporate Gradient Header -->
    <div class="bg-gradient-to-br from-[#004A82] via-[#005596] to-[#0066B2] pt-12 pb-16 px-6 relative overflow-hidden shadow-lg">
      <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      
      <div class="flex items-center gap-4 relative z-10">
        <button @click="router.back()" class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md active:scale-95 transition-all border border-white/10">
          <ChevronLeft class="w-6 h-6 text-white" />
        </button>
        <h2 class="text-lg font-bold text-white tracking-widest uppercase opacity-90">{{ t('home.rateQuery') }}</h2>
      </div>
    </div>

    <!-- Catalog Container -->
    <div class="px-5 -mt-8 relative z-20 space-y-5">
      
      <!-- Official Notice Card -->
      <div class="bg-white rounded-[24px] p-6 shadow-lg shadow-[#005596]/5 border border-white relative overflow-hidden group">
        <div class="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full -mr-16 -mt-16 transition-all duration-700"></div>
        <div class="relative z-10">
          <div class="inline-flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-full mb-4 border border-blue-100">
             <div class="w-1.5 h-1.5 bg-[#005596] rounded-full animate-pulse shadow-sm shadow-blue-500/50"></div>
             <span class="text-[9px] font-medium text-[#005596] uppercase tracking-[0.1em]">{{ t('tariff.catalog') }} FY2026</span>
          </div>
          <h1 class="text-xl font-semibold text-gray-900 tracking-tight leading-tight mb-2">{{ t('tariff.subtitle') }}</h1>
          <p class="text-[10px] font-medium text-gray-400 uppercase tracking-widest leading-relaxed opacity-70">{{ t('tariff.governed') }}</p>
        </div>
      </div>

    <div class="space-y-3">
      <div v-for="(tariff, i) in tariffsData" :key="i" class="bg-white rounded-[18px] overflow-hidden border border-gray-50 shadow-md shadow-gray-200/10 group hover:border-blue-100/50 transition-all active:bg-gray-50/20">
        <div class="p-4">
           <div class="flex justify-between items-start mb-3">
              <div>
                <h4 class="text-xs font-bold text-gray-900 tracking-tight mb-0.5 group-hover:text-[#005596] transition-colors">
                  {{ t(`tariff.${['tier1', 'tier2', 'tier3', 'offPeak'][i]}`) }}
                </h4>
                <p class="text-[8px] font-bold text-[#005596] uppercase tracking-[0.1em] opacity-80 font-mono">{{ tariff.usage }}</p>
              </div>
              <div class="text-right">
                 <div class="flex items-baseline justify-end gap-0.5">
                    <span class="text-lg font-bold text-gray-900 tabular-nums tracking-tighter">{{ tariff.displayPrice }}</span>
                    <span class="text-[7px] font-bold text-gray-400 uppercase tracking-widest">{{ t('common.currencySymbol') }}/{{ t('common.unit') }}</span>
                 </div>
              </div>
           </div>
           
           <p class="text-[9px] font-medium text-gray-400 leading-relaxed border-t border-gray-50 pt-2.5 opacity-50">
              {{ t(`tariff.${['tier1Desc', 'tier2Desc', 'tier3Desc', 'tier3Desc'][i]}`) }}
           </p>
        </div>
      </div>
    </div>

      <!-- Regulatory Information -->
      <div class="bg-gray-900 rounded-[28px] p-6 text-white shadow-lg relative overflow-hidden">
        <Globe class="absolute -right-8 -bottom-8 w-32 h-32 opacity-5" />
        
        <div class="relative z-10">
           <div class="flex items-center gap-3 mb-6">
              <div class="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-sm border border-white/5">
                 <ShieldCheck class="w-4 h-4 text-blue-300" />
              </div>
              <h3 class="text-[10px] font-medium uppercase tracking-[0.3em] text-blue-200">{{ t('tariff.legalTitle') }}</h3>
           </div>
           <p class="text-[10px] font-medium text-gray-400 leading-relaxed mb-6 uppercase tracking-widest opacity-80">{{ t('tariff.legalDesc') }}</p>
           
           <div class="grid grid-cols-2 gap-3">
              <button @click="router.push('/policy')" class="bg-white/5 p-4 rounded-xl flex items-center gap-2 border border-white/5 active:scale-95 transition-all text-left hover:bg-white/10">
                 <FileText class="w-3.5 h-3.5 text-blue-400 opacity-60" />
                 <span class="text-[8px] font-medium uppercase tracking-widest leading-tight">{{ t('tariff.policy') }}</span>
              </button>
              <button @click="router.push('/feedback')" class="bg-white/5 p-4 rounded-xl flex items-center gap-2 border border-white/5 active:scale-95 transition-all text-left hover:bg-white/10">
                 <HelpCircle class="w-3.5 h-3.5 text-blue-400 opacity-60" />
                 <span class="text-[8px] font-medium uppercase tracking-widest leading-tight">{{ t('tariff.box') }}</span>
              </button>
           </div>
        </div>
      </div>

      <!-- Footer Policy -->
      <div class="text-center pt-8 pb-10 opacity-20">
        <div class="inline-flex items-center gap-4 bg-gray-100/50 px-6 py-3 rounded-full">
           <Zap class="w-3 h-3 text-gray-400" />
           <p class="text-[8px] font-medium text-gray-400 uppercase tracking-[0.5em]">{{ t('tariff.rateIndex') }} v1.2</p>
        </div>
      </div>
    </div>
  </div>
</template>
