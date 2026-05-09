<script setup lang="ts">
import { ChevronLeft, TrendingUp, User, ChevronRight, Calendar as CalendarIcon, Home as HomeIcon, MapPin, Zap, ChevronDown, CheckCircle2, X, Plus } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { ref, computed } from 'vue';
import { useAccount } from '../composables/useAccount';

const router = useRouter();
const { t, locale, tm, rt } = useI18n();
const { currentAccount, allAccounts, switchAccount, selectedAccountId, maskName, maskAddress, addAccount } = useAccount();

const viewMode = ref('calendar'); // 'calendar' | 'chart'
const selectedMonth = ref('2026-04');
const weekDays = computed(() => [
  t('calendar.sun'), 
  t('calendar.mon'), 
  t('calendar.tue'), 
  t('calendar.wed'), 
  t('calendar.thu'), 
  t('calendar.fri'), 
  t('calendar.sat')
]);

const prevMonth = () => {
  const [year, month] = selectedMonth.value.split('-').map(Number);
  const newDate = new Date(year, month - 2);
  selectedMonth.value = `${newDate.getFullYear()}-${(newDate.getMonth() + 1).toString().padStart(2, '0')}`;
};

const nextMonth = () => {
  const [year, month] = selectedMonth.value.split('-').map(Number);
  const newDate = new Date(year, month);
  selectedMonth.value = `${newDate.getFullYear()}-${(newDate.getMonth() + 1).toString().padStart(2, '0')}`;
};

const today = new Date('2026-04-25'); // Based on metadata

const startDayOfMonth = computed(() => {
  const [year, month] = selectedMonth.value.split('-').map(Number);
  return new Date(year, month - 1, 1).getDay(); // 0 is Sunday
});

const isCurrentMonth = computed(() => {
  const [year, month] = selectedMonth.value.split('-').map(Number);
  return year === today.getFullYear() && month === (today.getMonth() + 1);
});

const currentDay = computed(() => isCurrentMonth.value ? today.getDate() : -1);

const getDaysInMonth = (year: number, month: number) => new Date(year, month, 0).getDate();

const days = computed(() => {
  const [year, month] = selectedMonth.value.split('-').map(Number);
  const daysInMonth = getDaysInMonth(year, month);
  
  return Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const date = new Date(year, month - 1, day);
    const isFuture = date > today;
    
    return {
      date: day,
      usage: isFuture ? null : (Math.random() * 5 + 1).toFixed(2),
      isActive: !isFuture && Math.random() > 0.05
    };
  });
});

const usageData = computed(() => {
  const [year, month] = selectedMonth.value.split('-').map(Number);
  const daysInMonth = getDaysInMonth(year, month);

  return Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const dateStr = `${selectedMonth.value}-${day.toString().padStart(2, '0')}`;
    const date = new Date(dateStr);
    const isFuture = date > today;

    return {
      day: day.toString().padStart(2, '0'),
      usage: isFuture ? 0 : Math.random() * 10 + 2
    };
  });
});

