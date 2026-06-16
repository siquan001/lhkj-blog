import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import Layout from '@/views/Layout/index.vue';
import AdminLayout from '@/views/Admin/index.vue'

const routes: readonly RouteRecordRaw[] = [
  {
    path: '/',
    component: Layout,
    children: [
      {
        path: '/',
        name: 'home',
        component: () => import('@/views/Layout/components/leftInfo.vue')
      },
      {
        path: '/about',
        name: 'About',
        component: () => import('@/views/Layout/components/About.vue')
      },
      {
        path: '/article',
        name: 'Article',
        component: () => import('@/views/Layout/components/article.vue')
      },
      {
        path: '/article/:id',
        name: 'articleDetail',
        component: () => import('@/views/Layout/components/ArticleDetail.vue')
      },
      {
        path: '/muttering',
        name: 'Muttering',
        component: () => import('@/views/Layout/components/muttering.vue')
      },
      {
        path: '/muttering/:id',
        name: 'mutteringDetail',
        component: () => import('@/views/Layout/components/MutteringDetail.vue')
      },
      {
        path: '/archive',
        name: 'Archive',
        component: () => import('@/views/Layout/components/archive.vue')
      },
      {
        path: '/privacy-policy',
        name: 'PrivacyPolicy',
        component: () => import('@/views/Layout/components/PrivacyPolicy.vue')
      },
      {
        path: '/terms-of-service',
        name: 'TermsOfService',
        component: () => import('@/views/Layout/components/TermsOfService.vue')
      },
      {
        path: '/messageboard',
        name: 'messageBoard',
        // component: () => import('@/views/Layout/components/msgboard.vue'),
        redirect: {
          name: 'NotFound'
        }
      },
      // {
      //   path: '/article/:id',
      //   name: 'articleDetail',
      //   component: () => import('@/views/Layout/components/ArticleDetails.vue')
      // },
      {
        path: '/404',
        name: '404',
        component: () => import('@/views/Layout/components/NotFound.vue')
      },
      {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        redirect: '/404'
      }
    ]
  },
  {
    path: '/lh-admin',
    component: AdminLayout,
    children: [
      {
        path: '',
        redirect: '/lh-admin/dashboard'
      },
      {
        path: '/lh-admin/dashboard',
        name: 'adminDashboard',
        component: () => import('@/views/Admin/components/adminDashboard.vue')
      },
      {
        path: '/lh-admin/users',
        name: 'adminUser',
        component: () => import('@/views/Admin/components/adminUser.vue')
      }
    ]
  },
  {
    path: '/lh-admin/mdEditor',
    name: 'MdEditor',
    // component: () => import('@/views/Admin/components/mdEditor.vue'),
    redirect: {
      name: 'NotFound'
    }
  },
  {
    path: '/lh-admin/login',
    name: 'AdminLogin',
    component: () => import('@/views/Admin/Login.vue')
  },
  {
    path: '/lh-admin/forgot-password',
    name: 'ForgotPassword',
    component: () => import('@/views/Admin/ForgotPassword.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router