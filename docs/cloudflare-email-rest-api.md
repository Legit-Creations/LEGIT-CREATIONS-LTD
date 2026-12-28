# Cloudflare Email Sending REST API (isolated test)

This integration calls Cloudflare's Email Sending REST API from a Node.js
server-side route. It does not require a Workers email binding and does not
change the production Resend integrations.

## Environment variables

Configure these as server-only environment variables in the Vercel **Preview**
environment for the preview deployment:

- `CLOUDFLARE_API_TOKEN`: a newly rotated Cloudflare API token with
  **Email Sending: Write** permission. Never reuse a token exposed in chat.
- `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account ID.
- `CLOUDFLARE_EMAIL_TEST_SECRET`: a separate long random secret used to protect
  the test endpoint. Do not use the Cloudflare API token for this value.
- `CLOUDFLARE_EMAIL_TEST_RECIPIENT`: one recipient address that is verified
  and authorized for testing in Cloudflare Email Sending.

Do not add any of these values to source control or expose them with a
`NEXT_PUBLIC_` prefix.

## Run a controlled test

After the branch has a Vercel Preview deployment and the four variables are
configured in the Preview environment, send a POST request to:

`/api/cloudflare-email-test`

Include the header:

`x-lgc-email-test-key: <CLOUDFLARE_EMAIL_TEST_SECRET>`

The route has no recipient input: it can send only to the single server-configured
test recipient. It also checks the request origin when an Origin header is present.
A successful API response means Cloudflare accepted the request; inspect the
recipient status and Cloudflare Email Sending activity log for final delivery.

## Production boundaries

- `/api/contact` remains on Resend.
- `/api/newsletter/subscribe` remains on Resend and Neon.
- No Cloudflare Worker binding is used by this implementation.
- Do not configure these secrets in Vercel Production until the test is reviewed
  and a separate production change is approved.
