const paths = {
  auth: {
    index: '/auth',
  },
  home: '/',
  account: {
    index: '/account',
    addresses: '/account/addresses',
    favorites: '/account/favorites',
    orders: '/account/orders',
    profile: '/account/profile',
    user: '/account/user',
  },
  checkout: {
    cart: '/cart',
    checkout: '/checkout',
    payment: (orderId: string) => `/payment?orderId=${orderId}`,
    // payment: '/payment',
  },
  store: {
    products: '/products',
    productShow: (slug: string) => `/products/p/${slug}`,
    productsCategoryShow: (slug: string) => `/products/${slug}`,
  },
  info: {
    about: '/about',
    contactUs: '/contact-us',
    terms: '/terms',
  },
} as const;

export default paths;

