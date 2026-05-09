<script setup lang="ts">
import { ChevronLeft, Wallet, ShieldCheck, CheckCircle2, User, Home as HomeIcon, MapPin, X, Smartphone, CreditCard, Plus } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { ref, computed } from 'vue';
import { useAccount } from '../composables/useAccount';

const router = useRouter();
const { t, locale, tm, rt } = useI18n();
const { currentAccount, allAccounts, switchAccount, formattedBalance, selectedAccountId, maskName, maskAddress, addAccount } = useAccount();

const balance = computed(() => formattedBalance.value);

const amounts = computed(() => {
  const raw = tm('common.quickAmounts');
  return Array.isArray(raw) ? raw : [50, 100, 200, 500, 1000, 2000];
});

const selectedAmount = ref(100);

const convertedAmounts = computed(() => {
  const currentLocale = locale.value;
  const rate = Number(rt(tm('common.exchangeRate'))) || 1;
  return amounts.value.map(amt => {
    const val = Number(rt(amt));
    return {
      original: val,
      converted: Math.ceil(val * rate)
    };
  });
});

const getDisplayAmount = (amt: number) => {
  const currentLocale = locale.value;
  const rate = Number(rt(tm('common.exchangeRate'))) || 1;
  return (amt * rate).toLocaleString(currentLocale, { minimumFractionDigits: 0, maximumFractionDigits: 2 });
};

const customAmount = ref('');
const isSuccess = ref(false);
const isLoading = ref(false);

const isSwitchingAccount = ref(false);
const showAccountModal = ref(false);
const showAddAccount = ref(false);

const newAccountNo = ref('');

const handleSwitchInitiated = (id: string) => {
  if (id === selectedAccountId.value) return;
  isSwitchingAccount.value = true;
  setTimeout(() => {
    switchAccount(id);
    isSwitchingAccount.value = false;
    showAccountModal.value = false;
  }, 600);
};

const handleAddAccount = () => {
  if (!newAccountNo.value) return;
  addAccount(newAccountNo.value);
  newAccountNo.value = '';
  showAddAccount.value = false;
};

const paymentMethods = [
  { id: 'wallet', name: 'common.wallet', icon: Wallet, color: 'text-blue-500' },
  { id: 'telebirr', name: 'common.telebirr', icon: Smartphone, color: 'text-[#005596]' },
  { id: 'card', name: 'common.card', icon: CreditCard, color: 'text-gray-500' }
];

const selectedMethod = ref('wallet');

const handlePay = () => {
  const rate = Number(rt(tm('common.exchangeRate'))) || 1;
  const payValue = customAmount.value ? parseFloat(customAmount.value) : Math.ceil(selectedAmount.value * rate);
  if (!payValue || payValue <= 0) return;
  
  isLoading.value = true;
  setTimeout(() => {
    isLoading.value = false;
    isSuccess.value = true;
  }, 1200);
};

