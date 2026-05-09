<script setup lang="ts">
import { ChevronLeft, ChevronDown, Clock, Search, XCircle, ArrowRight, Wallet, User, Home as HomeIcon, MapPin, Info, X, ChevronRight, CheckCircle2, Plus } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { ref, computed } from 'vue';
import { useAccount } from '../composables/useAccount';

const router = useRouter();
const { t, locale, tm, rt } = useI18n();
const { currentAccount, allAccounts, switchAccount, selectedAccountId, maskName, maskAddress, addAccount } = useAccount();

const baseBills = [
  { id: 4, date: '2026-04', amount: 210.15, usage: '456', status: 'unpaid', tierValue: '0.48(三)' },
  { id: 5, date: '2026-03', amount: 195.40, usage: '410', status: 'paid', tierValue: '0.45(一) | 0.52(二)' },
  { id: 6, date: '2026-02', amount: 172.20, usage: '350', status: 'paid', tierValue: '0.45(一) | 0.52(二)' },
  { id: 7, date: '2026-01', amount: 148.60, usage: '320', status: 'paid', tierValue: '0.45(一)' },
  { id: 8, date: '2025-12', amount: 220.15, usage: '480', status: 'paid', tierValue: '0.48(三)' },
  { id: 9, date: '2025-11', amount: 185.40, usage: '380', status: 'paid', tierValue: '0.45(一) | 0.52(二)' },
];

const searchText = ref('');
const selectedYear = ref('2026');

