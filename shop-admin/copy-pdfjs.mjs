import {mkdirSync,copyFileSync} from 'node:fs';
mkdirSync('public/pdfjs',{recursive:true});for(const name of ['pdf.min.mjs','pdf.worker.min.mjs'])copyFileSync('node_modules/pdfjs-dist/build/'+name,'public/pdfjs/'+name);
