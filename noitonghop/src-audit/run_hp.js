const fs=require('fs'),vm=require('vm');const sb={console};vm.createContext(sb);
vm.runInContext(fs.readFileSync('/tmp/data.js','utf8')+'\n'+fs.readFileSync(__dirname+'/hp_scenarios.js','utf8')+';globalThis.__S=HPS;globalThis.__I=HPINV;globalThis.__R=RENALX;',sb);
const R=sb.__R;let n=0,p=0,iv=0,cf=0;
for(const s of sb.__S){const o=R.HP.engine(JSON.parse(JSON.stringify(s.inp)));let ok=true;
 for(const [l,f] of s.checks){n++;let r=false;try{r=!!f(o)}catch(e){console.log('E',e.message)}if(r)p++;else{ok=false;console.log('FAIL',s.name,'|',l,'|',o.status,o.regs.map(x=>x.id+':'+x.st).join(' '));}}
 if(o.status==='ok')for(const [l,f] of sb.__I){let r=false;try{r=!!f(o)}catch(e){console.log('E',e.message)}if(!r){iv++;ok=false;console.log('VI PHẠM',s.name,'|',l);}}
 if(!ok)cf++;}
console.log(sb.__S.length+' ca · '+p+'/'+n+' điểm · '+sb.__I.length+' bất biến → vi phạm '+iv+' · ca FAIL '+cf);