const stats = computed(() => {
  const rate = Number(rt(tm('common.exchangeRate'))) || 1;
  const filteredDays = days.value.filter(d => d.usage !== null);
  const total = filteredDays.reduce((acc, curr) => acc + parseFloat(curr.usage || '0'), 0);
  const avg = filteredDays.length > 0 ? total / filteredDays.length : 0;

  return [
    { label: t('calendar.monthUsage'), value: total.toFixed(2), unit: t('common.unit') },
    { label: t('calendar.avgUsage'), value: avg.toFixed(2), unit: t('common.unit') }
  ];
});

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
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pb-24 font-sans text-gray-900 overflow-x-hidden select-none">
    <!-- Corporate Gradient Header -->
    <div class="bg-gradient-to-br from-[#004A82] via-[#005596] to-[#0066B2] pt-12 pb-20 px-6 relative overflow-hidden shadow-lg">
      <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      
      <div class="flex items-center gap-4 relative z-10">
        <button @click="router.back()" class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md active:scale-95 transition-all border border-white/10">
          <ChevronLeft class="w-6 h-6 text-white" />
        </button>
        <h2 class="text-lg font-bold text-white tracking-widest uppercase opacity-90">{{ t('calendar.title') }}</h2>
      </div>
    </div>

    <!-- Dashboard Content Container -->
    <div class="px-5 -mt-12 relative z-20 space-y-5">
      
      <!-- Identity Card (Screenshot Style) -->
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
              class="bg-white px-3 py-1.5 rounded-full text-[10px] font-bold text-[#005596] shadow-sm border border-blue-50 active:scale-95 transition-all flex items-center gap-1.5"
            >
              {{ t('common.switchAccount') }}
            </button>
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
          
          <button 
            @click="showAccountModal = false" 
            class="w-full bg-[#F1F5F9] py-3.5 rounded-2xl text-xs font-bold text-gray-500 hover:bg-gray-200 transition-all mt-1"
          >
            {{ t('common.cancel') }}
          </button>
        </div>
      </div>

      <!-- View Switch and Month Selector -->
      <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between">
           <div class="flex items-center gap-2">
              <h3 class="text-base font-semibold text-gray-900">{{ t('calendar.dailyPower') }}</h3>
           </div>
           
           <!-- Switch Tabs -->
           <div class="bg-[#F1F5F9] p-1 rounded-xl flex items-center shadow-inner">
              <button 
                @click="viewMode = 'calendar'"
                :class="['px-4 py-1.5 rounded-lg text-xs font-medium transition-all', viewMode === 'calendar' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500']"
              >
                {{ t('calendar.calendarView') }}
              </button>
              <button 
                @click="viewMode = 'chart'"
                :class="['px-4 py-1.5 rounded-lg text-xs font-medium transition-all', viewMode === 'chart' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500']"
              >
                {{ t('calendar.chartView') }}
              </button>
           </div>
        </div>

        <div class="flex items-center justify-center gap-6">
           <button @click="prevMonth" class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 active:bg-gray-200 transition-colors"><ChevronLeft class="w-4 h-4" /></button>
           <div class="flex items-center gap-1 cursor-pointer">
              <span class="text-sm font-semibold text-gray-900">{{ selectedMonth }}</span>
           </div>
           <button @click="nextMonth" class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 active:bg-gray-200 transition-colors"><ChevronRight class="w-4 h-4" /></button>
        </div>
      </div>

      <!-- High-Impact Stats Cards (Screenshot Style) -->
      <div class="grid grid-cols-2 gap-4">
         <div v-for="stat in stats" :key="stat.label" class="bg-[#F0F7FF] rounded-[16px] p-5 border border-blue-50 flex flex-col justify-between transition-all">
            <h4 class="text-[11px] font-medium text-gray-500 leading-tight">{{ stat.label }}（{{ stat.unit }}）</h4>
            <div class="flex items-baseline gap-1 mt-2">
               <span class="text-2xl font-semibold text-gray-900 tracking-tight tabular-nums leading-none">{{ stat.value }}</span>
            </div>
         </div>
      </div>

      <!-- Notice Area -->
      <div class="flex gap-2 items-start px-1 opacity-80">
         <div class="mt-0.5"><Zap class="w-3.5 h-3.5 text-orange-400 fill-orange-400" /></div>
         <p class="text-[10px] text-orange-500 leading-relaxed font-medium">
            {{ t('calendar.notice') }}
         </p>
      </div>

      <!-- Main Interaction Area (Calendar or Chart) -->
      <div v-if="viewMode === 'calendar'" class="bg-white rounded-[24px] p-5 shadow-sm border border-gray-50">
        <div class="grid grid-cols-7 mb-4">
          <div v-for="day in weekDays" :key="day" class="text-center text-[10px] font-medium text-gray-400 tracking-tight">{{ day }}</div>
        </div>
        
        <div class="grid grid-cols-7 gap-1">
          <!-- Placeholder days for month start -->
          <div v-for="i in startDayOfMonth" :key="'empty-'+i" class="aspect-square flex items-center justify-center opacity-0">
          </div>
 
          <div v-for="day in days" :key="day.date" class="aspect-square flex flex-col items-center justify-center rounded-lg transition-all" :class="[day.date === currentDay ? 'bg-blue-300' : (day.isActive ? 'bg-[#EBF7EE] border border-transparent' : 'bg-gray-50')]">
             <span class="text-[12px] font-medium" :class="[day.date === currentDay ? 'text-blue-700' : 'text-gray-900']">{{ day.date }}</span>
             <span v-if="day.isActive" class="text-[7px] text-gray-500 leading-none mt-0.5">{{ day.usage }}{{ t('common.unit') }}</span>
          </div>
        </div>
      </div>

      <div v-else class="bg-white rounded-[24px] p-5 shadow-sm border border-gray-50 overflow-hidden">
         <div class="overflow-x-auto pb-8">
            <div class="h-48 min-w-[800px] relative flex items-end justify-between gap-1 pt-12 px-4">
               <div 
                 v-for="(item, index) in usageData" 
                 :key="item.day"
                 class="flex-1 flex flex-col items-center relative h-full justify-end"
               >
                  <div 
                    class="w-full max-w-[14px] rounded-t-[4px] transition-all duration-300 relative"
                    :class="[(index + 1) === currentDay ? 'bg-blue-500 shadow-lg' : 'bg-blue-100']"
                    :style="{ height: (item.usage / 15 * 100) + '%' }"
                  >
                     <span v-if="item.usage > 0" class="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold text-blue-600 whitespace-nowrap">
                       {{ item.usage.toFixed(1) }}
                     </span>
                  </div>
                  <span class="absolute -bottom-6 text-[9px] text-gray-400 font-mono font-medium">{{ item.day }}</span>
               </div>
            </div>
         </div>
         <div class="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
            <span class="text-[10px] font-medium text-gray-400 uppercase tracking-widest">{{ t('calendar.trend') }}</span>
            <div class="flex items-center gap-1">
               <div class="w-2 h-2 rounded-full bg-blue-500"></div>
               <span class="text-[10px] text-gray-600 font-medium">{{ t('calendar.dailyValue') }}</span>
            </div>
         </div>
      </div>

      <!-- Regulatory Footer Info -->
      <p class="text-center text-[9px] font-medium text-gray-400 uppercase tracking-[0.4em] py-8 opacity-20">
        {{ t('calendar.footer') }} v4.2
      </p>
    </div>
  </div>
</template>

<style scoped>
/* Chart customization */
</style>