const validateInput = (e: any) => {
  customAmount.value = e.target.value.replace(/[^\d]/g, '').replace(/^0+/, '');
};
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pb-24 font-sans text-gray-900 overflow-x-hidden select-none">
    <!-- Compact Minimalist Header -->
    <div class="bg-[#005596] pt-12 pb-12 px-6 relative overflow-hidden shadow-md">
      <div class="flex items-center gap-4 relative z-10">
        <button @click="router.back()" class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md active:scale-90 transition-all">
          <ChevronLeft class="w-6 h-6 text-white" />
        </button>
        <h2 class="text-lg font-bold text-white tracking-widest uppercase opacity-90">{{ t('checkout.title') }}</h2>
      </div>
      <div class="absolute right-0 bottom-0 w-32 h-32 bg-white/5 rounded-full blur-2xl translate-x-10 translate-y-10"></div>
    </div>

    <!-- Settlement Section -->
    <div class="px-5 -mt-6 relative z-20 space-y-4 mb-10">
      
        <div class="bg-white rounded-[24px] p-5 shadow-xl shadow-blue-900/5 border border-white relative overflow-hidden">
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
                class="bg-[#EFF6FF] px-3 py-1.5 rounded-full text-[10px] font-bold text-blue-600 border border-blue-100 shadow-sm active:scale-95 transition-all flex items-center gap-1.5"
              >
                {{ t('common.switchAccount') }}
              </button>
            </div>
          </div>
        </div>

      <!-- Financial Recap -->
      <div class="bg-white rounded-[24px] p-5 shadow shadow-gray-200/20 border border-gray-50">
         <div class="flex items-center gap-2 mb-5 px-1">
            <div class="w-0.5 h-3 bg-[#005596] rounded-full"></div>
            <h3 class="text-[9px] font-medium text-gray-400 uppercase tracking-widest">{{ t('checkout.settleInfo') }}</h3>
         </div>
         
         <div class="space-y-3 px-1">
            <div class="flex justify-between items-center py-2.5 border-b border-gray-50">
               <span class="text-[9px] font-medium text-gray-400 uppercase tracking-widest">{{ t('checkout.settleAccount') }}</span>
               <span class="text-[11px] font-medium text-gray-700 font-mono">{{ currentAccount.accountNo }}</span>
            </div>
            <div class="flex justify-between items-center py-2.5 border-b border-gray-50">
               <span class="text-[9px] font-medium text-gray-400 uppercase tracking-widest">{{ t('checkout.settleName') }}</span>
               <span class="text-[11px] font-medium text-gray-700">{{ maskName(currentAccount.ownerName) }}</span>
            </div>
            <div class="flex justify-between items-center pt-4">
               <span class="text-[10px] font-medium text-[#005596] uppercase tracking-[0.1em]">{{ t('checkout.balance') }}</span>
               <div class="flex items-baseline gap-1">
                  <span class="text-[10px] font-medium text-gray-300">{{ t('common.currencySymbol') }}</span>
                  <span class="text-2xl font-semibold text-[#005596] tabular-nums">{{ balance }}</span>
               </div>
            </div>
         </div>
      </div>

      <!-- Amount Grid Selection -->
      <section class="space-y-3">
         <div class="flex items-center justify-between pl-1">
            <h3 class="text-[9px] font-medium text-gray-400 uppercase tracking-widest">{{ t('checkout.selectAmount') }}</h3>
            <span class="text-[8px] font-medium text-gray-300 uppercase tracking-widest opacity-60">{{ t('checkout.quickSelect') }}</span>
         </div>
         <div class="grid grid-cols-3 gap-3">
            <button 
              v-for="amtObj in convertedAmounts" :key="amtObj.original"
              @click="selectedAmount = amtObj.original; customAmount = ''"
              :class="['h-16 rounded-[20px] text-base font-semibold transition-all border flex flex-col items-center justify-center relative overflow-hidden', selectedAmount === amtObj.original && !customAmount ? 'bg-[#005596] border-[#005596] text-white shadow-lg shadow-blue-900/10' : 'bg-white border-gray-50 text-gray-400 hover:bg-blue-50/50']"
            >
              {{ amtObj.converted }}
              <span class="text-[7px] uppercase tracking-widest opacity-60 mt-0.5">{{ t('common.amount') }}</span>
            </button>
         </div>
      </section>

      <!-- Custom Input Area -->
      <section class="space-y-3">
         <h3 class="text-[9px] font-medium text-gray-400 uppercase tracking-widest pl-1">{{ t('checkout.selectAmount') }}</h3>
         <div class="relative group">
            <div class="absolute left-5 top-1/2 -translate-y-1/2 text-xl font-semibold text-gray-300 group-focus-within:text-[#005596] transition-colors">{{ t('common.currencySymbol') }}</div>
            <input 
              type="text" 
              inputmode="numeric"
              :value="customAmount"
              @input="validateInput"
              @focus="selectedAmount = 0"
              :placeholder="t('checkout.amountPlaceholder')"
              class="w-full bg-white border border-gray-50 rounded-[20px] py-5 pl-12 pr-5 text-lg font-semibold focus:border-blue-200 outline-none transition-all shadow-sm h-16 placeholder:text-gray-200"
            />
         </div>
      </section>

      <!-- Payment Method Selection -->
      <section class="space-y-3">
         <h3 class="text-[9px] font-medium text-gray-400 uppercase tracking-widest pl-1">{{ t('records.via') }}</h3>
         <div class="space-y-2">
            <div 
              v-for="method in paymentMethods" :key="method.id"
              @click="selectedMethod = method.id"
              :class="['flex items-center justify-between p-4 rounded-[20px] border transition-all cursor-pointer bg-white', selectedMethod === method.id ? 'border-[#005596] shadow-md shadow-blue-900/5' : 'border-gray-50 hover:border-blue-100']"
            >
               <div class="flex items-center gap-3">
                  <div :class="['w-10 h-10 rounded-full flex items-center justify-center bg-gray-50', selectedMethod === method.id ? 'text-[#005596]' : 'text-gray-400']">
                     <component :is="method.icon" class="w-5 h-5" />
                  </div>
                  <div>
                    <span :class="['text-sm font-bold', selectedMethod === method.id ? 'text-gray-900' : 'text-gray-400']">
                      {{ t(method.name) }}
                    </span>
                    <p v-if="method.id === 'wallet'" class="text-[10px] text-gray-400 font-medium">{{ t('checkout.balance') }}: {{ t('common.currencySymbol') }}{{ balance }}</p>
                  </div>
               </div>
               <div :class="['w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all', selectedMethod === method.id ? 'border-[#005596] bg-[#005596]' : 'border-gray-100']">
                  <div v-if="selectedMethod === method.id" class="w-2 h-2 bg-white rounded-full"></div>
               </div>
            </div>
         </div>
      </section>
    </div>

    <div class="fixed bottom-0 left-0 w-full bg-white border-t border-gray-50 p-5 flex items-center justify-between z-40 shadow-2xl">
      <div class="space-y-0.5 ml-2">
        <div class="text-[9px] font-medium text-gray-400 uppercase tracking-widest">{{ t('checkout.totalPayable') }}</div>
        <div class="flex items-baseline gap-1">
           <span class="text-[10px] font-medium text-gray-300">{{ t('common.currencySymbol') }}</span>
           <div class="text-2xl font-semibold text-[#2563EB] tracking-tighter tabular-nums">{{ customAmount || getDisplayAmount(selectedAmount) }}</div>
        </div>
      </div>
      <button 
        @click="handlePay"
        :disabled="isLoading"
        class="bg-[#2563EB] hover:bg-blue-700 active:scale-95 transition-all text-white px-8 py-3.5 rounded-full text-sm font-semibold shadow-lg shadow-blue-500/20 flex items-center gap-2 disabled:opacity-50"
      >
        <span v-if="!isLoading" class="tracking-widest uppercase">{{ t('checkout.payBtn') }}</span>
        <div v-else class="flex gap-1.5 px-6 py-1">
            <div class="w-1.5 h-1.5 bg-white rounded-full animate-bounce"></div>
            <div class="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.1s]"></div>
            <div class="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.2s]"></div>
        </div>
      </button>
    </div>

    <!-- Success Feedback Overlay -->
    <div v-if="isSuccess" class="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-[#002B4D]/90 backdrop-blur-md">
      <div class="bg-white w-full max-w-sm rounded-[32px] p-10 flex flex-col items-center text-center shadow-2xl scale-in-center">
        <div class="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-8">
           <CheckCircle2 class="w-10 h-10 text-green-600" />
        </div>
        <h2 class="text-xl font-semibold text-gray-900 mb-2 uppercase tracking-tight">{{ t('checkout.success') }}</h2>
        <p class="text-[10px] text-gray-400 font-medium mb-10 leading-relaxed uppercase tracking-widest opacity-80 font-mono">
          REF: #G-{{ Date.now().toString().slice(-8) }}<br/>
          AMT: {{ t('common.currencySymbol') }}{{ customAmount || getDisplayAmount(selectedAmount) }}
        </p>
        <button @click="router.push('/')" class="w-full bg-[#005596] py-4 rounded-2xl text-[10px] font-semibold text-white uppercase tracking-[0.2em] shadow-lg transition-all">
          {{ t('common.back') }}
        </button>
      </div>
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
        <div v-if="showAddAccount" class="mb-6 space-y-3 bg-gray-50 p-4 rounded-3xl border border-gray-100 animate-fade-in text-left">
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
  </div>
</template>

<style scoped>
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

@keyframes slide-up {
  0% { transform: translateY(100%); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}

.scale-in-center {
  animation: scale-in-center 0.4s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
}
@keyframes scale-in-center {
  0% { transform: scale(0); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}
</style>
