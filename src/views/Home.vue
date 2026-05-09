<script setup lang="ts">
import { Wallet, FileText, Calendar, History, ArrowRight, ChevronRight, Calculator, MapPin, Zap, Home as HomeIcon, Settings, X, CheckCircle2, UserPlus, Plus } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { ref, computed } from 'vue';
import { useAccount } from '../composables/useAccount';

const { t, locale, tm, rt } = useI18n();
const { currentAccount, allAccounts, switchAccount, formattedBalance, selectedAccountId, maskName, maskAddress, addAccount } = useAccount();

const router = useRouter();
const showSettings = ref(false);
const showAccountModal = ref(false);
const showAddAccount = ref(false);

const newAccountNo = ref('');

const languages = [
  { code: 'en', name: 'English' },
  { code: 'zh', name: '中文' },
  { code: 'am', name: 'አማርኛ' }
];

const changeLanguage = (lang: string) => {
  locale.value = lang;
  showSettings.value = false;
};

const isSwitchingAccount = ref(false);
const handleSwitchInitiated = (id: string) => {
  if (id === selectedAccountId.value) return;
  isSwitchingAccount.value = true;
  setTimeout(() => {
    switchAccount(id);
    isSwitchingAccount.value = false;
    showAccountModal.value = false;
  }, 800);
};

const handleAddAccount = () => {
  if (!newAccountNo.value) return;
  addAccount(newAccountNo.value);
  newAccountNo.value = '';
  showAddAccount.value = false;
};

const services = computed(() => [
  { icon: FileText, label: t('home.bill'), route: '/bills', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: Calendar, label: t('home.calendar'), route: '/calendar', color: 'text-cyan-600', bg: 'bg-cyan-50' },
  { icon: History, label: t('home.records'), route: '/payments', color: 'text-indigo-600', bg: 'bg-indigo-50' },
]);
</script>


