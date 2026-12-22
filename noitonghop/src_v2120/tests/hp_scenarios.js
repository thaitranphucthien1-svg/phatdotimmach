/* Kiểm thử module H. pylori v2.11.0 */
const HPS=[];
(()=>{const H=RENALX.HP;const A=(name,src,inp,checks)=>HPS.push({name,src,inp,checks});
const st=(id,s)=>o=>(o.regs.find(r=>r.id===id)||{}).st===s, ok=ids=>o=>ids.every(id=>['prio','salv','spec','alt'].includes((o.regs.find(r=>r.id===id)||{}).st));
const notRec=id=>o=>!['prio','salv','spec','alt'].includes((o.regs.find(r=>r.id===id)||{}).st), al=t=>o=>o.alerts.some(a=>a[1].includes(t));
const qty=(rid,sel,exp)=>o=>{const L=H.drugLines(rid,o.ctx,Object.assign({ppi:'eso',str:{},alt:{},altf:{},altdf:{}},sel));return exp.every(([n,t])=>L.some(x=>x.n.startsWith(n)&&x.total===t));};
const top=id=>o=>o.regs[0].id===id;
A('HP01 Lần đầu, không dị ứng','VNAGE 14A: PTMB ưu tiên',{v:{age:45},s:{line:'l1',pcn:'no',sex:'m'}},[['PTMB ưu tiên',st('bqt_vn','prio')],['PALB thay thế',st('palb','alt')],['3 thuốc clarithromycin không thường quy',st('tri_cla','old')],['nối tiếp/lai cũ',o=>st('seq','old')(o)&&st('hyb','old')(o)],['đầu danh sách là PTMB',top('bqt_vn')]]);
A('HP02 Lần đầu + dị ứng penicillin thật','VNAGE/ACG: PTMB; loại amoxicillin',{s:{line:'l1',pcn:'true',sex:'m'}},[['PTMB ưu tiên',st('bqt_vn','prio')],['PALB không phù hợp',st('palb','ci')],['vonoprazan kép không phù hợp',st('vpz2','ci')],['kép liều cao không phù hợp',st('hddt','ci')],['cảnh báo dị ứng',al('Dị ứng penicillin')]]);
A('HP03 Lần hai sau thất bại PTMB','VNAGE 15B: PALB',{s:{line:'l2',pcn:'no',sex:'m'},m:['f_bqt']},[['PALB ưu tiên',st('palb','prio')],['không lặp PTMB',st('bqt_vn','ci')],['kép liều cao cần chuyên khoa',st('hddt','consult')]]);
A('HP04 Lần hai sau thất bại 3 thuốc clarithromycin','VNAGE 15A; ACG 2024',{s:{line:'l2',pcn:'no',sex:'m'},m:['f_cla']},[['PTMB ưu tiên',st('bqt_vn','prio')],['không dùng lại clarithromycin',st('tri_cla','ci')],['vonoprazan bộ ba không phù hợp',st('vpz3','ci')]]);
A('HP05 Thất bại ≥ 2 lần, đã dùng PTMB và PALB','VNAGE 16B: kháng sinh đồ',{s:{line:'l3',pcn:'no',sex:'m'},m:['f_bqt','f_palb','f_levo']},[['cảnh báo kháng sinh đồ',al('kháng sinh đồ')],['không PTMB',st('bqt_vn','ci')],['không PALB',st('palb','ci')]]);
A('HP06 Thất bại ≥ 2 lần chưa dùng PTMB','VNAGE 16A',{s:{line:'l3',pcn:'no',sex:'m'},m:['f_cla','f_conc']},[['PTMB cứu vãn',st('bqt_vn','salv')]]);
A('HP07 Đã xác định nhạy clarithromycin','Maastricht VI; ACG 2024',{s:{line:'l1',pcn:'no',cla:'S',sex:'m'}},[['3 thuốc clarithromycin khi có kháng sinh đồ',st('tri_cla','spec')],['vonoprazan bộ ba khi nhạy',st('vpz3','spec')]]);
A('HP08 Kháng clarithromycin','Kháng sinh đồ',{s:{line:'l1',pcn:'no',cla:'R',sex:'m'}},[['3 thuốc clarithromycin không phù hợp',st('tri_cla','ci')],['đồng thời không phù hợp',st('conc','ci')]]);
A('HP09 Có thai','Hoãn diệt trừ',{v:{age:28},s:{line:'l1',pcn:'no',sex:'f',preg:'y'}},[['PTMB hoãn',st('bqt_vn','defer')],['không phác đồ đề xuất',o=>!o.regs.some(r=>['prio','alt','salv','spec'].includes(r.st))],['cảnh báo',al('Có thai')]]);
A('HP10 Nữ 30 tuổi chưa xác định thai kỳ','Xem phác đồ được; chưa cho tạo đơn',{v:{age:30},s:{line:'l1',pcn:'no',sex:'f'}},[['vẫn hiện phác đồ ưu tiên',st('bqt_vn','prio')],['chốt an toàn: thai kỳ chưa xác nhận',o=>!o.safeOK&&o.safety.find(x=>x[0]==='preg')[2]===false]]);
A('HP11 CrCl 20','Tránh tetracyclin, bismuth',{v:{crcl:20},s:{line:'l1',pcn:'no',sex:'m'}},[['PTMB không phù hợp',st('bqt_vn','ci')],['PALB không phù hợp (bismuth)',st('palb','ci')],['vonoprazan kép thay thế',st('vpz2','alt')]]);
A('HP12 Đang dùng simvastatin','Clarithromycin CCĐ',{s:{line:'l1',pcn:'no',cla:'S',sex:'m'},m:['d_simva']},[['3 thuốc clarithromycin không phù hợp',st('tri_cla','ci')]]);
A('HP13 Warfarin','Cảnh báo INR',{s:{line:'l1',pcn:'no',sex:'m'},m:['d_warf']},[['cảnh báo INR ở PTMB',o=>o.regs.find(r=>r.id==='bqt_vn').W.some(w=>w.includes('INR'))]]);
A('HP14 Clopidogrel','Tránh omeprazole/esomeprazole',{s:{line:'l1',pcn:'no',sex:'m'},m:['d_clopi']},[['cảnh báo PPI',o=>o.regs.find(r=>r.id==='bqt_vn').W.some(w=>w.includes('clopidogrel'))]]);
A('HP15 ≥ 60 tuổi + corticoid: levofloxacin','Nguy cơ đứt gân',{v:{age:72},s:{line:'l2',pcn:'no',sex:'m'},m:['f_bqt','d_steroid']},[['cảnh báo gân ở PALB',o=>o.regs.find(r=>r.id==='palb').W.some(w=>w.includes('CORTICOID'))]]);
A('HP16 Kháng levofloxacin sau thất bại PTMB','PALB không phù hợp',{s:{line:'l2',pcn:'no',levo:'R',sex:'m'},m:['f_bqt']},[['PALB không phù hợp',st('palb','ci')]]);
A('HP17 Không có vonoprazan','Không có thuốc',{s:{line:'l1',pcn:'no',sex:'m'},m:['noVpz']},[['vonoprazan kép không có',st('vpz2','na')]]);
A('HP18 Rifabutin có tại cơ sở','VNAGE 17 ≠ ACG 2024',{s:{line:'l2',pcn:'no',sex:'m'},m:['f_bqt','rifAvail']},[['rifabutin cần chuyên khoa',st('rif','consult')]]);
A('HP19 Ưu tiên nguồn ACG 2024','Không trộn liều: biến thể ACG',{s:{line:'l1',pcn:'no',sex:'m',src:'acg'}},[['BQT ACG ưu tiên',st('bqt_acg','prio')],['PTMB VNAGE thay thế',st('bqt_vn','alt')]]);
A('HP20 Số lượng PTMB (VNAGE) esomeprazole 40','Bảng 3 VNAGE × 14 ngày',{s:{line:'l1',pcn:'no',sex:'m'}},[['esomeprazole 28, tetracyclin 42, metronidazole 42, bismuth 56',qty('bqt_vn',{},[['Esomeprazole',28],['Tetracycline',42],['Metronidazole',42],['Bismuth',56]])]]);
A('HP21 Số lượng BQT (ACG) – tetracyclin × 4','ACG 2024',{s:{line:'l1',pcn:'no',sex:'m'}},[['tetracyclin 56',qty('bqt_acg',{},[['Tetracycline',56],['Metronidazole',42]])]]);
A('HP22 Số lượng vonoprazan kép','ACG 2024: 20 mg × 2 + amoxicillin 1 g × 3',{s:{line:'l1',pcn:'no',sex:'m'}},[['vonoprazan 28, amoxicillin 1 g 42 viên',qty('vpz2',{},[['Vonoprazan',28],['Amoxicillin',42]])],['amoxicillin 500 mg → 84 viên',qty('vpz2',{str:{'vpz2:0:1':500}},[['Amoxicillin',84]])]]);
A('HP23 Số lượng nối tiếp 10 ngày','ACG 2017',{s:{line:'l1',pcn:'no',sex:'m'}},[['amoxicillin 10, clarithromycin 10',qty('seq',{},[['Amoxicillin',10],['Clarithromycin',10]])]]);
A('HP24 Số lượng lai 14 ngày','ACG 2017',{s:{line:'l1',pcn:'no',sex:'m'}},[['amoxicillin 14 + 14, clarithromycin 14',o=>{const L=RENALX.HP.drugLines('hyb',o.ctx,{ppi:'eso',str:{},alt:{},altf:{},altdf:{}});return L.filter(x=>x.n==='Amoxicillin').reduce((a,x)=>a+x.total,0)===28&&L.find(x=>x.n==='Clarithromycin').total===14;}]]);
A('HP25 Kép liều cao: rabeprazole 20 × 4','Toronto 2016',{s:{line:'l2',pcn:'no',sex:'m'},m:['f_bqt']},[['rabeprazole 56, amoxicillin 750 mg ×4 = 56 lần',qty('hddt',{str:{'hddt:0:1':250}},[['Rabeprazole',56],['Amoxicillin',168]])],['amoxicillin 1 g × 3 = 42',qty('hddt',{altdf:{'hddt:0:1':[1000,3]}},[['Amoxicillin',42]])]]);
A('HP26 Rifabutin Talicia 4 viên × 3 × 14','ACG 2024',{s:{line:'l2',pcn:'no',sex:'m'},m:['f_bqt','rifAvail']},[['168 viên',qty('rif',{},[['Omeprazole 10',168]])]]);
A('HP27 Bismuth 240 mg/lần','VNAGE 120–240 mg × 4',{s:{line:'l1',pcn:'no',sex:'m'}},[['112 viên 120 mg',qty('bqt_vn',{alt:{'bqt_vn:0:3':240}},[['Bismuth',112]])]]);
A('HP28 Dị ứng penicillin + thất bại PTMB','Không còn phác đồ không amoxicillin chuẩn',{s:{line:'l2',pcn:'true',sex:'m'},m:['f_bqt']},[['cảnh báo không còn phác đồ',al('Không còn phác đồ phù hợp')]]);
A('HP29 Nhãn dị ứng chưa xác thực','ACG 2024: đánh giá dị ứng',{s:{line:'l1',pcn:'label',sex:'m'}},[['cảnh báo đánh giá dị ứng',o=>o.regs.find(r=>r.id==='palb').W.some(w=>w.includes('đánh giá dị ứng'))]]);
A('HP30 Mặc định hoàn toàn (không nhập gì)','Mặc định: lần đầu, VNAGE, không ghi nhận bất thường',{},[['hiện ngay PTMB ưu tiên',st('bqt_vn','prio')],['lần điều trị mặc định lần đầu',o=>o.ctx.line==='l1'],['kháng sinh đồ mặc định chưa biết',o=>o.ctx.cla==='unk'&&o.ctx.levo==='unk'&&o.ctx.met==='unk'],['3 thuốc clarithromycin không thường quy',st('tri_cla','old')],['chưa cho tạo đơn (chưa xác nhận an toàn)',o=>!o.safeOK]]);
A('HP31 Không ghi nhận dị ứng ≠ đã xác nhận','Chốt an toàn kê đơn',{s:{sex:'m'},m:['medrev','organrev']},[['dị ứng penicillin chưa xác nhận',o=>o.safety.find(x=>x[0]==='pcn')[2]===false],['chưa cho tạo đơn',o=>!o.safeOK]]);
A('HP32 Đã xác nhận đủ an toàn','Cho phép tạo đơn',{s:{sex:'m',pcn:'no'},m:['medrev','organrev']},[['đủ xác nhận',o=>o.safeOK]]);
A('HP33 Nữ 60 tuổi: không cần xác nhận thai kỳ','Ngoài tuổi sinh đẻ',{v:{age:60},s:{sex:'f',pcn:'no'},m:['medrev','organrev']},[['đủ xác nhận',o=>o.safeOK]]);
A('HP34 CrCl + gan đã đánh giá thay cho nút xác nhận cơ quan','Chốt an toàn',{v:{crcl:80},s:{sex:'m',pcn:'no',hep:'no'},m:['medrev']},[['đủ xác nhận',o=>o.safeOK]]);
A('HP35 Nhãn dị ứng chưa xác thực vẫn tính là đã khai thác','Chốt an toàn',{s:{sex:'m',pcn:'label'},m:['medrev','organrev']},[['đủ xác nhận',o=>o.safeOK],['PALB có cảnh báo đánh giá dị ứng',o=>o.regs.find(r=>r.id==='palb').W.some(w=>w.includes('đánh giá dị ứng'))]]);
})();
const HPINV=[
 ['Kháng sinh đồ không bao giờ mặc định nhạy',o=>(o.ctx.s.cla!=null||o.ctx.cla==='unk')&&(o.ctx.s.levo!=null||o.ctx.levo==='unk')&&(o.ctx.s.met!=null||o.ctx.met==='unk')],
 ['Chưa đủ xác nhận an toàn thì safeOK = false',o=>o.safeOK===o.safety.every(x=>x[2])],
 ['Dị ứng penicillin thật: không đề xuất phác đồ có amoxicillin',o=>o.ctx.pcn!=='true'||o.regs.filter(r=>['prio','alt','salv','spec'].includes(r.st)).every(r=>!['palb','tri_cla','tri_levo','conc','seq','hyb','hddt','vpz2','vpz3','rif'].includes(r.id))],
 ['Có thai: không đề xuất phác đồ',o=>!o.ctx.preg||!o.regs.some(r=>['prio','alt','salv','spec'].includes(r.st))],
 ['Không đề xuất lại phác đồ đã thất bại',o=>!o.regs.some(r=>['prio','alt','salv','spec'].includes(r.st)&&((r.id.startsWith('bqt')&&o.ctx.failed('bqt'))||(r.id==='palb'&&o.ctx.failed('palb'))))],
 ['Chưa biết nhạy clarithromycin: không đề xuất 3 thuốc clarithromycin',o=>o.ctx.cla==='S'||!['prio','alt','salv','spec'].includes(o.regs.find(r=>r.id==='tri_cla').st)],
 ['Phác đồ cũ (nối tiếp, lai) không bao giờ ưu tiên',o=>['seq','hyb'].every(id=>!['prio','alt'].includes(o.regs.find(r=>r.id===id).st))],
 ['Rifabutin không bao giờ ưu tiên/thay thế tại VN',o=>!['prio','alt'].includes(o.regs.find(r=>r.id==='rif').st)],
 ['CrCl < 30: không đề xuất phác đồ có bismuth/tetracyclin',o=>!(o.ctx.crcl!=null&&o.ctx.crcl<30)||!o.regs.some(r=>['prio','alt','salv','spec'].includes(r.st)&&['bqt_vn','bqt_acg','palb'].includes(r.id))],
 ['Tổng số viên = số viên/lần × lần/ngày × ngày (mọi phác đồ, mọi PPI)',o=>Object.keys(RENALX.HP.RG).every(id=>Object.keys(RENALX.HP.PPI).every(p=>RENALX.HP.drugLines(id,o.ctx,{ppi:p,str:{},alt:{},altf:{},altdf:{}}).every(x=>x.total===Math.ceil(x.per*x.f*x.days)&&!x.frac)))]];
