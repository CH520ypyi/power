<script setup lang="ts">
import { ChevronLeft, Search, Filter, History, ArrowUpRight, ShieldCheck, Home as HomeIcon, MapPin, ChevronDown, CheckCircle2, X, Plus } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { ref, computed } from 'vue';
import { useAccount } from '../composables/useAccount';

const router = useRouter();
const { t, locale, tm, rt } = useI18n();
const { currentAccount, allAccounts, switchAccount, selectedAccountId, maskName, maskAddress, addAccount } = useAccount();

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

const selectedMeter = ref('');
const selectedMonth = ref('');
const showDateModal = ref(false);

const meterPoints = ['0501001701455', '050100***5366', '060200***8899'];

const months = computed(() => {
  const currentYear = 2026;
  const res = [];
  for (let m = 4; m >= 1; m--) {
    res.push(`${currentYear}-${m.toString().padStart(2, '0')}`);
  }
  return res;
});

const baseRecords = computed(() => [
  { id: 1, type: t('records.appPayment'), date: '2026-04-12 14:30:21', amount: 34.87, status: t('records.successCount'), method: 'telebear Pay', ref: 'GRID_992144', meter: '050100***5366' },
  { id: 2, type: t('records.selfService'), date: '2026-03-28 09:15:44', amount: 50.00, status: t('records.successCount'), method: 'UnionPay', ref: 'GRID_881203', meter: '050100***5366' },
  { id: 3, type: t('records.autoDebit'), date: '2026-03-05 18:22:10', amount: 27.68, status: t('records.successCount'), method: 'Alipay', ref: 'GRID_776122', meter: '060200***8899' },
  { id: 4, type: t('records.batchSettlement'), date: '2026-02-15 11:45:02', amount: 100.00, status: t('records.successCount'), method: 'telebear Pay', ref: 'GRID_665001', meter: '0501001701455' },
]);

