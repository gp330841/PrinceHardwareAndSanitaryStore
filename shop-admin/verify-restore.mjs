import { DatabaseSync } from 'node:sqlite';
import { readFileSync, existsSync } from 'node:fs';
import { backupTables } from './durability.mjs';
export function verifyRestore(payload,filename=':memory:'){
 if(payload?.format!=='ph-business-backup'||payload.version!==2||!payload.tables||backupTables.some(t=>!Array.isArray(payload.tables[t])))throw Error('Unknown or incomplete backup');
 if(filename!==':memory:'&&existsSync(filename))throw Error('Refusing to overwrite an existing database file');
 const db=new DatabaseSync(filename);try{
 for(const migration of ['0001_init.sql','0002_durability.sql','0003_seed_catalogue.sql'].slice(0,2)) db.exec(readFileSync(new URL('./migrations/'+migration,import.meta.url),'utf8'));
 const triggers=db.prepare("SELECT name,sql FROM sqlite_master WHERE type='trigger'").all();db.exec('BEGIN');for(const trigger of triggers)db.exec('DROP TRIGGER '+trigger.name);
 for(const name of backupTables){const cols=db.prepare(`PRAGMA table_info(${name})`).all().map(r=>r.name);const insert=db.prepare(`INSERT INTO ${name}(${cols.join(',')}) VALUES (${cols.map(()=>'?').join(',')})`);for(const row of payload.tables[name]){if(!row||typeof row!=='object'||Object.keys(row).length!==cols.length||cols.some(c=>!(c in row)))throw Error('Invalid row schema: '+name);insert.run(...cols.map(c=>row[c]));}}
 for(const trigger of triggers)db.exec(trigger.sql);const fk=db.prepare('PRAGMA foreign_key_check').all();if(fk.length)throw Error('Foreign key check failed');const integrity=db.prepare('PRAGMA quick_check').get();if(integrity.quick_check!=='ok')throw Error('Integrity check failed');const badStock=db.prepare('SELECT COUNT(*) n FROM products p WHERE stock<>COALESCE((SELECT SUM(qty) FROM movements m WHERE m.product_id=p.id),0)').get().n;if(badStock)throw Error('Stock movement reconciliation failed');const badBills=db.prepare('SELECT COUNT(*) n FROM documents d WHERE total<>COALESCE((SELECT SUM(amount) FROM lines l WHERE l.document_id=d.id),0)').get().n;if(badBills)throw Error('Document total reconciliation failed');db.exec('COMMIT');return Object.fromEntries(backupTables.map(name=>[name,db.prepare(`SELECT COUNT(*) n FROM ${name}`).get().n]));
 }catch(e){try{db.exec('ROLLBACK');}catch{}throw e;}finally{db.close();}
}
