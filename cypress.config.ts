import { defineConfig } from 'cypress';
import dotenv from 'dotenv';

dotenv.config({ path: './cypress.env' });
console.log('SECRET:', process.env.VERCEL_AUTOMATION_BYPASS_SECRET ? 'PRESENT' : 'ABSENT');

export default defineConfig({
  e2e: {
    baseUrl: 'https://develop.ronanscotet.com',
    env: {
      name: process.env.NAME,
      surname: process.env.SURNAME,
      vercelBypass: process.env.VERCEL_AUTOMATION_BYPASS_SECRET,
    },
    supportFile: 'cypress/support/e2e.ts',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    setupNodeEvents() {},
  },
});