import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue';
import BillList from '@/views/BillList.vue';
import UsageCalendar from '@/views/UsageCalendar.vue';
import PaymentRecords from '@/views/PaymentRecords.vue';
import PayCheckout from '@/views/PayCheckout.vue';
import PowerTariff from '@/views/PowerTariff.vue';
import LegalPolicy from '@/views/LegalPolicy.vue';
import Feedback from '@/views/Feedback.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/bills',
      name: 'bills',
      component: BillList,
    },
    {
      path: '/calendar',
      name: 'calendar',
      component: UsageCalendar,
    },
    {
      path: '/payments',
      name: 'payments',
      component: PaymentRecords,
    },
    {
      path: '/pay',
      name: 'pay',
      component: PayCheckout,
    },
    {
      path: '/tariff',
      name: 'tariff',
      component: PowerTariff,
    },
    {
      path: '/policy',
      name: 'policy',
      component: LegalPolicy,
    },
    {
      path: '/feedback',
      name: 'feedback',
      component: Feedback,
    }
  ],
});

export default router;
