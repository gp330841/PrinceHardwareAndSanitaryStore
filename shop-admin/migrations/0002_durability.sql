-- Additive migration: existing business records and credentials are preserved.
CREATE TABLE IF NOT EXISTS catalogue_products (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, hindi TEXT NOT NULL DEFAULT '', keywords TEXT NOT NULL DEFAULT '',
 category TEXT NOT NULL CHECK(category IN ('pipes','sanitary','adhesives','tools','hardware','electrical','building')),
 brand TEXT NOT NULL DEFAULT '', sizes TEXT NOT NULL DEFAULT '[]' CHECK(json_valid(sizes)),
 unit TEXT NOT NULL, details TEXT NOT NULL, published INTEGER NOT NULL DEFAULT 0 CHECK(published IN (0,1)),
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS catalogue_photos (
 product_id TEXT PRIMARY KEY REFERENCES catalogue_products(id), image_base64 TEXT NOT NULL CHECK(length(image_base64)<=240000),
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS idempotency (id TEXT PRIMARY KEY, operation TEXT NOT NULL, fingerprint TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS opening_balances (
 contact_id TEXT PRIMARY KEY REFERENCES contacts(id), day TEXT NOT NULL, amount INTEGER NOT NULL CHECK(amount>=0), note TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_documents_contact ON documents(contact_id);
CREATE INDEX IF NOT EXISTS idx_documents_kind_day ON documents(kind,day);
CREATE INDEX IF NOT EXISTS idx_lines_document ON lines(document_id);
CREATE INDEX IF NOT EXISTS idx_lines_product ON lines(product_id);
CREATE INDEX IF NOT EXISTS idx_movements_product ON movements(product_id,id);
CREATE INDEX IF NOT EXISTS idx_payments_contact ON payments(contact_id);
CREATE INDEX IF NOT EXISTS idx_catalogue_published ON catalogue_products(published,category,name);
DROP VIEW IF EXISTS balances;
CREATE VIEW balances AS SELECT c.id,c.kind,c.name,c.phone,COALESCE((SELECT amount FROM opening_balances b WHERE b.contact_id=c.id),0)+COALESCE((SELECT SUM(total-paid) FROM documents d WHERE d.contact_id=c.id),0)-COALESCE((SELECT SUM(amount) FROM payments p WHERE p.contact_id=c.id),0) AS balance FROM contacts c;
CREATE TABLE IF NOT EXISTS opening_stock (product_id TEXT PRIMARY KEY REFERENCES products(id), day TEXT NOT NULL, qty INTEGER NOT NULL CHECK(qty>0), cost INTEGER NOT NULL CHECK(cost>=0), note TEXT NOT NULL DEFAULT '');
CREATE TRIGGER IF NOT EXISTS enforce_opening_stock BEFORE INSERT ON opening_stock BEGIN
 SELECT CASE WHEN EXISTS(SELECT 1 FROM movements WHERE product_id=NEW.product_id) OR (SELECT stock FROM products WHERE id=NEW.product_id)<>0 THEN RAISE(ABORT,'Opening stock already has movements') END;
END;
CREATE TRIGGER IF NOT EXISTS apply_opening_stock AFTER INSERT ON opening_stock BEGIN
 UPDATE products SET cost=NEW.cost WHERE id=NEW.product_id;
 INSERT INTO movements(product_id,day,qty,reason) VALUES(NEW.product_id,NEW.day,NEW.qty,'Opening stock');
END;
CREATE TRIGGER IF NOT EXISTS enforce_opening_balance BEFORE INSERT ON opening_balances BEGIN
 SELECT CASE WHEN EXISTS(SELECT 1 FROM documents WHERE contact_id=NEW.contact_id) OR EXISTS(SELECT 1 FROM payments WHERE contact_id=NEW.contact_id) THEN RAISE(ABORT,'Opening balance must precede transactions') END;
END;
