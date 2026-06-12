export const Selectors = {
  navbar: {
    loginLink: 'a[href="/login"]',
    contactLink: 'a[href="/contact_us"]',
    productsLink: 'a[href="/products"]'
  },
  login: {
    emailInput: '[data-qa="login-email"]',
    passwordInput: '[data-qa="login-password"]',
    submitButton: '[data-qa="login-button"]',
    errorMessage: '.login-form p'
  },
  contact: {
    nameInput: '[data-qa="name"]',
    emailInput: '[data-qa="email"]',
    subjectInput: '[data-qa="subject"]',
    messageInput: '[data-qa="message"]',
    submitButton: '[data-qa="submit-button"]',
    successAlert: '.status.alert.alert-success'
  },
  products: {
    searchInput: '#search_product',
    searchButton: '#submit_search',
    productName: '.productinfo p'
  },
  cart: {
    addToCartBtn: '.add-to-cart',
    cartQuantity: '.cart_quantity'
  },
  footer: {
    subscribeEmail: '#susbscribe_email',
    subscribeBtn: '#subscribe',
    successMessage: '#success-subscribe'
  },
  navigation: {
    testCasesLink: 'a[href="/test_cases"]'
  },
  productDetails: {
    viewProductBtn: 'a[href^="/product_details/"]',
    quantityInput: '#quantity',
    addToCartBtn: 'button.cart'
  }
};