import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import ShowDetails from '../components/ShowDetails.vue'
import ShowCast from '../components/ShowCast.vue'
import ProfilePage from '../components/ProfilePage.vue'
const routes=[
  {path:'/', name: 'Home', component: Home},
  {path:'/show/:id',name:'ShowDetails',component: ShowDetails},
  {path:'/show/:id/cast', name:'ShowCast',component: ShowCast},
  {path:'/profile', name:'Profile',component: ProfilePage}
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
