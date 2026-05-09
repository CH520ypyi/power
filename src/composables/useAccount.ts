import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';

export interface Account {
  id: string;
  accountNo: string;
  address: string;
  ownerName: string;
  baseBalance: number;
}

const accounts = ref<Account[]>([
  {
    id: '1',
    accountNo: '0501001701455366',
    address: 'common.address1',
    ownerName: 'Chen Han',
    baseBalance: 114.21
  },
  {
    id: '2',
    accountNo: '0502119822341092',
    address: 'common.address2',
    ownerName: 'Li Wei',
    baseBalance: 42.50
  },
  {
    id: '3',
    accountNo: '0509887162534412',
    address: 'common.address3',
    ownerName: 'Wang Jing',
    baseBalance: 0.00
  }
]);

const selectedAccountId = ref('1');

export function useAccount() {
  const { t, locale, tm, rt } = useI18n();

  const currentAccount = computed(() => 
    accounts.value.find(a => a.id === selectedAccountId.value) || accounts.value[0]
  );

  const allAccounts = computed(() => accounts.value);

  const switchAccount = (id: string) => {
    selectedAccountId.value = id;
  };

  const addAccount = (accountNo: string) => {
    const newId = (accounts.value.length + 1).toString();
    // Simulated lookup logic based on last digit
    const suffix = accountNo.slice(-1);
    const mockNames = ['Zhang Wei', 'Li Na', 'Liu Yang', 'Wang Ming'];
    const mockAddresses = ['common.address1', 'common.address2', 'common.address3', 'common.addressNew'];
    
    const ownerName = mockNames[parseInt(suffix) % 4] || 'Anonymous';
    const address = mockAddresses[parseInt(suffix) % 4] || 'common.addressNew';

    accounts.value.push({
      id: newId,
      accountNo,
      ownerName,
      address,
      baseBalance: 0
    });
    selectedAccountId.value = newId;
  };

  const maskName = (name: string) => {
    if (!name) return '';
    const first = name.charAt(0);
    const last = name.charAt(name.length - 1);
    return name.length > 2 ? `${first}**${last}` : `${first}*`;
  };

  const maskAddress = (address: string) => {
    if (!address) return '';
    // If it's a translation key, translate it first then mask
    const text = t(address);
    if (text.length <= 6) return text;
    return text.substring(0, 3) + '****' + text.substring(text.length - 3);
  };

  const formattedBalance = computed(() => {
    const currentLocale = locale.value;
    const base = currentAccount.value.baseBalance;
    const rate = Number(rt(tm('common.exchangeRate'))) || 1;
    return (base * rate).toLocaleString(currentLocale, { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    });
  });

  return {
    currentAccount,
    allAccounts,
    selectedAccountId,
    switchAccount,
    addAccount,
    maskName,
    maskAddress,
    formattedBalance
  };
}
