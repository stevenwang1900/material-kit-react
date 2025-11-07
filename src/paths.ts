export const paths = {
  home: '/',
  auth: { signIn: '/auth/sign-in', signUp: '/auth/sign-up', resetPassword: '/auth/reset-password' },
  dashboard: {
    overview: '/dashboard',
    account: '/dashboard/account',
    customers: '/dashboard/customers',
    integrations: '/dashboard/integrations',
    settings: '/dashboard/settings',
    products: '/dashboard/products',
    productCreate: '/dashboard/products/create',
    productEdit: (id: string) => `/dashboard/products/${id}/edit`,
  },
  errors: { notFound: '/errors/not-found' },
} as const;
