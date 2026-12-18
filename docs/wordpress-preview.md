# WordPress previews

The preview bridge uses the WordPress admin session to authorize a preview launch. A signed ticket is posted to Next.js and expires after 60 seconds. Draft content is fetched server-to-server with a WordPress Application Password; neither credential is sent to the browser.

## 1. Create a WordPress Application Password

In WordPress, open **Users → Profile → Application Passwords**, create one for the administrator account, and copy it when WordPress displays it. The account must be able to read drafts for both Pages and the `work` post type.

## 2. Configure Next.js

Add these server-only variables to `.env.local` for local development and to the production hosting environment for deployment:

```dotenv
PREVIEW_SHARED_SECRET=replace-with-a-random-secret
WORDPRESS_PREVIEW_USERNAME=wordpress-admin-login
WORDPRESS_PREVIEW_APP_PASSWORD=wordpress-application-password
```

Generate a secret with `openssl rand -hex 32`. Do not prefix these variables with `NEXT_PUBLIC_` or commit their values.

## 3. Install the WordPress bridge

Copy `wordpress/preview-bridge.php` into `wp-content/plugins/preview-bridge/preview-bridge.php`, then activate **Preview Bridge** in WordPress.

Add these constants to `wp-config.php`, above the “stop editing” line. Use the same random secret as `PREVIEW_SHARED_SECRET`. Set the URL to the local Next server while testing, then to the deployed site in production.

```php
define('PORTFOLIO_PREVIEW_SECRET', 'same-random-secret-as-next');
define('PORTFOLIO_PREVIEW_NEXT_URL', 'http://localhost:3000/api/preview');
```

## 4. Test

Restart the Next.js server after changing `.env.local`. In WordPress, edit a draft Page or Work and click **Preview**. WordPress checks the logged-in user, admin capability, edit permission, and a nonce before posting a signed 60-second ticket to Next.js.

If GraphQL rejects the draft query, verify that WPGraphQL accepts Application Password authentication on your WordPress installation and that the configured account can read that post type's drafts. Never put the Application Password or shared signing secret in a public environment variable or in a URL.