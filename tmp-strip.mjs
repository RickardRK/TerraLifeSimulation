import { stripTypeScriptTypes } from 'node:module';
import { readFileSync } from 'node:fs';
try { stripTypeScriptTypes(readFileSync('src/ui/app.ts','utf8'), {mode:'strip'}); console.log('ok'); } catch(e) { console.log(e.stack); }