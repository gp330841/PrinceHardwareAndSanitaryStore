PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS products (id TEXT PRIMARY KEY, sku TEXT NOT NULL UNIQUE, name TEXT NOT NULL, hindi TEXT NOT NULL DEFAULT '', brand TEXT NOT NULL DEFAULT '', size TEXT NOT NULL DEFAULT '', category TEXT NOT NULL, unit TEXT NOT NULL, stock INTEGER NOT NULL DEFAULT 0 CHECK(stock>=0), cost INTEGER NOT NULL DEFAULT 0 CHECK(cost>=0), selling INTEGER NOT NULL DEFAULT 0 CHECK(selling>=0), threshold INTEGER NOT NULL DEFAULT 0 CHECK(threshold>=0));
CREATE TABLE IF NOT EXISTS contacts (id TEXT PRIMARY KEY, kind TEXT NOT NULL CHECK(kind IN ('customer','supplier')), name TEXT NOT NULL, phone TEXT NOT NULL DEFAULT '', UNIQUE(kind,name));
CREATE TABLE IF NOT EXISTS documents (id TEXT PRIMARY KEY, kind TEXT NOT NULL CHECK(kind IN ('sale','purchase')), contact_id TEXT REFERENCES contacts(id), ref TEXT NOT NULL, day TEXT NOT NULL, paid INTEGER NOT NULL CHECK(paid>=0), total INTEGER NOT NULL CHECK(total>=paid), UNIQUE(kind,contact_id,ref));
CREATE TABLE IF NOT EXISTS lines (id INTEGER PRIMARY KEY, document_id TEXT NOT NULL REFERENCES documents(id), product_id TEXT NOT NULL REFERENCES products(id), qty INTEGER NOT NULL CHECK(qty>0), rate INTEGER NOT NULL CHECK(rate>=0), cost_snapshot INTEGER NOT NULL CHECK(cost_snapshot>=0), amount INTEGER NOT NULL CHECK(amount>=0));
CREATE TABLE IF NOT EXISTS movements (id INTEGER PRIMARY KEY, product_id TEXT NOT NULL REFERENCES products(id), document_id TEXT REFERENCES documents(id), day TEXT NOT NULL, qty INTEGER NOT NULL CHECK(qty<>0), reason TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS payments (id TEXT PRIMARY KEY, contact_id TEXT NOT NULL REFERENCES contacts(id), day TEXT NOT NULL, amount INTEGER NOT NULL CHECK(amount>0), method TEXT NOT NULL, note TEXT NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS login_attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, window INTEGER NOT NULL);
CREATE TRIGGER IF NOT EXISTS apply_movement AFTER INSERT ON movements BEGIN UPDATE products SET stock=stock+NEW.qty WHERE id=NEW.product_id; END;
CREATE TRIGGER IF NOT EXISTS apply_line AFTER INSERT ON lines BEGIN
 INSERT INTO movements(product_id,document_id,day,qty,reason) SELECT NEW.product_id,NEW.document_id,day,CASE kind WHEN 'purchase' THEN NEW.qty ELSE -NEW.qty END,kind FROM documents WHERE id=NEW.document_id;
 UPDATE products SET cost=CAST(ROUND(((stock-NEW.qty)*cost+NEW.qty*NEW.rate)*1.0/stock) AS INTEGER) WHERE id=NEW.product_id AND (SELECT kind FROM documents WHERE id=NEW.document_id)='purchase';
END;
CREATE VIEW IF NOT EXISTS balances AS SELECT c.id,c.kind,c.name,c.phone,COALESCE((SELECT SUM(total-paid) FROM documents d WHERE d.contact_id=c.id),0)-COALESCE((SELECT SUM(amount) FROM payments p WHERE p.contact_id=c.id),0) AS balance FROM contacts c;