<template>
  <div class="min-h-screen bg-[#F8FAFC] pb-10 select-none font-sans antialiased text-gray-900">
    <!-- Sophisticated Gradient Header -->
    <div class="bg-gradient-to-br from-[#004A82] via-[#005596] to-[#0066B2] pt-12 pb-24 px-6 relative overflow-hidden shadow-lg">
      <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      
      <div class="flex justify-between items-center mb-8 relative z-10">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/10">
             <Zap class="w-6 h-6 text-white fill-white" />
          </div>
          <h1 class="text-lg font-bold text-white tracking-widest uppercase opacity-90">{{ t('home.title') }}</h1>
        </div>
        <button @click="showSettings = true" class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 transition-all active:scale-95 shadow-sm">
          <Settings class="w-5 h-5 text-white" />
        </button>
      </div>
    </div>

    <!-- Main Dashboard Content -->
    <div class="px-5 -mt-16 relative z-20 space-y-6">
      
      <!-- Identity Card (Screenshot Style) -->
      <div class="bg-gradient-to-r from-[#D6E6F2] to-white rounded-[24px] p-6 shadow-xl shadow-blue-900/5 border border-white relative overflow-hidden">
        <div class="flex justify-between items-start">
          <div class="space-y-3">
            <div class="space-y-1 text-left">
              <h2 class="text-xl font-bold text-gray-900 tracking-tight">{{ maskName(currentAccount.ownerName) }}</h2>
            </div>
            
            <div class="space-y-1.5">
              <div class="flex items-center gap-1.5 text-gray-500">
                <HomeIcon class="w-3.5 h-3.5 opacity-60" />
                <span class="text-[11px] font-bold font-mono tracking-tight leading-none text-gray-600">{{ currentAccount.accountNo }}</span>
              </div>
              <div class="flex items-center gap-1.5 text-gray-400">
                <MapPin class="w-3.5 h-3.5 opacity-60" />
                <span class="text-[10px] font-medium leading-none">{{ maskAddress(currentAccount.address) }}</span>
              </div>
            </div>
          </div>
          
          <div class="flex flex-col items-end h-full justify-between gap-8">
            <span class="bg-[#22C55E]/10 text-[#16A34A] text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">{{ t('common.residentTag') }}</span>
            <button 
              @click="showAccountModal = true"
              class="bg-white px-3 py-1.5 rounded-full text-[10px] font-bold text-[#005596] shadow-sm border border-blue-50 active:scale-95 transition-all flex items-center gap-1.5"
            >
              {{ t('common.switchAccount') }}
            </button>
          </div>
        </div>
      </div>

      <!-- Financial Widget (Screenshot Style) -->
      <div class="bg-gradient-to-r from-[#FEF3C7] to-[#FFFBEB] rounded-[24px] overflow-hidden shadow-lg border border-orange-50">
        <div class="p-6">
          <div class="flex items-center gap-2 mb-5">
             <Wallet class="w-4 h-4 text-orange-600" />
             <h3 class="text-xs font-semibold text-gray-700">{{ t('home.balanceTitle') }}（{{ t('common.amount') }}）</h3>
          </div>

          <div class="flex items-center justify-between">
            <div class="text-3xl font-semibold text-black tracking-tight tabular-nums flex items-baseline gap-1">
              <span class="text-xl font-medium text-gray-400">{{ t('common.currencySymbol') }}</span>
              {{ formattedBalance }}
            </div>
            <button 
              @click="router.push('/pay')"
              class="bg-[#2563EB] hover:bg-blue-700 active:scale-95 transition-all text-white px-8 py-3 rounded-full text-sm font-semibold shadow-lg shadow-blue-500/20"
            >
              {{ t('common.payBill') }}
            </button>
          </div>
        </div>
      </div>

      <section class="space-y-4">
        <h3 class="text-[13px] font-bold text-gray-800 uppercase tracking-[0.2em] pl-2">
          {{ t('home.commonServices') }}
        </h3>
        <div class="grid grid-cols-3 gap-4">
          <button 
             v-for="service in services" :key="service.label"
             @click="router.push(service.route)"
             class="bg-white rounded-[24px] p-4 flex flex-col items-center justify-center gap-3 shadow-md shadow-gray-200/20 border border-transparent hover:border-blue-100 group transition-all"
          >
             <div :class="['w-12 h-12 rounded-xl flex items-center justify-center transition-all group-hover:scale-110 shadow-sm', service.bg]">
                <component :is="service.icon" :class="['w-6 h-6', service.color]" />
             </div>
             <span class="text-[10px] font-medium text-gray-600 uppercase tracking-tight text-center leading-none">{{ service.label }}</span>
          </button>
        </div>
      </section>

      <!-- Recommendation Card -->
      <section class="space-y-4">
        <h3 class="text-[13px] font-bold text-gray-800 uppercase tracking-[0.2em] pl-2">
          {{ t('home.recommend') }}
        </h3>
        <button 
          @click="router.push('/tariff')"
          class="w-full bg-white p-5 rounded-[24px] border border-gray-100 shadow-md shadow-gray-200/10 flex items-center justify-between group active:scale-[0.98] transition-all overflow-hidden relative"
        >
          <div class="flex items-center gap-4 relative z-10">
            <div class="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center border border-amber-100 group-hover:rotate-12 transition-transform">
               <Calculator class="w-6 h-6 text-amber-600" />
            </div>
            <div class="text-left">
               <p class="text-sm font-semibold text-gray-800 tracking-tight">{{ t('home.rateQuery') }}</p>
               <p class="text-[10px] font-medium text-gray-400 mt-0.5 uppercase tracking-wider opacity-80">{{ t('home.rateTip') }}</p>
            </div>
          </div>
          <div class="w-8 h-8 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 group-hover:bg-[#005596] group-hover:text-white transition-all shadow-sm">
            <ChevronRight class="w-4 h-4" />
          </div>
        </button>
      </section>
    </div>

    <!-- Account Selection Modal (Bottom Sheet Style) -->
    <div v-if="showAccountModal" class="fixed inset-0 z-50 flex items-end justify-center bg-[#002B4D]/60 backdrop-blur-sm transition-all duration-300">
      <div class="bg-white w-full max-w-md rounded-t-[40px] p-6 shadow-2xl animate-slide-up relative">
        <div class="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6"></div>
        
        <div class="flex justify-between items-center mb-5">
          <h2 class="text-lg font-bold text-gray-900 tracking-tight">{{ t('common.selectAccount') }}</h2>
          <div class="flex items-center gap-4">
            <button @click="showAccountModal = false" class="text-gray-400 hover:text-gray-900">
              <X class="w-5 h-5" />
            </button>
          </div>
        </div>

        <!-- Add Account View -->
        <div v-if="showAddAccount" class="mb-6 space-y-3 bg-gray-50 p-4 rounded-3xl border border-gray-100 animate-fade-in">
           <p class="text-[11px] font-bold text-[#005596] uppercase tracking-wider px-1">{{ t('common.addAccount') }}</p>
           <input 
             v-model="newAccountNo"
             :placeholder="t('common.inputAccount')"
             class="w-full bg-white border border-gray-100 rounded-2xl px-4 py-3 text-sm outline-none focus:border-[#005596] transition-all"
           >
           <button 
             @click="handleAddAccount"
             class="w-full bg-[#005596] text-white py-3 rounded-2xl text-sm font-bold active:scale-95 transition-all shadow-lg shadow-blue-900/20"
           >
             {{ t('common.bindAccount') }}
           </button>
        </div>
        
        <div class="space-y-2.5 max-h-[50vh] overflow-y-auto pb-4 pr-1 custom-scrollbar">
          <div 
            v-for="acc in allAccounts" :key="acc.id"
            @click="handleSwitchInitiated(acc.id)"
            :class="['p-4 rounded-[22px] border-2 transition-all cursor-pointer relative overflow-hidden group', selectedAccountId === acc.id ? 'border-[#005596] bg-blue-50/20' : 'border-gray-50 bg-white hover:border-blue-100']"
          >
            <!-- Loading overlay for switching -->
            <div v-if="isSwitchingAccount && selectedAccountId === acc.id" class="absolute inset-0 bg-white/60 backdrop-blur-[1px] flex items-center justify-center z-10 transition-opacity">
              <div class="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>

            <div class="flex justify-between items-center relative z-0">
               <div class="space-y-0.5 text-left">
                  <div class="flex items-center gap-2">
                    <p class="text-[13px] font-bold text-gray-900">{{ maskName(acc.ownerName) }}</p>
                    <span v-if="selectedAccountId === acc.id" class="px-1.5 py-0.5 bg-blue-100/50 text-[#005596] text-[8px] font-bold rounded-full uppercase tracking-wider">{{ t('common.activeAccount') }}</span>
                  </div>
                  <p class="text-[10px] font-mono text-gray-400 tracking-tight">{{ acc.accountNo }}</p>
                  <p class="text-[9px] text-gray-400 mt-1 line-clamp-1 truncate max-w-[200px]">{{ maskAddress(acc.address) }}</p>
               </div>
               
               <div class="text-right">
                  <div v-if="selectedAccountId === acc.id" class="w-5 h-5 bg-[#005596] rounded-full flex items-center justify-center">
                    <CheckCircle2 class="w-3.5 h-3.5 text-white" />
                  </div>
               </div>
            </div>
          </div>

          <!-- Add Account Button in List -->
          <button 
            v-if="!showAddAccount"
            @click="showAddAccount = true"
            class="w-full p-4 rounded-[22px] border-2 border-dashed border-gray-200 hover:border-blue-300 hover:bg-blue-50/10 flex items-center justify-center gap-2 transition-all group"
          >
            <div class="w-8 h-8 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-blue-100 transition-colors">
              <Plus class="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
            </div>
            <span class="text-xs font-bold text-gray-400 group-hover:text-blue-600 uppercase tracking-widest">{{ t('common.addAccountBtn') }}</span>
          </button>
        </div>
        
        <button 
          @click="showAccountModal = false" 
          class="w-full bg-[#F1F5F9] py-3.5 rounded-2xl text-xs font-bold text-gray-500 hover:bg-gray-200 transition-all mt-1"
        >
          {{ t('common.cancel') }}
        </button>
      </div>
    </div>

    <!-- Language Selector Modal -->
    <div v-if="showSettings" class="fixed inset-0 z-50 flex items-center justify-center p-8 bg-[#002B4D]/70 backdrop-blur-md">
      <div class="bg-white w-full max-w-sm rounded-[40px] p-8 shadow-2xl scale-in-center relative overflow-hidden">
        <button @click="showSettings = false" class="absolute top-6 right-6 text-gray-300 hover:text-gray-900 transition-colors">
          <X class="w-6 h-6" />
        </button>
        
        <h2 class="text-xl font-black text-gray-900 mb-8 uppercase tracking-widest text-center">{{ t('home.language') }}</h2>
        
        <div class="space-y-4">
          <button 
            v-for="lang in languages" :key="lang.code"
            @click="changeLanguage(lang.code)"
            :class="['w-full py-5 rounded-2xl text-base font-black transition-all border-2 text-center uppercase tracking-widest', locale === lang.code ? 'bg-[#005596] border-[#005596] text-white shadow-xl shadow-blue-900/20' : 'bg-gray-50 border-gray-100 text-gray-400 hover:bg-gray-100']"
          >
            {{ lang.name }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scale-in-center {
  animation: scale-in-center 0.4s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
}
.animate-slide-up {
  animation: slide-up 0.4s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #E2E8F0;
  border-radius: 10px;
}

@keyframes scale-in-center {
  0% { transform: scale(0); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

@keyframes slide-up {
  0% { transform: translateY(100%); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}
</style>
