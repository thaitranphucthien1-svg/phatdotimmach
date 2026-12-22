/* chạy bất biến an toàn (định nghĩa trong renal_scenarios.js) trên mọi tình huống CKD */
const fs=require('fs'),vm=require('vm');const sb={console};vm.createContext(sb);
vm.runInContext(fs.readFileSync('/tmp/data.js','utf8')+'\n'+fs.readFileSync(__dirname+'/renal_scenarios.js','utf8')+';globalThis.__S=SCN;globalThis.__R=RENALX;globalThis.__I=INV;',sb);
const R=sb.__R;let bad=0,n=0;
for(const s of sb.__S){if(s.e!=='ck')continue;const o=R.ckdEngine(Object.assign({dur:'y',cm:[],med:[],v:{}},JSON.parse(JSON.stringify(s.inp))));if(o.status!=='ok')continue;n++;
 for(const [d,f] of sb.__I){let ok=false;try{ok=f(o)}catch(e){}if(!ok){bad++;console.log('VI PHẠM',s.name,'|',d);}}}
console.log('Bất biến',sb.__I.length,'× '+n+' tình huống CKD có phác đồ → vi phạm:',bad);
