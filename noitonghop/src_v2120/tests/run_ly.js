/* Chạy bộ test 6 phân hệ: in Input – Mong đợi – Thực tế – PASS/FAIL */
const fs=require('fs'),vm=require('vm');const sb={console};vm.createContext(sb);
vm.runInContext(fs.readFileSync('/tmp/data.js','utf8')+'\n'+fs.readFileSync(__dirname+'/ly_scenarios.js','utf8')+';globalThis.__S=LYS;globalThis.__I=LYINV;globalThis.__R=RENALX;',sb);
const R=sb.__R,verbose=process.argv.includes('-v');let n=0,p=0,iv=0,cases=0,cf=0;const rows=[];
for(const s of sb.__S){cases++;let o;try{o=R.LY[s.m](JSON.parse(JSON.stringify(s.inp)));}catch(e){console.log('LỖI',s.name,e.message);cf++;continue;}
 let ok=true;for(const [lab,f] of s.checks){n++;let r=false;try{r=!!f(o)}catch(e){r=false}if(r)p++;else{ok=false;console.log('FAIL',s.name,'|',lab,'| thực tế:',JSON.stringify(o.meds),o.status);}}
 if(o.status==='ok')for(const [lab,f] of sb.__I){let r=false;try{r=!!f(o)}catch(e){}if(!r){iv++;console.log('VI PHẠM BẤT BIẾN',s.name,'|',lab);ok=false;}}
 if(!ok)cf++;if(verbose)console.log((ok?'PASS':'FAIL'),s.name);}
console.log(cases+' ca · '+p+'/'+n+' điểm kiểm tra · '+sb.__I.length+' bất biến → vi phạm '+iv+' · ca FAIL: '+cf);
