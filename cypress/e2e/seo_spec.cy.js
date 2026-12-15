describe('SEO', () => {

  beforeEach(() => {
    cy.viewport(1920, 1080);

    const bypass = Cypress.env('vercelBypass');

    if (!bypass) {
      throw new Error('Missing Vercel bypass secret');
    }

    cy.visit('/', {
      headers: {
        'x-vercel-protection-bypass': bypass,
        'x-vercel-set-bypass-cookie': 'true',
      },
    });
  });

  it('should show my name', () => {
    cy.wait(2000);
    cy.get('h1[data-cy=name-surname]').should('be.visible');
  });

});