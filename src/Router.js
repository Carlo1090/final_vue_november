import { createRouter, createWebHistory } from 'vue-router';
import ItemList from './components/ItemList.vue';
import UserInfo from './components/UserInfo.vue';

const routes = [
  { path: '/', redirect: '/items' },
  { path: '/items', component: ItemList },
  { path: '/userinfo', component: UserInfo }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
