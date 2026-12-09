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

## Production data and backups (schema v2)

- Catalogue is database-backed via the public Worker's service binding. Only published public metadata and approved photos are returned. Prices, inventory quantities, supplier invoices and contacts never cross the public boundary. The original 55 public enquiry items were seeded; inventory is not seeded.
- Upload actual photographs through **Catalogue**. The browser converts JPEG/PNG/WebP to a small WebP, strips original metadata, and stores it along with the catalogue record. Draft/hidden products are excluded from the public API including their photos.
- Use **Inventory > Opening stock** and **Accounts > Opening balance** once per item/account after physically reconciling the actual store. These do not count as purchases or sales and are not silently seeded. Corrections and posted payments have duplicate submission safeguards.
- In **Backup**, choose a separate strong passphrase (minimum 12 characters), download the encrypted AES-256-GCM backup and store it away from the Cloudflare account. Keep the passphrase independently in a password manager. Do not put the backup or passphrase in GitHub or chat.
- To periodically verify an encrypted backup, run `node verify-backup-cli.mjs <backup-file>` in an interactive terminal. This decrypts in memory and restores into a NEW isolated in-memory SQLite database, verifies its foreign keys, stock/movement reconciliation, bill totals, and SQL integrity. It does not modify or restore production. For a real incident first verify the backup and point-in-time recovery bookmark, export a current snapshot, and plan a separate controlled restore; never overwrite production blindly.
- D1 Time Travel remains automatic (retention depends on plan). The independent backup download must be collected regularly; automated off-account backup scheduling is not configured. Extremely large databases may need Cloudflare's native export rather than the browser snapshot.
