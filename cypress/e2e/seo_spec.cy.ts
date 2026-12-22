describe('SEO', () => {
  beforeEach(() => {
    cy.viewport(1920, 1080);

    cy.env(['vercelBypass']).then(({ vercelBypass }) => {
      if (!vercelBypass) {
        throw new Error('Missing Vercel bypass secret');
      }

      const headers = {
        'x-vercel-protection-bypass': vercelBypass,
        'x-vercel-set-bypass-cookie': 'true',
      };

      cy.request({
        url: '/',
        headers,
        followRedirect: false,
        failOnStatusCode: false,
      }).then((response) => {
        const location = response.headers.location || '';

        if (
          location.includes('vercel.com') ||
          location.includes('/sso-api')
        ) {
          throw new Error(
            'Vercel bypass secret is invalid or does not match the develop deployment'
          );
        }

        if (response.status >= 400) {
          throw new Error(
            `Develop deployment returned HTTP ${response.status}`
          );
        }
      });

      cy.visit('/', { headers });
    });
  });

  it('should show my name', () => {
    cy.get('h1[data-cy=name-surname]').should('be.visible');
  });
});