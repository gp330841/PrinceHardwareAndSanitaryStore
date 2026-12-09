# Prince Hardware Business Desk

Separate, private single-account Worker and D1 database. The public catalogue is still separate; no selling prices, purchase prices, quantities, invoices, or ledger details are included in its static assets. No live historical data is seeded.

## Run checks

- `npm ci` and `npm run build` copy the pinned PDF reader to the static asset directory.
- `npm test` runs authentication, invoice, weighted cost, stock, and khata tests using an in-memory database.
- `npx wrangler@4.172.1 d1 migrations apply princehardware-business --local` initializes an isolated local database.
- `npx wrangler@4.172.1 dev` serves the portal; it fails closed until `OWNER_ACCESS_HASH` is configured. Do not use the remote database for local testing.

## Production

The private portal is `princehardware-shop-admin`, separate from the public Worker. A randomly generated 192-bit owner access key is required. Only its SHA-256 digest is stored in the encrypted Worker secret; never commit the key/hash or paste the key into chat. Run `setup-owner.ps1` in an interactive PowerShell window once to generate the single account key, store it securely, and set the secret. Existing sessions remain valid until logout/expiry; a credential reset must revoke them. No signup or separate staff identities exist. Keep the key in a password manager; sharing one account does not support per-person audit attribution.

All monetary amounts use integer paise; quantities use thousandths of the chosen unit. Purchase and sale records, payments and stock movements are transactional. Initial stock and historical bills require reconciliation. Profit is estimated gross margin, not net profit or tax accounting. For an invoice with taxes/discounts, reconcile the actual invoice total and per-item effective rates before posting. Text PDFs can be imported locally; scanned images are manual entry. Missing or non-reconciling rows require review. Product photographs are not present in the available reference documents; do not use bill photographs as catalogue images.

Before real shop use, configure a backup and restore routine, reconcile opening stock and outstanding balances, and test mobile workflow with the owner.