const records = computed(() => {
  const currentLocale = locale.value;
  const rate = Number(rt(tm('common.exchangeRate'))) || 1;
  const filtered = baseRecords.value.filter(record => {
    const meterMatch = !selectedMeter.value || record.meter === selectedMeter.value;
    const dateMatch = !selectedMonth.value || record.date.startsWith(selectedMonth.value);
    return meterMatch && dateMatch;
  });
  return filtered.map(record => ({
    ...record,
    amount: (record.amount * rate).toLocaleString(currentLocale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }));
});

const searchText = ref('');
const selectedYear = ref('2026');
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pb-24 font-sans text-gray-900 overflow-x-hidden select-none">
    <!-- Corporate Gradient Header -->
    <div class="bg-gradient-to-br from-[#004A82] via-[#005596] to-[#0066B2] pt-12 pb-16 px-6 relative overflow-hidden shadow-lg">
      <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      
        <div class="flex items-center gap-4 relative z-10 mb-5">
          <button @click="router.back()" class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md active:scale-95 transition-all border border-white/10">
            <ChevronLeft class="w-6 h-6 text-white" />
          </button>
          <h2 class="text-lg font-bold text-white tracking-widest uppercase opacity-90">{{ t('records.title') }}</h2>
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
              <button 
                @click="showAccountModal = true"
                class="bg-[#EFF6FF] px-3 py-1.5 rounded-full text-[10px] font-bold text-blue-600 border border-blue-100 shadow-sm active:scale-95 transition-all flex items-center gap-1.5"
              >
                {{ t('common.switchAccount') }}
              </button>
            </div>
          </div>
        </div>
    </div>

    <!-- Audit Filter Controls (Row Layout) -->
    <div class="px-6 -mt-8 relative z-30 flex items-center gap-2">
      <div class="flex-1 relative">
        <select 
          v-model="selectedMeter"
          class="w-full h-10 pl-4 pr-10 bg-white/90 backdrop-blur-xl border border-white/50 rounded-2xl shadow-lg text-[10px] font-semibold text-gray-700 outline-none appearance-none cursor-pointer focus:border-blue-100"
        >
          <option value="">{{ t('records.filterPoint') }}</option>
          <option v-for="m in meterPoints" :key="m" :value="m">{{ m }}</option>
        </select>
        <ChevronDown class="absolute right-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
      </div>
      
      <div 
        @click="showDateModal = true"
        class="flex-1 bg-white/90 backdrop-blur-xl border border-white/50 h-10 rounded-2xl shadow-lg flex items-center justify-between px-4 cursor-pointer active:scale-95 transition-all overflow-hidden"
      >
         <span class="text-[10px] font-semibold text-gray-700 truncate mr-1">{{ selectedMonth || t('records.filterDate') }}</span>
         <Filter class="w-4 h-4 text-gray-400 shrink-0" />
      </div>
    </div>

    <!-- Transaction Ledger -->
    <div class="px-6 mt-3 space-y-4">
      <div v-for="record in records" :key="record.id" class="bg-white rounded-[20px] overflow-hidden shadow-md shadow-gray-200/20 border border-gray-50 transition-all">
        <div class="p-6">
           <div class="flex justify-between items-start">
              <div>
                 <h4 class="text-sm font-semibold text-gray-900 tracking-tight">{{ t('records.payTitle') }}</h4>
                 <p class="text-[9px] font-medium text-gray-400 uppercase tracking-widest mt-0.5">{{ record.date }}</p>
                 <p class="text-[9px] font-medium text-gray-400 uppercase tracking-tight mt-1">{{ t('records.meterPoint') }}: {{ record.meter }}</p>
              </div>
              <div class="text-right">
                 <div class="flex items-baseline gap-0.5 justify-end mb-1">
                    <span class="text-[10px] font-medium text-gray-300">{{ t('common.currencySymbol') }}</span>
                    <p class="text-xl font-semibold text-gray-900 tabular-nums tracking-tighter">{{ record.amount }}</p>
                 </div>
                 <span class="text-[8px] font-medium text-[#22C55E] bg-green-50 px-2 py-0.5 rounded uppercase tracking-widest border border-green-100">
                   {{ t('records.success') }}
                 </span>
              </div>
           </div>
           
           <div class="flex items-center justify-between pt-5 mt-5 border-t border-gray-50 h-8">
              <div class="flex items-center gap-2">
                 <div class="text-[8px] font-medium text-gray-300 uppercase tracking-widest leading-none">{{ t('records.via') }}</div>
                 <span class="text-[10px] font-medium text-gray-500 uppercase opacity-80">{{ record.method }}</span>
              </div>
              <div class="flex items-center gap-2">
                 <div class="text-[8px] font-medium text-gray-300 uppercase tracking-widest leading-none">{{ t('records.ref') }}</div>
                 <span class="text-[10px] font-medium text-gray-800 font-mono">{{ record.ref }}</span>
              </div>
           </div>
        </div>
      </div>
    </div>

    <!-- Official Seal Placeholder -->
    <div class="px-6 mt-16 mb-12 flex flex-col items-center gap-6 opacity-30">
       <div class="w-24 h-24 border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center p-2">
         <div class="w-full h-full border-4 border-gray-100 rounded-full flex items-center justify-center text-[10px] font-black text-gray-200 uppercase tracking-tighter transform -rotate-12 select-none">
            {{ t('records.audit') }}
         </div>
       </div>
       <div class="flex items-center gap-3 bg-gray-50 px-6 py-3 rounded-full">
          <ShieldCheck class="w-4 h-4 text-gray-400" />
          <p class="text-[8px] font-black text-gray-400 uppercase tracking-[0.4em]">{{ t('records.security') }} v4</p>
       </div>
    </div>
    
    <!-- Date Selection Modal -->
    <div v-if="showDateModal" class="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/20 backdrop-blur-sm" @click.self="showDateModal = false">
      <div class="bg-white w-full max-w-xs rounded-3xl p-6 shadow-2xl animate-fade-in">
        <h3 class="text-sm font-bold text-gray-900 mb-4 px-2">{{ t('records.filterDate') }}</h3>
        <div class="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
          <button 
            @click="selectedMonth = ''; showDateModal = false"
            :class="['w-full py-3 rounded-xl text-xs font-bold transition-all', !selectedMonth ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100']"
          >
            {{ t('records.allDates') }}
          </button>
          <button 
            v-for="m in months" :key="m"
            @click="selectedMonth = m; showDateModal = false"
            :class="['w-full py-3 rounded-xl text-xs font-bold transition-all', selectedMonth === m ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100']"
          >
            {{ m }}
          </button>
        </div>
        <button 
          @click="showDateModal = false"
          class="w-full mt-4 py-3 text-xs font-bold text-gray-400 bg-gray-50 rounded-xl active:scale-95 transition-all"
        >
          {{ t('common.cancel') }}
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
</style>