const billsData = computed(() => {
  const currentLocale = locale.value;
  const rate = Number(rt(tm('common.exchangeRate'))) || 1;
  return baseBills
    .filter(bill => bill.date.startsWith(selectedYear.value))
    .map(bill => ({
      ...bill,
      amount: (bill.amount * rate).toLocaleString(currentLocale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    }));
});
const showDetailsModal = ref(false);
const selectedBill = ref<any>(null);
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

const navigateToUsage = (date: string) => {
    router.push({ path: '/calendar', query: { month: date } });
};

const openDetails = (bill: any) => {
  selectedBill.value = bill;
  showDetailsModal.value = true;
};

const sortedBills = computed(() => {
  return [...billsData.value].sort((a, b) => {
    return b.date.localeCompare(a.date);
  });
});

const filteredBills = computed(() => {
  return sortedBills.value.filter(bill => {
    return selectedAccountId.value.includes(searchText.value) || bill.date.includes(searchText.value);
  });
});

const clearSearch = () => {
    searchText.value = '';
};
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pb-24 font-sans text-gray-900 overflow-x-hidden select-none">
    <!-- Corporate Gradient Header -->
    <div class="bg-gradient-to-br from-[#004A82] via-[#005596] to-[#0066B2] pt-12 pb-16 px-6 relative overflow-hidden shadow-lg">
      <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      
      <div class="flex items-center justify-between relative z-10 mb-5">
        <div class="flex items-center gap-4">
          <button @click="router.back()" class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md active:scale-95 transition-all border border-white/10">
            <ChevronLeft class="w-6 h-6 text-white" />
          </button>
          <h2 class="text-lg font-bold text-white tracking-widest uppercase opacity-90">{{ t('bill.title') }}</h2>
        </div>
      </div>

      <div class="bg-white rounded-[24px] p-5 shadow-xl shadow-blue-900/5 border border-white relative z-10 overflow-hidden">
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
            <div class="flex flex-col gap-2">
              <button 
                @click="showAccountModal = true"
                class="bg-[#EFF6FF] px-3 py-1.5 rounded-full text-[10px] font-bold text-blue-600 shadow-sm border border-blue-100 active:scale-95 transition-all flex items-center gap-1.5"
              >
                {{ t('common.switchAccount') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Account Selection Modal (Bottom Sheet Style) -->
    <div v-if="showAccountModal" class="fixed inset-0 z-[100] flex items-end justify-center bg-[#002B4D]/60 backdrop-blur-sm transition-all duration-300">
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

    <!-- Professional Filters Dock -->
    <div class="px-6 -mt-8 relative z-30">
      <div class="bg-white/90 backdrop-blur-xl p-2.5 rounded-[20px] shadow-lg shadow-[#005596]/5 flex items-center gap-2 border border-white/50">
        <div class="relative flex-1">
          <select v-model="selectedYear" class="w-full h-10 pl-3 pr-8 bg-gray-50/50 rounded-xl text-[10px] font-bold text-gray-700 uppercase tracking-widest appearance-none outline-none border border-transparent focus:border-blue-100">
            <option value="2026">{{ t('common.year2026') }}</option>
            <option value="2025">{{ t('common.year2025') }}</option>
          </select>
          <ChevronDown class="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
        </div>
        
        <div class="w-[1px] h-5 bg-gray-100 mx-0.5"></div>

        <div class="flex-[2] relative">
          <input 
            type="text" 
            v-model="searchText"
            :placeholder="t('common.searchAccount')" 
            class="w-full h-10 pl-10 pr-8 bg-gray-50/50 rounded-xl text-[10px] font-bold text-gray-800 outline-none focus:bg-white transition-all border border-transparent focus:border-gray-100 p-0"
          />
          <Search class="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
        </div>
      </div>
    </div>

    <!-- Dense Data Grouping -->
    <div class="px-6 mt-3 space-y-4">
      <div v-for="bill in filteredBills" :key="bill.id" class="bg-white rounded-[20px] p-5 shadow-sm border border-gray-50 flex flex-col gap-5 transition-all">
        <div class="flex items-start justify-between">
           <div class="flex items-center gap-4">
              <div :class="['w-12 h-12 rounded-xl flex flex-col items-center justify-center font-medium transition-colors border', bill.status === 'paid' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100']">
                <span class="text-[7px] uppercase tracking-tighter opacity-70 font-mono">MO</span>
                <span class="text-xl tracking-tighter leading-none">{{ bill.date.split('-')[1] }}</span>
              </div>
              <div>
                <h4 class="text-sm font-semibold text-gray-900 tracking-tight">{{ bill.date }}</h4>
                <p class="text-[9px] font-medium text-gray-400 uppercase tracking-widest mt-0.5">{{ t('bill.billDate') }}: {{ bill.date }}-01</p>
              </div>
           </div>
           <div class="text-right">
              <div class="flex items-baseline gap-0.5 justify-end mb-1">
                 <span class="text-[10px] font-medium text-gray-300">{{ t('common.currencySymbol') }}</span>
                 <p class="text-xl font-semibold text-gray-900 tracking-tighter tabular-nums leading-none">{{ bill.amount }}</p>
              </div>
              <span :class="['px-2 py-0.5 rounded text-[8px] font-medium uppercase tracking-widest inline-block', bill.status === 'paid' ? 'bg-[#22C55E] text-white' : 'bg-[#EF4444] text-white']">
                {{ bill.status === 'paid' ? t('bill.paid') : t('bill.unpaid') }}
              </span>
           </div>
        </div>
        
        <div class="pt-4 border-t border-gray-50 flex flex-col gap-4">
           <div class="grid grid-cols-2 gap-3 h-10">
             <div class="bg-gray-50/50 rounded-lg px-2.5 flex items-center justify-between">
                <p class="text-[7px] font-medium text-gray-400 uppercase tracking-widest leading-none">{{ t('bill.usage') }}</p>
                <p class="text-xs font-semibold text-gray-700">{{ bill.usage }} <span class="text-[8px] opacity-40 uppercase">{{ t('common.unit') }}</span></p>
             </div>
             <div 
               @click="openDetails(bill)"
               class="bg-gray-50/50 rounded-lg px-2.5 flex items-center justify-between active:bg-blue-50 transition-colors cursor-pointer group"
             >
                <p class="text-[7px] font-medium text-gray-400 uppercase tracking-widest leading-none">{{ t('bill.tier') }}</p>
                <div class="flex items-center gap-1 overflow-hidden ml-2">
                  <p class="text-[10px] font-semibold text-[#005596] leading-none truncate max-w-[60px]">{{ bill.tierValue }}</p>
                  <ChevronRight class="w-2.5 h-2.5 text-blue-400 opacity-40 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </div>
             </div>
           </div>
           
           <div v-if="bill.status === 'unpaid'" class="flex justify-center -mt-1">
              <button @click="router.push('/pay')" class="w-full bg-[#005596] text-white py-3 rounded-xl text-xs font-semibold uppercase tracking-widest shadow-lg shadow-blue-900/10 active:scale-95 transition-all">
                {{ t('bill.payNow') }}
              </button>
           </div>

           <div class="flex items-center justify-between py-1 text-gray-400">
              <span class="text-[8px] font-medium uppercase tracking-widest flex items-center gap-1.5 opacity-40">
                 <Clock class="w-2.5 h-2.5" /> {{ bill.date }}-15
              </span>
              <button 
                @click="navigateToUsage(bill.date)"
                class="w-8 h-8 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center active:bg-blue-50 transition-all hover:border-blue-200"
              >
                <ArrowRight class="w-3.5 h-3.5 text-gray-300" />
              </button>
           </div>
        </div>
      </div>
    </div>

    <!-- Bottom System Seal -->
    <div class="px-6 mt-16 mb-12 text-center opacity-20">
       <div class="inline-flex items-center gap-4 bg-gray-100/50 px-6 py-3 rounded-full">
         <Wallet class="w-3 h-3 text-gray-400" />
         <p class="text-[8px] font-medium text-gray-400 uppercase tracking-[0.5em]">{{ t('bill.ledger') }} v1.2</p>
       </div>
    </div>

    <!-- Tier Details Modal -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="showDetailsModal && selectedBill" class="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#001529]/60 backdrop-blur-sm">
          <div @click="showDetailsModal = false" class="absolute inset-0"></div>
          
          <div class="relative w-full max-w-[280px] bg-white rounded-[24px] overflow-hidden shadow-2xl">
            <div class="bg-gradient-to-br from-[#004A82] to-[#005596] p-5 pb-8 flex flex-col items-center text-center">
              <div class="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md mb-4 border border-white/10">
                <Info class="w-6 h-6 text-white" />
              </div>
              <h3 class="text-base font-bold text-white tracking-tight leading-tight uppercase">{{ t('bill.tierDetails') }}</h3>
              <p class="text-[9px] font-medium text-white/60 tracking-[0.2em] uppercase mt-1">{{ selectedBill.date }}</p>
            </div>

            <div class="bg-white px-6 py-8 -mt-6 rounded-t-[24px] relative z-10">
              <div class="space-y-4">
                <div class="bg-gray-50/50 rounded-xl p-4 border border-gray-100/50">
                  <span class="text-[8px] font-bold text-gray-400 uppercase tracking-widest block mb-2">{{ t('bill.usage') }}</span>
                  <p class="text-2xl font-black text-gray-900 tracking-tighter tabular-nums leading-none">
                    {{ selectedBill.usage }}
                    <span class="text-[10px] font-bold text-gray-300 uppercase ml-0.5">{{ t('common.unit') }}</span>
                  </p>
                </div>

                <div class="bg-blue-50/20 rounded-xl p-4 border border-blue-100/30">
                  <span class="text-[8px] font-bold text-blue-400 uppercase tracking-widest block mb-2">{{ t('bill.tier') }}</span>
                  <p class="text-[13px] font-semibold text-[#005596] leading-tight flex flex-col gap-0.5">
                    <span class="opacity-40 text-[9px] uppercase tracking-wider mb-0.5">{{ t('bill.tierLabel') }}</span>
                    {{ selectedBill.tierValue }}
                  </p>
                </div>
              </div>

              <button 
                @click="showDetailsModal = false"
                class="w-full mt-8 bg-gradient-to-r from-[#005596] to-[#0066B2] text-white py-3.5 rounded-[14px] text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg shadow-blue-200 active:scale-95 transition-all"
              >
                {{ t('common.confirm') }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-active .relative,
.modal-fade-leave-active .relative {
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.modal-fade-enter-from .relative,
.modal-fade-leave-to .relative {
  transform: scale(0.9) translateY(20px);
}
</style>
