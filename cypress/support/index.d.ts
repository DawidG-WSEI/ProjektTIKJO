import { LoginCredentials, ContactForm } from './types';

declare global {
  namespace Cypress {
    interface Chainable {
      loginUser(credentials: LoginCredentials): Chainable<void>;
      fillContactUs(formData: ContactForm): Chainable<void>;
    }
  }
}