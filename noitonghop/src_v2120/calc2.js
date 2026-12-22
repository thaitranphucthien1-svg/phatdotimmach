/* Công cụ tính bổ sung: Light, Polymyxin, Vancomycin AUC */
const COL_T=[[90,360],[80,340],[70,300],[60,275],[50,245],[40,220],[30,195],[20,175],[10,160],[5,145],[0,130]];
Object.assign(CALCS,{
 light:{name:'Tiêu chuẩn Light (dịch thấm / dịch tiết)',src:'Light RW et al. Ann Intern Med 1972. BTS 2023: dùng Light khi chọc dò chẩn đoán; suy tim đã dùng lợi tiểu → chênh lệch albumin máu – dịch.',
  f:[{k:'pf',l:'Protein dịch (g/L)',t:'num',min:0,max:120},{k:'ps',l:'Protein máu (g/L)',t:'num',min:20,max:150},{k:'lf',l:'LDH dịch (U/L)',t:'num',min:0,max:50000},{k:'ls',l:'LDH máu (U/L)',t:'num',min:20,max:10000},{k:'uln',l:'Giới hạn trên bình thường LDH máu (U/L)',t:'num',min:100,max:1000},{k:'af',l:'Albumin dịch (g/L) – tùy chọn',t:'num',min:0,max:60},{k:'as',l:'Albumin máu (g/L) – tùy chọn',t:'num',min:5,max:60},{k:'diu',l:'Suy tim đang dùng lợi tiểu',t:'ck'}],req:['pf','ps','lf','ls','uln'],
  run(v){const r1=v.pf/v.ps,r2=v.lf/v.ls,r3=v.lf/v.uln,c=[r1>0.5,r2>0.6,r3>2/3],n=c.filter(Boolean).length,ex=n>0,w=[];
   let txt='Protein dịch/máu '+fmt(r1,2)+(c[0]?' (> 0,5)':'')+' · LDH dịch/máu '+fmt(r2,2)+(c[1]?' (> 0,6)':'')+' · LDH dịch/ULN '+fmt(r3,2)+(c[2]?' (> 2/3)':'')+'. Đạt '+n+'/3 tiêu chí.';
   let big=ex?'DỊCH TIẾT':'DỊCH THẤM',tone=ex?'caut':'prio';
   if(v.af!=null&&v.as!=null){const g=v.as-v.af;txt+=' Chênh lệch albumin máu – dịch '+fmt(g,1)+' g/L.';if(ex&&g>12){w.push('Chênh lệch albumin > 12 g/L: gợi ý thực chất là DỊCH THẤM (thường gặp khi dùng lợi tiểu).');big='DỊCH TIẾT theo Light – nghi dịch thấm thực chất';}}
   else if(ex&&v.diu&&n===1)w.push('Suy tim dùng lợi tiểu + chỉ đạt 1 tiêu chí: Light có thể phân loại nhầm – nhập albumin để tính chênh lệch.');
   if(ex)w.push('Tiếp tục: pH, glucose, tế bào, vi sinh, tế bào học, ADA theo bệnh cảnh.');return{big,lab:'Phân loại',tone,txt,warn:w}}},
 colis:{name:'Liều polymyxin (colistin – CMS / polymyxin B)',src:'International Consensus Guidelines on Polymyxins (Tsuji BT et al. Pharmacotherapy 2019). Quy đổi: 1 MIU CMS ≈ 33 mg CBA ≈ 80 mg CMS. Polymyxin B: 1 mg = 10.000 IU. CHỜ KIỂM DUYỆT – hội chẩn dược.',
  f:[{k:'dr',l:'Thuốc',t:'sel',o:[['','— chọn —'],['1','Colistin (CMS)'],['2','Polymyxin B']]},{k:'md',l:'Chức năng thận',t:'sel',o:[['','— chọn —'],['1','Ổn định – dùng CrCl'],['2','Lọc máu ngắt quãng'],['3','CRRT'],['4','Tổn thương thận cấp (creatinin đang thay đổi)']]},{k:'cl',l:'CrCl Cockcroft-Gault (mL/phút)',t:'num',min:0,max:250},{k:'wt',l:'Cân nặng thực (kg) – polymyxin B',t:'num',min:20,max:250}],req:['dr','md'],
  run(v){const w=['Độc thận: creatinin hằng ngày; độc thần kinh: dị cảm, yếu cơ, suy hô hấp.','Không dùng polymyxin đơn độc cho nhiễm khuẩn nặng nếu có lựa chọn tốt hơn.'];
   if(v.dr===2){if(v.wt==null)return{miss:['wt']};const ld1=2*v.wt,ld2=2.5*v.wt,m1=1.25*v.wt,m2=1.5*v.wt;
    return{big:fmt(ld1,0)+'–'+fmt(ld2,0)+' mg',lab:'Liều nạp polymyxin B (2–2,5 mg/kg)',big2:fmt(m1,0)+'–'+fmt(m2,0)+' mg mỗi 12 giờ',lab2:'Duy trì (1,25–1,5 mg/kg/lần)',tone:'caut',
     txt:'= nạp '+fmt(ld1*1e4,0)+'–'+fmt(ld2*1e4,0)+' IU; duy trì '+fmt(m1*1e4,0)+'–'+fmt(m2*1e4,0)+' IU mỗi 12 giờ. Truyền 1 giờ. Đồng thuận 2019: KHÔNG chỉnh theo chức năng thận (kể cả lọc máu, CRRT).',warn:w}}
   const L='Nạp 300 mg CBA (≈ 9 MIU) truyền 0,5–1 giờ; duy trì bắt đầu sau 12–24 giờ.';
   if(v.md===3)return{big:'440 mg CBA/ngày',lab:'Duy trì colistin – CRRT (chia mỗi 12 giờ)',big2:'≈ '+fmt(440/33,1)+' MIU/ngày',lab2:'Quy đổi',tone:'caut',txt:L+' Liều CRRT phụ thuộc cường độ lọc – đối chiếu đồng thuận 2019 và hội chẩn dược.',warn:w.concat(['Giá trị CRRT chờ kiểm duyệt.'])};
   if(v.md===2)return{big:'130 mg CBA/ngày',lab:'Duy trì colistin – lọc máu ngắt quãng (ngày không lọc)',big2:'≈ '+fmt(130/33,1)+' MIU/ngày',lab2:'Quy đổi',tone:'caut',txt:L+' Ngày lọc máu: cần liều bổ sung sau lọc theo đồng thuận 2019 – hội chẩn dược.',warn:w.concat(['Liều bổ sung ngày lọc chưa đưa số – đối chiếu nguồn.'])};
   if(v.cl==null)return{miss:['cl']};
   const row=COL_T.find(r=>v.cl>=r[0]),mg=row[1],miu=mg/33;
   if(v.md===4)w.unshift('Tổn thương thận cấp: CrCl ước tính không tin cậy – không giảm liều nạp; đánh giá lại liều duy trì hằng ngày.');
   return{big:mg+' mg CBA/ngày',lab:'Duy trì colistin (chia 2 lần, mỗi 12 giờ)',big2:fmt(mg/2,0)+' mg CBA ≈ '+fmt(miu/2,2)+' MIU mỗi 12 giờ',lab2:'Mỗi liều',tone:'caut',txt:L+' Tổng '+fmt(miu,1)+' MIU/ngày ≈ '+fmt(mg*80/33,0)+' mg CMS/ngày. Bảng CrCl theo đồng thuận 2019.',warn:w}}},
 vauc:{name:'Vancomycin AUC₂₄ (2 nồng độ – Sawchuk-Zaske)',src:'Rybak MJ et al. AJHP 2020: mục tiêu AUC₂₄/MIC 400–600 (MIC 1) cho MRSA nặng. Chỉ dùng ở trạng thái ổn định, 2 mẫu cùng một khoảng liều sau khi truyền xong.',
  f:[{k:'dose',l:'Liều mỗi lần (mg)',t:'num',min:250,max:4000},{k:'tau',l:'Khoảng liều (giờ)',t:'num',min:6,max:48},{k:'ti',l:'Thời gian truyền (giờ)',t:'num',min:0.5,max:4},{k:'c1',l:'Nồng độ 1 – sau truyền (mg/L)',t:'num',min:1,max:100},{k:'t1',l:'Thời điểm mẫu 1 tính từ KẾT THÚC truyền (giờ)',t:'num',min:0,max:24},{k:'c2',l:'Nồng độ 2 (mg/L)',t:'num',min:0.5,max:100},{k:'t2',l:'Thời điểm mẫu 2 tính từ kết thúc truyền (giờ)',t:'num',min:0.5,max:48},{k:'tg',l:'AUC mục tiêu',t:'num',min:400,max:600}],req:['dose','tau','ti','c1','t1','c2','t2'],
  run(v){if(!(v.c1>v.c2)||!(v.t2>v.t1))return{big:'—',lab:'Dữ liệu không phù hợp',tone:'dang',txt:'Cần nồng độ 1 > nồng độ 2 và mẫu 2 lấy sau mẫu 1.'};
   if(v.t2>v.tau-v.ti)return{big:'—',lab:'Dữ liệu không phù hợp',tone:'dang',txt:'Mẫu 2 phải nằm trong cùng khoảng liều (trước liều kế tiếp).'};
   const ke=Math.log(v.c1/v.c2)/(v.t2-v.t1),cmax=v.c1*Math.exp(ke*v.t1),cmin=v.c2*Math.exp(-ke*(v.tau-v.ti-v.t2)),auc=(v.ti*(cmax+cmin)/2+(cmax-cmin)/ke)*24/v.tau,tg=v.tg||500,nd=v.dose*tg/auc,w=[];
   const tone=auc<400?'caut':auc>600?'dang':'prio';if(auc>600)w.push('AUC > 600: tăng nguy cơ độc thận – giảm liều.');if(auc<400)w.push('AUC < 400: có thể chưa đủ hiệu quả.');
   w.push('Kiểm tra lại giờ lấy mẫu; không dùng khi chức năng thận đang thay đổi nhanh (tổn thương thận cấp) – hội chẩn dược.');
   return{big:fmt(auc,0)+' mg·giờ/L',lab:'AUC₂₄ ước tính',big2:fmt(Math.round(nd/250)*250,0)+' mg mỗi '+v.tau+' giờ',lab2:'Liều gợi ý để đạt AUC '+tg+' (làm tròn 250 mg)',tone,
    txt:'ke '+fmt(ke,3)+'/giờ · t½ '+fmt(Math.LN2/ke,1)+' giờ · Cmax '+fmt(cmax,1)+' · Cmin '+fmt(cmin,1)+' mg/L. Liều mới = liều × mục tiêu/AUC (động học tuyến tính) – chỉ gợi ý, bác sĩ quyết định.',warn:w}}}
});
