import { Selectors } from './selectors';
import { LoginCredentials, ContactForm } from './types';

Cypress.Commands.add('loginUser', (credentials: LoginCredentials) => {
  cy.get(Selectors.navbar.loginLink).click();
  cy.get(Selectors.login.emailInput).type(credentials.email);
  cy.get(Selectors.login.passwordInput).type(credentials.pass);
  cy.get(Selectors.login.submitButton).click();
});

Cypress.Commands.add('fillContactUs', (formData: ContactForm) => {
  cy.get(Selectors.navbar.contactLink).click();
  cy.get(Selectors.contact.nameInput).type(formData.name);
  cy.get(Selectors.contact.emailInput).type(formData.email);
  cy.get(Selectors.contact.subjectInput).type(formData.subject);
  cy.get(Selectors.contact.messageInput).type(formData.message);
  cy.get(Selectors.contact.submitButton).click();
});