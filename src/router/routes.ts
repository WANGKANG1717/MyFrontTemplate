// 静态路由配置
export const constantRoute = [
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/layout/index.vue'),
    meta: {
      title: '首页',
      display: true,
      icon: 'House',
    },
    redirect: '/home',
    children: [
      {
        path: '/home',
        component: () => import('@/views/home/index.vue'),
        meta: {
          title: '首页',
          hidden: false,
          icon: 'HomeFilled',
        },
      },
    ],
  },
  // {
  //   path: '/screen',
  //   name: 'Screen',
  //   component: () => import('@/views/screen/screen.vue'),
  //   meta: {
  //     title: '数据大屏',
  //     display: true,
  //     icon: 'User',
  //   },
  // },
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/404/index.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'Any',
    redirect: '/404',
  },
];

// /* 异步路由 */
// export const asyncRoute = [
//   /* 权限管理 */
//   {
//     path: '/acl',
//     component: () => import('@/layout/index.vue'),
//     name: 'Acl',
//     meta: {
//       display: true,
//       title: '权限管理',
//       icon: 'Lock',
//     },
//     redirect: '/acl/user',
//     children: [
//       {
//         path: '/acl/user',
//         component: () => import('@/views/acl/user/index.vue'),
//         name: 'User',
//         meta: {
//           title: '用户管理',
//           display: true,
//           icon: 'User',
//         },
//       },
//       {
//         path: '/acl/role',
//         component: () => import('@/views/acl/role/index.vue'),
//         name: 'Role',
//         meta: {
//           title: '角色管理',
//           display: true,
//           icon: 'UserFilled',
//         },
//       },
//       {
//         path: '/acl/permission',
//         component: () => import('@/views/acl/permission/index.vue'),
//         name: 'Permission',
//         meta: {
//           title: '菜单管理',
//           display: true,
//           icon: 'Monitor',
//         },
//       },
//     ],
//   },
//   /* 商品管理 */
//   {
//     path: '/product',
//     component: () => import('@/layout/index.vue'),
//     name: 'Product',
//     meta: {
//       title: '商品管理',
//       display: true,
//       icon: 'Goods',
//     },
//     redirect: '/product/trademark',
//     children: [
//       {
//         path: '/product/trademark',
//         component: () => import('@/views/product/trademark/index.vue'),
//         name: 'Trademark',
//         meta: {
//           title: '品牌管理',
//           icon: 'ShoppingCartFull',
//           display: true,
//         },
//       },
//       {
//         path: '/product/attr',
//         component: () => import('@/views/product/attr/index.vue'),
//         name: 'Attr',
//         meta: {
//           title: '属性管理',
//           icon: 'ChromeFilled',
//           display: true,
//         },
//       },
//       {
//         path: '/product/spu',
//         component: () => import('@/views/product/spu/index.vue'),
//         name: 'Spu',
//         meta: {
//           title: 'SPU管理',
//           display: true,
//           icon: 'Calendar',
//         },
//       },
//       {
//         path: '/product/sku',
//         component: () => import('@/views/product/sku/index.vue'),
//         name: 'Sku',
//         meta: {
//           display: true,
//           title: 'SKU管理',
//           icon: 'Orange',
//         },
//       },
//     ],
//   },
// ];
// export const anyRoutes = [
//   {
//     path: '/:pathMatch(.*)*',
//     redirect: '/404',
//     name: 'Any',
//     meta: {
//       title: '任意',
//       display: false,
//       icon: 'Setting',
//     },
//   },
// ];
