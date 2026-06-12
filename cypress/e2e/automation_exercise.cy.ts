import { Selectors } from '../support/selectors';

describe('Automation Exercise E2E Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.automationexercise.com/');
  });

  it('Scenariusz 1: Próba logowania z niepoprawnymi danymi', () => {
    const invalidUser = {
      email: 'test_niepoprawny@test.com',
      pass: 'zlehaslo123'
    };

    cy.loginUser(invalidUser);
    cy.get(Selectors.login.errorMessage).should('contain', 'email or password');
  });

  it('Scenariusz 2: Wysłanie formularza kontaktowego', () => {
    const contactData = {
      name: 'Jan Kowalski',
      email: 'jan@test.com',
      subject: 'Pytanie o produkt',
      message: 'Proszę o kontakt w sprawie najnowszej kolekcji.'
    };

    cy.fillContactUs(contactData);
    cy.get(Selectors.contact.successAlert).should('be.visible').and('contain', 'Success! Your details have been submitted successfully.');
  });

  it('Scenariusz 3: Wyszukiwanie produktu na liście', () => {
    cy.get(Selectors.navbar.productsLink).click();
    cy.get(Selectors.products.searchInput).type('Blue Top');
    cy.get(Selectors.products.searchButton).click();

    cy.get('.features_items')
      .find(Selectors.products.productName)
      .should('have.length.at.least', 1)
      .and('contain', 'Blue Top');
  });

  it('Scenariusz 4: Sprawdzenie poprawności renderowania strony głównej', () => {
    cy.contains('Category').should('be.visible');
    cy.get('.brands_products').find('li').should('have.length.greaterThan', 0);
  });

  it('Scenariusz 5: Pobranie tekstu z elementu', () => {
    cy.get(Selectors.navbar.productsLink).click();
    
    cy.get(Selectors.products.productName).first().then(($el) => {
      const text = $el.text();
      cy.log('Nazwa pierwszego produktu to: ' + text);
      expect(text.trim()).to.not.be.empty;
    });
  });

  it('Scenariusz 6: Dodanie pierwszego produktu do koszyka', () => {
    cy.get(Selectors.navbar.productsLink).click();
    
    cy.get(Selectors.cart.addToCartBtn).first().click();
    
    cy.contains('Your product has been added to cart.').should('be.visible');
    
    cy.contains('View Cart').click();
    cy.url().should('include', '/view_cart');
  });

  it('Scenariusz 7: Zapisanie się do newslettera w stopce', () => {
    cy.get(Selectors.footer.subscribeEmail).type('test_newsletter_123@test.com');
    cy.get(Selectors.footer.subscribeBtn).click();
    
    cy.get(Selectors.footer.successMessage).should('be.visible').then(($msg) => {
      expect($msg.text()).to.include('You have been successfully subscribed!');
    });
  });

  it('Scenariusz 8: Przewijanie strony i weryfikacja widoczności elementów', () => {
    cy.scrollTo('bottom');
    cy.contains('Subscription').should('be.visible');
    
    cy.scrollTo('top');
    cy.contains('AutomationExercise').should('be.visible');
  });

  it('Scenariusz 9: Zmiana ilości produktu przed dodaniem do koszyka', () => {
    cy.get(Selectors.navbar.productsLink).click();
    
    cy.get(Selectors.productDetails.viewProductBtn).first().click();
    
    cy.get(Selectors.productDetails.quantityInput).clear().type('4');
    cy.get(Selectors.productDetails.addToCartBtn).click();
    
    cy.contains('View Cart').click();
    cy.get(Selectors.cart.cartQuantity).first().should('contain', '4');
  });

  it('Scenariusz 10: Przejście do zakładki Test Cases i weryfikacja URL', () => {
    cy.get(Selectors.navigation.testCasesLink).first().click();
    
    cy.url().should('include', '/test_cases');
    cy.get('h2.title').contains('Test Cases', { matchCase: false }).should('be.visible');
  });

});