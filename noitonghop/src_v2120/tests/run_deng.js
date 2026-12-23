/* Kiểm công cụ dịch Dengue người lớn */
const fs=require('fs');const CALCS={};const fmt=(v,d=0)=>Number(v).toLocaleString('vi-VN',{maximumFractionDigits:d,minimumFractionDigits:d});const SEL=(k,l,o)=>({k,l,t:'sel',o});
new Function('CALCS','fmt','SEL',fs.readFileSync(__dirname+'/../calc7.js','utf8'))(CALCS,fmt,SEL);const f=CALCS.dengfl.run;let n=0,p=0;const F=[];const ok=(c,m)=>{n++;c?p++:F.push(m)};
let r=f({wt:60,h:170,age:28,sex:0,st:'s'});ok(r.big==='60,0 kg'&&/900 mL\/giờ/.test(r.txt)&&/90 mL\/giờ/.test(r.txt),'sốc 60 kg');
r=f({wt:60,h:170,age:28,sex:0,st:'w'});ok(/360 mL\/giờ/.test(r.txt)&&/180 mL/.test(r.txt),'cảnh báo');
r=f({wt:75,h:155,age:64,sex:1,st:'ss'});ok(r.big==='58,7 kg'&&/881 mL truyền nhanh/.test(r.txt)&&r.warn.some(x=>/60 tuổi/.test(x)),'béo phì');
for(const st of ['w','s','ss']){r=f({wt:60,h:170,age:50,sex:0,st,risk:true});ok(!/mL\/kg\/giờ\)/.test(r.txt)&&!/900/.test(r.txt)&&/300 mL/.test(r.txt),'nguy cơ '+st+' phải chặn tốc độ chuẩn');}
console.log('Dịch Dengue: '+p+'/'+n+' đạt');if(F.length){console.log(F);process.exit(1)}
