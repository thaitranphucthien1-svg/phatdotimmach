/* ===================== v2.11.0 – HỖ TRỢ LỰA CHỌN PHÁC ĐỒ DIỆT TRỪ H. PYLORI =====================
   Nguồn chính: VNAGE 2022 (Front Med 2023;9:1065045 – bảng liều Table 3), ACG 2024 (Am J Gastroenterol 2024;119:1730–1753),
   Maastricht VI/Florence 2022, ACG 2017 (phác đồ cũ), Toronto 2016, ASEAN Bangkok 2018.
   Mỗi phác đồ chỉ dùng liều của MỘT nguồn (ghi rõ) – không trộn liều giữa các hướng dẫn.
   Tác giả: ThS. BS. Thái Trần Phúc Thiện. Công cụ hỗ trợ – bác sĩ quyết định và ký đơn. */
Object.assign(REFS,{
 vnage22:{t:'Đồng thuận chẩn đoán và điều trị nhiễm Helicobacter pylori – Hội Khoa học Tiêu hóa Việt Nam (VNAGE) 2022 (27 khuyến cáo); Front Med 2023;9:1065045 – Bảng 3: liều thuốc, mọi phác đồ 14 ngày; kháng sinh uống trong bữa ăn (liều thứ 4 trước ngủ), PPI trước ăn sáng và tối 30 phút',org:'VNAGE',y:2022,url:'https://doi.org/10.3389/fmed.2022.1065045',v:'ok'},
 acg_hp17:{t:'Chey WD et al. ACG Clinical Guideline: Treatment of Helicobacter pylori Infection. Am J Gastroenterol 2017;112:212–239 (phác đồ nối tiếp, lai, 3 thuốc có metronidazole – bản cũ)',org:'ACG',y:2017,url:'https://doi.org/10.1038/ajg.2016.563',v:'ok'},
 toronto16:{t:'Fallone CA et al. The Toronto Consensus for the Treatment of Helicobacter pylori Infection in Adults. Gastroenterology 2016;151:51–69 (không khuyến cáo phác đồ nối tiếp, lai; liều kép liều cao: rabeprazole 20 mg × 4 + amoxicillin 750 mg × 4)',org:'CAG',y:2016,v:'ok'},
 asean18:{t:'Mahachai V et al. Helicobacter pylori management in ASEAN: The Bangkok consensus report. J Gastroenterol Hepatol 2018;33:37–56',org:'ASEAN',y:2018,url:'https://doi.org/10.1111/jgh.13911',v:'ok'},
 hddt_rev:{t:'Phác đồ kép liều cao (HDDT): amoxicillin 1 g × 3 hoặc 750 mg × 4 + PPI liều chuẩn × 3–4 lần hoặc liều gấp đôi × 2 lần, 14 ngày (Chin Med J 2020; Maastricht VI: lựa chọn bậc hai)',org:'Tổng quan',y:2020,v:'chk'}
});
(()=>{
const R0=RENALX,U=R0.ui;
const nv=v=>{if(v==null)return null;const s=String(v).trim().replace(',','.');if(s==='')return null;const n=Number(s);return isFinite(n)?n:null;};
const f1=(x,d=1)=>x==null?'–':Number(x).toLocaleString('vi-VN',{maximumFractionDigits:d});
/* ---------- thuốc: hoạt chất, tên thương mại THAM KHẢO (kiểm tra danh mục khoa dược), hàm lượng có sẵn ---------- */
const PPI={
 eso:{n:'Esomeprazole',b:'Nexium, Esomeprazol…',str:[20,40],vn:40},
 ome:{n:'Omeprazole',b:'Losec, Omeprazol…',str:[20,40],vn:40},
 panto:{n:'Pantoprazole',b:'Pantoloc, Pantoprazol…',str:[20,40],vn:40},
 lanso:{n:'Lansoprazole',b:'Lanzor, Lansoprazol…',str:[15,30],vn:30},
 rabe:{n:'Rabeprazole',b:'Pariet, Rabeprazol…',str:[10,20],vn:20}};
/* liều PPI chuẩn theo ACG 2024 (bảng "Standard Dose PPI"): lansoprazole 30, omeprazole 20, pantoprazole 40, rabeprazole 20, esomeprazole 20 mg – dùng × 2 lần/ngày */
const PPI_STD={eso:20,ome:20,panto:40,lanso:30,rabe:20};
const DR={
 amox:{n:'Amoxicillin',b:'Clamoxyl, Ospamox, Amoxicilin…',str:[250,500,1000],u:'mg',t:'Trong/ngay sau bữa ăn',ae:'Tiêu chảy, phát ban, phản vệ (dị ứng penicillin)',ia:'Methotrexat (tăng độc tính); warfarin (tăng INR)',ci:'Dị ứng penicillin/beta-lactam',ren:'CrCl 10–30: tối đa 500 mg × 2 lần/ngày; CrCl < 10: tối đa 500 mg/ngày (tờ HDSD châu Âu) – liều H. pylori cần chuyên khoa',renRv:1},
 cla:{n:'Clarithromycin',b:'Klacid, Clarithromycin…',str:[250,500],u:'mg',t:'Trong/ngay sau bữa ăn',ae:'Rối loạn vị giác, buồn nôn, tiêu chảy, kéo dài QT',ia:'Ức chế CYP3A4 mạnh: CHỐNG CHỈ ĐỊNH với simvastatin, lovastatin, colchicin (khi suy gan/thận), ergot, thuốc kéo dài QT (amiodaron, …); tăng nồng độ atorvastatin, DOAC, warfarin, digoxin, theophyllin, ciclosporin/tacrolimus',ci:'Kéo dài QT/loạn nhịp thất; suy gan nặng kèm suy thận; dùng cùng thuốc CCĐ',ren:'CrCl < 30: giảm 50% liều (tờ HDSD)',renRv:1},
 met:{n:'Metronidazole',b:'Flagyl, Klion, Metronidazol…',str:[250,500],u:'mg',t:'Trong/ngay sau bữa ăn',ae:'Vị kim loại, buồn nôn, nước tiểu sẫm; bệnh thần kinh ngoại biên (dùng kéo dài)',ia:'Rượu (phản ứng kiểu disulfiram – kiêng rượu trong và ≥ 48–72 giờ sau khi ngừng); warfarin (tăng INR mạnh); lithi; busulfan',ci:'Dùng disulfiram trong 2 tuần; 3 tháng đầu thai kỳ',ren:'Không chỉnh theo eGFR; chạy thận: uống sau buổi lọc',hep:'Suy gan nặng (Child C): giảm 50% liều (nhãn FDA)',renRv:1},
 tet:{n:'Tetracycline hydrochloride',b:'Tetracyclin…',str:[250,500],u:'mg',t:'Trong/ngay sau bữa ăn (theo VNAGE), uống nhiều nước, không nằm ngay; cách sữa, thuốc chứa Ca/Mg/Al/sắt ≥ 2–3 giờ',ae:'Kích ứng thực quản, nhạy cảm ánh sáng, buồn nôn',ia:'Antacid, calci, sắt, magnesi, kẽm, sữa (giảm hấp thu); warfarin; retinoid uống',ci:'Có thai, cho con bú, trẻ < 8 tuổi; suy thận (tích lũy – tránh)',ren:'Tránh khi suy thận (dùng doxycyclin là thay thế không có trong phác đồ chuẩn)',renRv:1},
 bis:{n:'Bismuth subcitrate (bismuth tripotassium dicitrate)',b:'Trymo, De-Nol…',str:[120],u:'mg',t:'Theo VNAGE: cùng giờ các kháng sinh (trong bữa ăn), liều thứ 4 trước ngủ',ae:'Phân đen, lưỡi đen (vô hại – báo trước cho bệnh nhân); táo bón',ia:'Tetracyclin (cách nhau nếu dùng riêng lẻ ngoài phác đồ chuẩn)',ci:'Suy thận nặng; có thai',ren:'Chống chỉ định khi suy thận nặng (tờ HDSD)',renRv:1},
 levo:{n:'Levofloxacin',b:'Tavanic, Levofloxacin…',str:[250,500,750],u:'mg',t:'Cùng một giờ mỗi ngày, trước hoặc sau ăn; cách thuốc chứa Ca/Mg/Al/sắt/kẽm ≥ 2 giờ',ae:'Viêm/đứt gân (≥ 60 tuổi, corticoid), kéo dài QT, rối loạn đường huyết, bệnh thần kinh ngoại biên, phình/tách ĐM chủ',ia:'Corticoid (đứt gân); thuốc kéo dài QT; warfarin; insulin/sulfonylurea (hạ/tăng đường huyết); antacid, sắt, calci',ci:'Có thai, cho con bú, < 18 tuổi; tiền sử bệnh gân do quinolon; nhược cơ; động kinh (thận trọng)',ren:'Liều 500 mg/24 giờ: CrCl 20–49: 500 mg ngày đầu rồi 250 mg/24 giờ; CrCl 10–19 và chạy thận: 500 mg rồi 125 mg/24 giờ (tờ HDSD)',renRv:1},
 vpz:{n:'Vonoprazan (P-CAB)',b:'Vocinti (Takeda) – kiểm tra lưu hành/có tại cơ sở',str:[10,20],u:'mg',t:'Không phụ thuộc bữa ăn',ae:'Tiêu chảy, táo bón, buồn nôn',ia:'Atazanavir, nelfinavir, rilpivirin (chống chỉ định – giảm hấp thu do giảm acid); ức chế/cảm ứng CYP3A4',ci:'Dùng cùng atazanavir/nelfinavir/rilpivirin',ren:'Suy thận nặng: thận trọng (tăng nồng độ)',hep:'Suy gan: thận trọng',renRv:1},
 rifcap:{n:'Omeprazole 10 mg + Amoxicillin 250 mg + Rifabutin 12,5 mg (viên phối hợp)',b:'Talicia (Hoa Kỳ) – thường KHÔNG có tại Việt Nam',str:[1],u:'viên',t:'Cùng bữa ăn, cách nhau ≈ 8 giờ',ae:'Nước tiểu/nước mắt màu cam đỏ, giảm bạch cầu, tiêu chảy',ia:'Cảm ứng CYP3A4: giảm hiệu quả thuốc tránh thai nội tiết, DOAC, thuốc ức chế miễn dịch, thuốc kháng virus HIV…; omeprazol + clopidogrel',ci:'Dị ứng penicillin; dùng cùng rilpivirin',ren:'CrCl < 30: rifabutin giảm 50% (tờ HDSD rifabutin)',renRv:1}};
const DOSEPPI=(k,variant,freq)=>({k:'ppi',variant,freq});
/* ---------- định nghĩa phác đồ: mỗi pha có số ngày và danh sách thuốc (liều mỗi lần, số lần/ngày) ---------- */
const RG={
 bqt_vn:{n:'4 thuốc có bismuth (PTMB) – theo VNAGE 2022',short:'PTMB (VNAGE)',src:['vnage22'],grp:'quad',
  ph:[{d:14,dr:[{k:'ppi',v:'vn',f:2},{k:'tet',dose:500,f:3},{k:'met',dose:500,f:3},{k:'bis',dose:120,f:4,alt:[120,240]}]}],
  note:'VNAGE 2022: khuyến cáo 14A – ưu tiên lần đầu (bằng chứng cao, khuyến cáo mạnh, đồng thuận 100%); 15A lần hai nếu chưa dùng; 16A cứu vãn nếu chưa dùng. Dùng được khi dị ứng penicillin. Bismuth 120–240 mg × 4 lần/ngày.'},
 bqt_acg:{n:'4 thuốc có bismuth "tối ưu" – theo ACG 2024',short:'BQT tối ưu (ACG)',src:['acg_hp24'],grp:'quad',
  ph:[{d:14,dr:[{k:'ppi',v:'std',f:2},{k:'tet',dose:500,f:4},{k:'met',dose:500,f:3,altf:[3,4]},{k:'bis',dose:120,f:4,alt:[120,240]}]}],
  note:'ACG 2024: khuyến cáo MẠNH duy nhất – ưu tiên ở người chưa điều trị khi chưa biết nhạy cảm (tetracyclin 500 mg × 4, metronidazole 500 mg × 3–4, bismuth subcitrate 120–300 mg × 4, PPI liều chuẩn × 2). Không trộn với liều VNAGE.'},
 palb:{n:'4 thuốc có levofloxacin và bismuth (PALB) – theo VNAGE 2022',short:'PALB',src:['vnage22'],grp:'quad',
  ph:[{d:14,dr:[{k:'ppi',v:'vn',f:2},{k:'amox',dose:1000,f:2},{k:'levo',dose:500,f:1},{k:'bis',dose:120,f:4,alt:[120,240]}]}],
  note:'VNAGE 2022: 14B – thay thế lần đầu (bằng chứng thấp); 15B – lần hai khi đã dùng PTMB. Không dùng khi dị ứng penicillin.'},
 tri_cla:{n:'3 thuốc có clarithromycin (PPI + amoxicillin + clarithromycin)',short:'3 thuốc clarithromycin',src:['vnage22','acg_hp24','maas6'],grp:'tri',
  ph:[{d:14,dr:[{k:'ppi',v:'vn',f:2},{k:'amox',dose:1000,f:2},{k:'cla',dose:500,f:2}]}],
  note:'VNAGE 2022 khuyến cáo 14C: KHÔNG dùng (kháng clarithromycin cao). ACG 2024: không dùng khi chưa biết nhạy cảm. Maastricht VI: chỉ khi kháng clarithromycin < 15% hoặc đã xác định nhạy.'},
 tri_met:{n:'3 thuốc có metronidazole (PPI + clarithromycin + metronidazole)',short:'3 thuốc metronidazole',src:['acg_hp17'],grp:'tri',
  ph:[{d:14,dr:[{k:'ppi',v:'vn',f:2},{k:'cla',dose:500,f:2},{k:'met',dose:500,f:3}]}],
  note:'ACG 2017 (bản cũ): biến thể của phác đồ 3 thuốc clarithromycin cho người dị ứng penicillin. Không còn được khuyến cáo thường quy (VNAGE 2022 14C; ACG 2024). Liều PPI theo bảng VNAGE.'},
 tri_levo:{n:'3 thuốc có levofloxacin (PPI + amoxicillin + levofloxacin)',short:'3 thuốc levofloxacin',src:['acg_hp24','maas6'],grp:'tri',
  ph:[{d:14,dr:[{k:'ppi',v:'std',f:2},{k:'amox',dose:1000,f:2},{k:'levo',dose:500,f:1}]}],
  note:'ACG 2024: chỉ khi đã xác định nhạy levofloxacin, sau khi đã dùng BQT/rifabutin. Maastricht VI: lựa chọn bậc hai. VNAGE không đưa phác đồ 3 thuốc levofloxacin (chỉ PALB).'},
 conc:{n:'4 thuốc không bismuth – đồng thời (concomitant)',short:'Đồng thời (không bismuth)',src:['maas6','acg_hp24','asean18'],grp:'quad',
  ph:[{d:14,dr:[{k:'ppi',v:'std',f:2},{k:'amox',dose:1000,f:2},{k:'cla',dose:500,f:2},{k:'met',dose:500,f:2}]}],
  note:'Maastricht VI: lựa chọn lần đầu ở vùng kháng clarithromycin ≥ 15% (14 ngày); ASEAN: lựa chọn lần đầu vùng kháng cao. ACG 2024: KHÔNG khuyến cáo ở người chưa điều trị. VNAGE 2022: không là lựa chọn lần đầu. → không dùng thường quy tại Việt Nam.'},
 seq:{n:'Nối tiếp (sequential)',short:'Nối tiếp',src:['acg_hp17','toronto16'],grp:'old',
  ph:[{d:5,lab:'Ngày 1–5',dr:[{k:'ppi',v:'std',f:2},{k:'amox',dose:1000,f:2}]},{d:5,lab:'Ngày 6–10',dr:[{k:'ppi',v:'std',f:2},{k:'cla',dose:500,f:2},{k:'met',dose:500,f:2}]}],
  note:'Toronto 2016, Maastricht V: không khuyến cáo; VNAGE 2022: không dùng thường quy (hiệu quả giảm do kháng clarithromycin/metronidazole). Chỉ để tham khảo.'},
 hyb:{n:'Lai (hybrid)',short:'Lai',src:['acg_hp17','toronto16'],grp:'old',
  ph:[{d:7,lab:'Ngày 1–7',dr:[{k:'ppi',v:'std',f:2},{k:'amox',dose:1000,f:2}]},{d:7,lab:'Ngày 8–14',dr:[{k:'ppi',v:'std',f:2},{k:'amox',dose:1000,f:2},{k:'cla',dose:500,f:2},{k:'met',dose:500,f:2}]}],
  note:'ACG 2017: lựa chọn được đề xuất (phức tạp); Toronto 2016, Maastricht V: không khuyến cáo; ACG 2024, VNAGE 2022: không đưa vào. Chỉ để tham khảo.'},
 hddt:{n:'Kép PPI liều cao + amoxicillin (HDDT)',short:'Kép liều cao',src:['toronto16','maas6','hddt_rev'],grp:'dual',
  ph:[{d:14,dr:[{k:'rabeHD',f:4},{k:'amox',dose:750,f:4,altdf:[[750,4],[1000,3]]}]}],
  note:'Maastricht VI: lựa chọn bậc hai (sau thất bại 3 thuốc clarithromycin). VNAGE 2022: hiệu quả tại Việt Nam cần nghiên cứu thêm. Liều theo bảng Toronto 2016: rabeprazole 20 mg × 4 + amoxicillin 750 mg × 4 (hoặc amoxicillin 1 g × 3).'},
 vpz2:{n:'Vonoprazan kép (vonoprazan + amoxicillin)',short:'Vonoprazan kép',src:['acg_hp24'],grp:'dual',
  ph:[{d:14,dr:[{k:'vpz',dose:20,f:2},{k:'amox',dose:1000,f:3}]}],
  note:'ACG 2024: lựa chọn thay thế lần đầu (khuyến cáo có điều kiện, bằng chứng trung bình) ở người không dị ứng penicillin. VNAGE 2022: P-CAB chưa có tại Việt Nam lúc ban hành.'},
 vpz3:{n:'Vonoprazan bộ ba (vonoprazan + amoxicillin + clarithromycin)',short:'Vonoprazan bộ ba',src:['acg_hp24'],grp:'tri',
  ph:[{d:14,dr:[{k:'vpz',dose:20,f:2},{k:'amox',dose:1000,f:2},{k:'cla',dose:500,f:2}]}],
  note:'ACG 2024: ưu tiên hơn PPI-clarithromycin khi chưa biết nhạy cảm, nhưng nên dành cho chủng nhạy clarithromycin.'},
 rif:{n:'Rifabutin bộ ba (omeprazole + amoxicillin + rifabutin)',short:'Rifabutin',src:['acg_hp24','vnage22'],grp:'tri',
  ph:[{d:14,dr:[{k:'rifcap',dose:4,f:3}]}],
  note:'ACG 2024: thay thế lần đầu và sau thất bại BQT (omeprazole 40 mg + amoxicillin 1 g + rifabutin 50 mg × 3 lần/ngày = 4 viên Talicia × 3). VNAGE 2022 khuyến cáo 17: KHÔNG nên cân nhắc tại Việt Nam (nguy cơ lao kháng thuốc).'}
};
const STAT={prio:['Ưu tiên','prio'],alt:['Thay thế','alt'],salv:['Cứu vãn','spec'],spec:['Chỉ khi có kháng sinh đồ','spec'],old:['Cũ / không thường quy','mon'],consult:['Cần chuyên khoa','caut'],ci:['Không phù hợp','dang'],defer:['Hoãn điều trị','caut'],na:['Không có thuốc','mon']};
const ORD=['prio','salv','spec','alt','consult','old','na','defer','ci'];
/* ---------- bối cảnh ---------- */
function hpCtx(I){const v=I.v||{},s=I.s||{},m=new Set(I.m||[]),w=[];
 const g=(k,lo,hi)=>{const x=nv(v[k]);if(x==null)return null;if(x<lo||x>hi){w.push(k.toUpperCase()+' = '+v[k]+' ngoài giới hạn ('+lo+'–'+hi+') – không dùng.');return null;}return x;};
 const c={v,s,m,warn:w,has:k=>m.has(k),age:g('age',10,110),wt:g('wt',25,250),crcl:g('crcl',2,200),line:s.line||'l1',pcn:s.pcn||'nr',cla:s.cla||'unk',levo:s.levo||'unk',met:s.met||'unk',hep:s.hep||'nr',preg:s.preg==='y',pregKnown:s.preg==='y'||s.preg==='n'};
 /* 'nr' = không ghi nhận (mặc định, CHƯA xác nhận); 'no' = bác sĩ đã xác nhận không có */
 c.failed=k=>m.has('f_'+k);c.med=k=>m.has('d_'+k);
 c.nFail=['bqt','palb','cla','levo','conc','seqhyb','hddt','vpz','rif','met'].filter(k=>c.failed(k)).length;
 if(c.line==='l2'&&c.nFail===0)w.push('Điều trị lần hai nhưng chưa chọn phác đồ đã thất bại.');
 if(c.line==='l1'&&c.nFail>0)w.push('Chọn "lần đầu" nhưng có phác đồ đã thất bại – kiểm tra lại.');
 c.renSev=c.crcl!=null&&c.crcl<30;c.renMod=c.crcl!=null&&c.crcl<60;
 return c;}
/* ---------- đánh giá một phác đồ ---------- */
const usesD=(rid,k)=>RG[rid].ph.some(p=>p.dr.some(d=>d.k===k||(k==='amox'&&d.k==='rifcap')));
function evalReg(rid,c){const W=[],B=[];let st,why;
 const has=k=>usesD(rid,k),avail=c.has('noVpz')?(rid==='vpz2'||rid==='vpz3'?0:1):1;
 /* chống chỉ định cứng */
 if(c.preg)return{st:'defer',why:'Có thai/cho con bú: HOÃN diệt trừ đến sau sinh và sau cho con bú (tetracyclin, levofloxacin, clarithromycin, bismuth không phù hợp).',W,B};
 if(c.age!=null&&c.age<18)B.push('Dưới 18 tuổi: phân hệ dành cho người lớn – theo phác đồ nhi khoa.');
 if(c.pcn==='true'&&has('amox'))B.push('Dị ứng penicillin thật sự – phác đồ có amoxicillin.');
 if(c.renSev&&(has('tet')||has('bis')))B.push('CrCl < 30: tránh tetracyclin và bismuth (tích lũy; bismuth chống chỉ định suy thận nặng).');
 if(c.hep==='sev'&&has('cla')&&c.renSev)B.push('Suy gan nặng kèm suy thận: clarithromycin chống chỉ định.');
 if(has('cla')&&(c.med('simva')||c.med('lova')))B.push('Đang dùng simvastatin/lovastatin: chống chỉ định với clarithromycin (hoặc tạm ngừng statin trong liệu trình).');
 if(has('cla')&&c.med('qt'))B.push('Đang dùng thuốc kéo dài QT/QT dài: tránh clarithromycin.');
 if(has('levo')&&c.med('qt'))B.push('Đang dùng thuốc kéo dài QT/QT dài: tránh levofloxacin.');
 if(has('levo')&&c.has('tendon'))B.push('Tiền sử bệnh gân do quinolon: chống chỉ định levofloxacin.');
 if(has('met')&&c.med('disulf'))B.push('Đang dùng disulfiram: chống chỉ định metronidazole.');
 if(has('vpz')&&c.med('hiv'))B.push('Atazanavir/nelfinavir/rilpivirin: chống chỉ định với vonoprazan.');
 if(rid==='rif'&&c.med('hiv'))B.push('Thuốc kháng HIV: tương tác nặng với rifabutin.');
 if(c.cla==='R'&&has('cla'))B.push('Đã xác định KHÁNG clarithromycin.');
 if(c.levo==='R'&&has('levo'))B.push('Đã xác định KHÁNG levofloxacin.');
 /* kháng sinh đã thất bại – không lặp lại */
 const rep=[[rid.startsWith('bqt'),'bqt','4 thuốc có bismuth'],[rid==='palb','palb','PALB'],[rid==='hddt','hddt','kép liều cao'],[rid==='vpz2'||rid==='vpz3','vpz','vonoprazan'],[rid==='rif','rif','rifabutin'],[rid==='conc','conc','đồng thời'],[rid==='seq'||rid==='hyb','seqhyb','nối tiếp/lai']];
 for(const [x,k,l] of rep)if(x&&c.failed(k))B.push('Đã THẤT BẠI với phác đồ '+l+' – không lặp lại.');
 if(has('cla')&&c.failed('cla')&&c.cla!=='S')B.push('Đã thất bại phác đồ có clarithromycin – không dùng lại khi chưa có kháng sinh đồ nhạy.');
 if(has('levo')&&c.failed('levo')&&c.levo!=='S')B.push('Đã thất bại phác đồ có levofloxacin – không dùng lại khi chưa có kháng sinh đồ nhạy.');
 if(B.length)return{st:'ci',why:B[0],W,B};
 /* cảnh báo mềm */
 if(c.pcn==='label'&&has('amox'))W.push('Nhãn "dị ứng penicillin" chưa xác thực – phần lớn không phải dị ứng thật; cân nhắc đánh giá dị ứng (ACG 2024) trước khi dùng amoxicillin.');
 if(has('cla')&&c.has('macro'))W.push('Đã dùng macrolid trước đây → nguy cơ kháng clarithromycin cao.');
 if(has('levo')&&c.has('quino'))W.push('Đã dùng quinolon trước đây → nguy cơ kháng levofloxacin cao.');
 if(has('met')&&c.has('nitro'))W.push('Đã dùng metronidazole – kháng in vitro một phần khắc phục được bằng liều cao, 14 ngày trong BQT.');
 if(has('levo')&&c.age!=null&&c.age>=60)W.push('≥ 60 tuổi: tăng nguy cơ viêm/đứt gân, rối loạn đường huyết với levofloxacin'+(c.med('steroid')?' – ĐANG DÙNG CORTICOID: nguy cơ rất cao':'')+'.');
 if(c.renMod&&!c.renSev&&(has('tet')))W.push('CrCl 30–59: tetracyclin thải qua thận – theo dõi chức năng thận.');
 if(c.renSev)W.push('CrCl < 30: chỉnh liều amoxicillin/clarithromycin/levofloxacin theo tờ HDSD – hội chẩn dược lâm sàng (chờ kiểm duyệt).');
 if(c.hep==='sev'&&(has('met')||has('tet')||has('vpz')||rid==='rif'))W.push('Suy gan nặng: metronidazole giảm 50% liều (FDA); tetracyclin, vonoprazan, rifabutin thận trọng – hội chẩn.');
 if((has('cla')||has('met')||has('levo'))&&c.med('warf'))W.push('Đang dùng warfarin: clarithromycin/metronidazole/levofloxacin tăng INR – kiểm INR sau 3–5 ngày.');
 if(has('cla')&&(c.med('doac')||c.med('atorva')||c.med('colch')||c.med('cni')))W.push('Clarithromycin tăng nồng độ '+[c.med('doac')?'DOAC':'',c.med('atorva')?'atorvastatin':'',c.med('colch')?'colchicin':'',c.med('cni')?'ciclosporin/tacrolimus':''].filter(Boolean).join(', ')+' – điều chỉnh/tạm ngừng.');
 if((has('tet')||has('levo'))&&c.med('chel'))W.push('Đang dùng antacid/calci/sắt/magnesi/kẽm: uống cách tetracyclin/levofloxacin ≥ 2–3 giờ.');
 if(has('met')&&c.has('etoh'))W.push('Uống rượu: phải kiêng tuyệt đối khi dùng metronidazole và ≥ 48–72 giờ sau.');
 if(c.med('clopi')&&RG[rid].ph.some(p=>p.dr.some(d=>d.k==='ppi'))&&(c.s.ppi==='ome'||c.s.ppi==='eso'||!c.s.ppi))W.push('Đang dùng clopidogrel: tránh omeprazole/esomeprazole – chọn pantoprazole hoặc rabeprazole.');
 if(rid==='rif'&&c.med('ocp'))W.push('Rifabutin giảm hiệu quả thuốc tránh thai nội tiết – dùng biện pháp hỗ trợ.');
 if(c.med('mtx')&&has('amox'))W.push('Methotrexat + amoxicillin/PPI: tăng độc tính methotrexat.');
 /* phân loại theo hướng dẫn */
 const line=c.line,F=c.failed;
 const naive=line==='l1'||(!line&&c.nFail===0);
 switch(rid){
  case 'bqt_vn':if(naive){st='prio';why='Lần đầu: PTMB là ưu tiên (VNAGE 14A, khuyến cáo mạnh, bằng chứng cao); dùng được khi dị ứng penicillin.';}
   else{st=line==='l3'?'salv':'prio';why=(line==='l3'?'Cứu vãn sau ≥ 2 lần thất bại: PTMB nếu chưa dùng (VNAGE 16A).':'Lần hai: PTMB nếu chưa dùng (VNAGE 15A; ACG 2024 sau thất bại 3 thuốc clarithromycin).');}break;
  case 'bqt_acg':st=c.s.src==='acg'?(naive?'prio':'alt'):'alt';why='Biến thể ACG 2024 ("tối ưu": tetracyclin × 4) – cùng nhóm với PTMB; chọn MỘT biến thể, không trộn liều.';break;
  case 'palb':if(c.pcn==='true'){st='ci';why='Có amoxicillin.';}
   else if(F('bqt')){st=line==='l3'?'salv':'prio';why='Đã thất bại PTMB: PALB là lựa chọn lần hai (VNAGE 15B).'+(c.levo==='unk'?' Kháng levofloxacin tại Việt Nam cao – nếu có điều kiện, làm kháng sinh đồ.':'');}
   else if(naive){st='alt';why='Thay thế lần đầu (VNAGE 14B, bằng chứng thấp) khi không dùng được PTMB.';}
   else{st='alt';why='Lựa chọn khác khi chưa dùng PTMB – ưu tiên PTMB.';}break;
  case 'tri_cla':if(c.cla==='S'){st=F('cla')?'spec':'spec';why='Đã xác định NHẠY clarithromycin (kháng sinh đồ/PCR): có thể dùng 14 ngày (Maastricht VI; ACG 2024).';}
   else{st='old';why='Chưa biết nhạy cảm: KHÔNG dùng (VNAGE 14C; ACG 2024) – tỷ lệ kháng clarithromycin cao.';}break;
  case 'tri_met':st='old';why='Phác đồ cũ (ACG 2017) – không còn khuyến cáo thường quy; phụ thuộc nhạy clarithromycin và metronidazole.'+(c.cla==='S'&&c.met==='S'&&c.pcn==='true'?' Có kháng sinh đồ nhạy cả hai + dị ứng penicillin: cân nhắc khi không dùng được PTMB.':'');if(c.cla==='S'&&c.met==='S'&&c.pcn==='true')st='spec';break;
  case 'tri_levo':if(c.levo==='S'){st=naive?'alt':'salv';why='Đã xác định NHẠY levofloxacin: lựa chọn sau BQT/rifabutin (ACG 2024), bậc hai (Maastricht VI).';}
   else{st='consult';why='Chỉ dùng khi đã xác định nhạy levofloxacin (ACG 2024); kháng quinolon tại Việt Nam cao.';}break;
  case 'conc':st='old';why='Không dùng thường quy tại Việt Nam (VNAGE 2022 không khuyến cáo lần đầu; ACG 2024 không khuyến cáo ở người chưa điều trị). Maastricht VI/ASEAN chấp nhận ở vùng kháng clarithromycin ≥ 15% – CÁC HƯỚNG DẪN KHÁC NHAU.';break;
  case 'seq':case 'hyb':st='old';why=(rid==='seq'?'Nối tiếp':'Lai')+': phác đồ cũ, không khuyến cáo thường quy (Toronto 2016; Maastricht V; VNAGE 2022).';break;
  case 'hddt':if(c.pcn==='true'){st='ci';why='Có amoxicillin.';}
   else if(!naive){st='consult';why='Lựa chọn bậc hai (Maastricht VI); hiệu quả tại Việt Nam chưa được nghiên cứu đủ (VNAGE 2022) – cân nhắc với chuyên khoa.';}
   else{st='old';why='Không phải lựa chọn lần đầu theo VNAGE 2022/ACG 2024 tại Việt Nam.';}break;
  case 'vpz2':if(c.has('noVpz')){st='na';why='Không có vonoprazan tại cơ sở.';}
   else if(naive){st='alt';why='Thay thế lần đầu (ACG 2024, khuyến cáo có điều kiện, bằng chứng trung bình). VNAGE 2022 chưa đánh giá (P-CAB chưa có lúc ban hành).';}
   else{st='consult';why='Sau thất bại: dữ liệu hạn chế – chuyên khoa.';}break;
  case 'vpz3':if(c.has('noVpz')){st='na';why='Không có vonoprazan tại cơ sở.';}
   else if(c.cla==='S'){st='spec';why='Nhạy clarithromycin: vonoprazan bộ ba (ACG 2024 – dành cho chủng nhạy).';}
   else{st='old';why='Chưa biết nhạy clarithromycin: không dùng thường quy (ACG 2024 khuyến cáo dành cho chủng nhạy; VNAGE 14C).';}break;
  case 'rif':if(!c.has('rifAvail')){st='na';why='Talicia/rifabutin thường không có tại Việt Nam. VNAGE 2022 khuyến cáo 17: KHÔNG nên cân nhắc phác đồ rifabutin (nguy cơ lao kháng thuốc).';}
   else{st='consult';why='ACG 2024: thay thế lần đầu/sau thất bại BQT; NHƯNG VNAGE 2022 (khuyến cáo 17) không khuyến cáo tại Việt Nam do lao kháng thuốc – chỉ chuyên khoa, sau loại trừ lao.';}break;
 }
 if(st==='prio'&&rid==='bqt_vn'&&c.s.src==='acg'){st='alt';why='Đã chọn nguồn ACG 2024 – PTMB theo VNAGE là biến thể thay thế. '+why;}
 if(c.line==='l3'&&['prio','alt'].includes(st)&&!['bqt_vn','palb','tri_levo'].includes(rid)){st=st==='prio'?'salv':'consult';}
 return{st,why,W,B};}
function hpEngine(I){const c=hpCtx(I);const out={ctx:c,alerts:[],regs:[],notes:[]};const al=(l,t)=>out.alerts.push([l,t]);
 c.warn.forEach(w=>al('caut',w));
 out.status='ok';
 /* xác nhận an toàn TRƯỚC KHI tạo đơn – "không ghi nhận" ≠ "đã xác nhận không có" */
 const pregNeed=c.s.sex!=='m'&&!(c.s.sex==='f'&&c.age!=null&&c.age>=55);
 out.safety=[['pcn','Dị ứng penicillin đã được hỏi và xác nhận',c.pcn!=='nr'],['preg','Tình trạng có thai/cho con bú đã xác nhận',!pregNeed||c.pregKnown],['meds','Đã rà soát thuốc đang dùng (tương tác)',c.has('medrev')],['organ','Đã đánh giá chức năng gan, thận',c.has('organrev')||(c.crcl!=null&&c.hep!=='nr')]];
 out.safeOK=out.safety.every(x=>x[2]);
 if(c.preg)al('caut','<b>Có thai/cho con bú</b>: hoãn diệt trừ H. pylori đến sau sinh và sau thời gian cho con bú.');
 if(c.line==='l3'){al('caut','<b>Thất bại ≥ 2 phác đồ</b> (VNAGE 16): kiểm tra tuân thủ, kỹ thuật xét nghiệm; nếu đã dùng PTMB → <b>nuôi cấy/kháng sinh đồ hoặc xét nghiệm phân tử trước</b> (VNAGE 16B); thất bại nhiều lần dù tuân thủ tốt → cân nhắc tạm ngưng điều trị (VNAGE 18). Chuyển chuyên khoa tiêu hóa.');}
 if(c.pcn==='true')al('caut','<b>Dị ứng penicillin</b>: loại mọi phác đồ có amoxicillin (kể cả rifabutin – Talicia có amoxicillin). PTMB là lựa chọn (VNAGE; ACG 2024).');
 for(const rid of Object.keys(RG)){const e=evalReg(rid,c);out.regs.push(Object.assign({id:rid},e));}
 out.regs.sort((a,b)=>ORD.indexOf(a.st)-ORD.indexOf(b.st));
 if(c.age!=null&&c.age<18)al('dang','Dưới 18 tuổi: ngoài phạm vi – dùng phác đồ nhi khoa.');
 if(!out.regs.some(r=>['prio','salv','spec','alt'].includes(r.st))&&!c.preg)al('dang','<b>Không còn phác đồ phù hợp theo dữ liệu đã nhập</b> – cần nuôi cấy/kháng sinh đồ, đánh giá dị ứng penicillin, hội chẩn chuyên khoa tiêu hóa.');
 return out;}
/* ---------- tính toán số lượng ---------- */
/* hàm lượng dùng được: chia tròn viên cho liều mỗi lần; không tròn thì về mặc định */
const okStr=(dose,s)=>Number.isInteger(dose/s);
const pickStr=(strs,dose,want)=>want&&strs.includes(want)&&okStr(dose,want)?want:strs.includes(dose)?dose:strs.filter(s=>okStr(dose,s)).pop()||strs[0];
function drugLines(rid,c,sel){const R=RG[rid],lines=[];const ppiK=sel.ppi||'eso';
 R.ph.forEach((p,pi)=>p.dr.forEach((d,di)=>{const key=rid+':'+pi+':'+di;let o;
  if(d.k==='ppi'){const P=PPI[ppiK];const dose=d.v==='vn'?P.vn:PPI_STD[ppiK];const strn=pickStr(P.str,dose,sel.str[key]);
   o={k:'ppi',n:P.n,b:P.b,dose,u:'mg',f:d.f,strn,strs:P.str,t:'Trước ăn sáng và trước ăn tối 30 phút',src:d.v==='vn'?'VNAGE 2022 (Bảng 3)':'ACG 2024 – liều chuẩn',ae:'Đau đầu, tiêu chảy; dùng dài: hạ Mg, nhiễm C. difficile',ia:'Clopidogrel (omeprazole/esomeprazole); methotrexat liều cao; atazanavir/rilpivirin',ci:'Dùng cùng rilpivirin'};}
  else if(d.k==='rabeHD'){o={k:'ppi',n:'Rabeprazole',b:PPI.rabe.b,dose:20,u:'mg',f:4,strn:pickStr([10,20],20,sel.str[key]),strs:[10,20],t:'Trước 3 bữa ăn 30 phút và trước ngủ',src:'Toronto 2016',ae:'Như PPI',ia:'Như PPI',ci:'Như PPI'};}
  else{const X=DR[d.k];let dose=d.dose,f=d.f;
   if(d.alt&&sel.alt[key])dose=sel.alt[key];if(d.altf&&sel.altf[key])f=sel.altf[key];if(d.altdf&&sel.altdf[key]){dose=sel.altdf[key][0];f=sel.altdf[key][1];}
   const strn=pickStr(X.str,dose,sel.str[key]);
   o={k:d.k,n:X.n,b:X.b,dose,u:X.u,f,strn,strs:X.str,t:X.t,ae:X.ae,ia:X.ia,ci:X.ci,ren:X.ren,hep:X.hep,alt:d.alt,altf:d.altf,altdf:d.altdf};
   if(d.k==='rifcap'){o.dose=4;o.u='viên';o.strn=1;o.strs=[1];}}
  o.key=key;o.days=p.d;o.ph=p.lab||null;o.per=o.u==='viên'?o.dose:o.dose/o.strn;o.frac=!Number.isInteger(o.per);o.total=Math.ceil(o.per*o.f*p.d);o.daily=o.dose*o.f;lines.push(o);}));
 return lines;}
R0.HP={engine:hpEngine,RG,PPI,DR,drugLines,STAT};
/* ---------- giao diện ---------- */
const H0=()=>({v:{},s:{line:'l1',src:'vn'},xopen:false,m:new Set(),sel:{ppi:null,str:{},alt:{},altf:{},altdf:{}},open:null,cmp:new Set(),conf:false,show:'rec'});let HP=H0(),lastHP=null;
const hpIn=()=>({v:HP.v,s:Object.assign({},HP.s,{ppi:HP.sel.ppi}),m:[...HP.m]});
R0.loadHP=inp=>{HP=H0();Object.assign(HP.v,inp.v||{});Object.assign(HP.s,inp.s||{});(inp.m||[]).forEach(x=>HP.m.add(x));};
const W='hpplan';const esc=s=>String(s).replace(/</g,'&lt;');
function regDetail(rid,c){const L=drugLines(rid,c,HP.sel);const R=RG[rid];let h='';
 if(R.ph.some(p=>p.dr.some(d=>d.k==='ppi')))h+=U.grp('Chọn PPI',Object.entries(PPI).map(([k,p])=>U.chip(W,'ppi',k,p.n,(HP.sel.ppi||'eso')===k,'',1)).join(''),((R.ph[0].dr.find(d=>d.k==='ppi')||{}).v==='vn'?'liều theo VNAGE 2022':'liều chuẩn theo ACG 2024 – ACG gợi ý ưu tiên esomeprazole hoặc rabeprazole (người chuyển hóa CYP2C19 nhanh)'));
 h+='<div class="mtw"><table class="mt hpt"><thead><tr><th>Thuốc</th><th>Liều/lần</th><th>Lần/ngày</th><th>Thời điểm</th><th>Ngày</th><th>Tổng</th></tr></thead><tbody>';
 L.forEach(o=>{const bad=o.strs.filter(s=>!okStr(o.dose,s)),vnA=o.k==='ppi'&&bad.some(s=>Object.values(PPI).some(p=>p.n===o.n&&p.vn===s))&&/ACG/.test(o.src||'');
  const sopt=o.strs.length>1?'<div class="hpsl">Hàm lượng viên</div><div class="hpstr">'+o.strs.map(s=>'<button class="chip'+(s===o.strn?' on':'')+'"'+(okStr(o.dose,s)?' aria-pressed="'+(s===o.strn)+'"':' disabled')+' data-act="w:'+W+':str~'+o.key+'|'+s+'">'+s+' '+o.u+'</button>').join('')+'</div>'+(bad.length?'<div class="hpno">Viên '+bad.join(', ')+' mg không chia tròn cho liều '+f1(o.dose)+' mg/lần.'+(vnA?' Muốn dùng '+bad.join(', ')+' mg × 2 lần/ngày: chọn phác đồ theo VNAGE 2022.':'')+'</div>':''):'';
  const aopt=o.alt?'<div class="hpsl">Liều mỗi lần</div><div class="hpstr">'+o.alt.map(a=>'<button class="chip'+(a===o.dose?' on':'')+'" data-act="w:'+W+':alt~'+o.key+'|'+a+'">'+a+' mg</button>').join('')+'</div>':o.altf?'<div class="hpsl">Số lần mỗi ngày</div><div class="hpstr">'+o.altf.map(a=>'<button class="chip'+(a===o.f?' on':'')+'" data-act="w:'+W+':altf~'+o.key+'|'+a+'">× '+a+'</button>').join('')+'</div>':o.altdf?'<div class="hpsl">Liều mỗi lần × số lần</div><div class="hpstr">'+o.altdf.map(a=>'<button class="chip'+(a[0]===o.dose&&a[1]===o.f?' on':'')+'" data-act="w:'+W+':altdf~'+o.key+'|'+a[0]+','+a[1]+'">'+a[0]+' mg × '+a[1]+'</button>').join('')+'</div>':'';
  h+='<tr><td><b>'+o.n+'</b><br><small>'+esc(o.b)+'</small>'+sopt+aopt+(o.src?'<small class="hpsrc">Nguồn liều: '+o.src+(o.rv?' ⚠':'')+'</small>':'')+'</td><td data-l="Liều/lần">'+(o.u==='viên'?o.dose+' viên':f1(o.dose)+' mg = '+f1(o.per,2)+' viên '+o.strn+' mg'+(o.frac?' <b style="color:#b42318">⚠ không tròn viên – chọn hàm lượng khác</b>':''))+'</td><td data-l="Số lần/ngày">'+o.f+'</td><td data-l="Thời điểm"><small>'+o.t+'</small></td><td data-l="Số ngày">'+(o.ph?o.ph+' ('+o.days+')':o.days)+'</td><td data-l="Tổng"><b>'+o.total+' viên</b></td></tr>';});
 h+='</tbody></table></div>';
 const seen=new Set();h+='<details class="pdd"><summary>Chống chỉ định – tác dụng phụ – tương tác – chỉnh liều</summary><ul class="mtl">'+L.filter(o=>!seen.has(o.n)&&seen.add(o.n)).map(o=>'<li><b>'+o.n+'</b>: <i>CCĐ</i> '+esc(o.ci||'–')+'. <i>Tác dụng phụ</i> '+esc(o.ae||'–')+'. <i>Tương tác</i> '+esc(o.ia||'–')+'.'+(o.ren?' <i>Thận</i> '+esc(o.ren)+(DR[o.k]&&DR[o.k].renRv?' (chờ kiểm duyệt)':'')+'.':'')+(o.hep?' <i>Gan</i> '+esc(o.hep)+'.':'')+'</li>').join('')+'</ul></details>';
 return h;}
const PTXT={bis:'Phân và lưỡi có thể màu đen – vô hại.',met:'KIÊNG RƯỢU BIA tuyệt đối trong thời gian uống thuốc và ít nhất 2–3 ngày sau khi ngừng.',tet:'Uống với ly nước đầy, không nằm ngay sau uống; không uống cùng sữa, thuốc dạ dày chứa nhôm/magnesi, calci, sắt (cách 2–3 giờ); tránh nắng gắt.',levo:'Báo ngay khi đau/sưng gân gót, hồi hộp, chóng mặt; cách thuốc chứa calci/sắt/magnesi ≥ 2 giờ.',cla:'Vị đắng/kim loại trong miệng là thường gặp.',amox:'Ngừng thuốc và đến viện ngay nếu nổi mẩn, sưng môi, khó thở.',rifcap:'Nước tiểu, nước mắt có thể màu cam đỏ; giảm hiệu quả thuốc tránh thai.',vpz:'Uống được lúc no hoặc đói.'};
function patientGuide(L){const ks=[...new Set(L.map(o=>o.k))];return['Uống ĐỦ 14 ngày (hoặc đủ số ngày ghi trong đơn), không tự ngừng khi hết đau – bỏ thuốc là nguyên nhân thất bại hàng đầu.','Thuốc dạ dày (PPI) uống trước ăn sáng và trước ăn tối 30 phút; kháng sinh uống trong/ngay sau bữa ăn, liều thứ 4 (nếu có) trước khi ngủ.','Không hút thuốc, không uống rượu bia trong thời gian điều trị (VNAGE 2022).'].concat(ks.map(k=>PTXT[k]).filter(Boolean)).concat(['Tác dụng phụ thường gặp: buồn nôn, đắng miệng, tiêu chảy nhẹ – vẫn tiếp tục thuốc và báo bác sĩ. Đến viện ngay nếu: phát ban, khó thở, tiêu chảy nhiều/phân có máu, sốt cao, đau gân, nôn không uống được thuốc.']);}
const MON=['Gọi điện/tái khám sau 3–5 ngày để đánh giá tác dụng phụ và tuân thủ.','Tiêu chảy ≥ 3 lần/ngày kéo dài, phân máu, sốt → nghi C. difficile: ngừng kháng sinh, xét nghiệm.','Phát ban/phù mạch → ngừng thuốc nghi ngờ (amoxicillin…).','Levofloxacin: đau gân, hồi hộp (QT), rối loạn đường huyết ở người ĐTĐ. Clarithromycin + thuốc tim mạch: điện tim nếu có nguy cơ QT.','Warfarin: INR sau 3–5 ngày bắt đầu kháng sinh.'];
const TOC=['Kiểm tra diệt trừ ở MỌI bệnh nhân (VNAGE 19; ACG 2024): test hơi thở urê ¹³C (ưu tiên – VNAGE 21) hoặc kháng nguyên phân đơn dòng; nội soi nếu có chỉ định (loét dạ dày, MALT).','Thời điểm: ≥ 4 tuần sau khi kết thúc kháng sinh/bismuth VÀ đã ngừng PPI ≥ 2 tuần (có thể dùng kháng H2/antacid nếu cần triệu chứng).','Âm tính → diệt trừ thành công. Dương tính → phác đồ khác nhóm, KHÔNG lặp lại kháng sinh đã thất bại; ≥ 2 lần thất bại → kháng sinh đồ, chuyên khoa.'];
function rxText(rid,c){const L=drugLines(rid,c,HP.sel);const R=RG[rid];
 return ['ĐƠN THUỐC THAM KHẢO – DIỆT TRỪ H. PYLORI','Phác đồ: '+R.n+' ('+R.ph.reduce((a,p)=>a+p.d,0)+' ngày) – nguồn: '+R.src.map(k=>REFS[k]?REFS[k].org+' '+REFS[k].y:k).join(', '),''].concat(L.map((o,i)=>(i+1)+'. '+o.n+' '+(o.u==='viên'?'(viên phối hợp)':o.strn+' mg')+' – Số lượng: '+o.total+' viên'+'\n   Uống '+(o.u==='viên'?o.dose:f1(o.per,2))+' viên/lần × '+o.f+' lần/ngày'+(o.ph?' ('+o.ph+')':'')+' – '+o.t)).concat(['','Hướng dẫn: '+patientGuide(L).join(' '),'Tái khám: sau 3–5 ngày nếu tác dụng phụ; kiểm tra H. pylori ≥ 4 tuần sau khi hết thuốc và đã ngừng PPI ≥ 2 tuần.','— Bác sĩ đã đánh giá chỉ định, chống chỉ định, tương tác và chịu trách nhiệm kê đơn. Công cụ: ThS. BS. Thái Trần Phúc Thiện.']).join('\n');}
function hpDraw(){const el=document.getElementById('hpW');if(!el)return;const {chip,fld,grp}=U;
 const out=hpEngine(hpIn()),c=out.ctx;lastHP=out;const sc=(k,v,l,t)=>chip(W,'s',k+'|'+v,l,HP.s[k]===v,t||'',1),mc=(k,l,t)=>chip(W,'m',k,l,HP.m.has(k),t||'',0);
 let h='<div class="sec-t">'+ic('i-target')+'Thông tin bệnh nhân <small>chỉ đánh dấu khi có bất thường; ô trống = chưa nhập; không lưu thông tin định danh</small><span class="sp"><button class="ibtn" data-act="w:'+W+':reset~1">'+ic('i-reset','sm')+'Đặt lại</button></span></div>';
 h+='<div class="pfgrid">'+fld('hp_age','Tuổi','năm',HP.v.age)+fld('hp_wt','Cân nặng','kg',HP.v.wt)+fld('hp_crcl','CrCl','mL/phút',HP.v.crcl)+'</div>';
 h+=grp('Giới',sc('sex','m','Nam')+sc('sex','f','Nữ'),HP.s.sex?'':'chưa chọn');
 const ln=HP.s.line||'l1';h+=grp('Lần điều trị',chip(W,'line','l1','Lần đầu',ln==='l1','prio',1)+chip(W,'line','l2','Lần hai',ln==='l2','caut',1)+chip(W,'line','l3','Lần ba trở lên',ln==='l3','dang',1));
 if(ln!=='l1')h+=grp('Phác đồ đã THẤT BẠI',[['f_bqt','4 thuốc có bismuth'],['f_palb','PALB'],['f_cla','Có clarithromycin'],['f_levo','Có levofloxacin'],['f_met','Có metronidazole'],['f_conc','Đồng thời (không bismuth)'],['f_seqhyb','Nối tiếp/lai'],['f_hddt','Kép liều cao'],['f_vpz','Có vonoprazan'],['f_rif','Rifabutin']].map(x=>mc(x[0],x[1],'caut')).join(''));
 const src=HP.s.src||'vn';h+=grp('Hướng dẫn',chip(W,'src','vn','VNAGE 2022',src==='vn','',1)+chip(W,'src','acg','ACG 2024',src==='acg','',1));
 /* Yếu tố đặc biệt – thu gọn; tự mở khi có bất thường */
 const flags=[];const P=HP.s.pcn||'nr';if(P==='label'||P==='true')flags.push('dị ứng penicillin');
 if(['macro','quino','nitro'].some(k=>HP.m.has(k)))flags.push('tiền sử kháng sinh');if(['cla','levo','met'].some(k=>HP.s[k]))flags.push('kháng sinh đồ');
 if(HP.s.hep==='mod'||HP.s.hep==='sev'||(c.crcl!=null&&c.crcl<60))flags.push('gan/thận');if(HP.s.preg==='y')flags.push('thai kỳ');
 const meds=[...HP.m].filter(x=>x.startsWith('d_'));if(meds.length)flags.push(meds.length+' thuốc đang dùng');if(['etoh','tendon','noVpz','rifAvail'].some(k=>HP.m.has(k)))flags.push('khác');
 const xo=HP.xopen||flags.length>0;
 h+='<div class="hpx"><button class="hpxh" data-act="w:'+W+':xopen~1">'+(xo?'▾':'▸')+' <b>Yếu tố đặc biệt</b> <small>'+(flags.length?'đang có: '+flags.join(', '):'mặc định: không ghi nhận bất thường – bấm để mở khi bệnh nhân có bất thường')+'</small></button>';
 if(xo){const t3=(k,opts)=>opts.map(o=>chip(W,'s',k+'|'+o[0],o[1],(HP.s[k]||o[3])===o[0]||(o[0]==='nr'&&!HP.s[k]),o[2]||'',1)).join('');
  h+=grp('Dị ứng penicillin',t3('pcn',[['nr','Không ghi nhận'],['no','Đã hỏi – không dị ứng','prio'],['label','Có nhãn – chưa xác thực','caut'],['true','Dị ứng thật (phản vệ, mề đay…)','dang']]));
  h+=grp('Tiền sử dùng kháng sinh',mc('macro','Macrolid (clarithromycin, azithromycin…)')+mc('quino','Quinolon')+mc('nitro','Metronidazole/tinidazole'),'không chọn = không ghi nhận');
  h+=grp('Kháng sinh đồ / xét nghiệm phân tử',['cla','levo','met'].map(k=>'<span class="hpab">'+({cla:'Clarithromycin',levo:'Levofloxacin',met:'Metronidazole'})[k]+': '+t3(k,[['nr','Chưa biết'],['S','Nhạy','prio'],['R','Kháng','dang']])+'</span>').join(' '),'mặc định: chưa có kết quả');
  h+=grp('Gan',t3('hep',[['nr','Không ghi nhận'],['no','Đã đánh giá – bình thường','prio'],['mod','Suy gan nhẹ–vừa','caut'],['sev','Suy gan nặng','dang']]),'thận: nhập CrCl');
  if(HP.s.sex!=='m')h+=grp('Thai kỳ',t3('preg',[['nr','Chưa ghi nhận'],['n','Đã xác nhận không có thai/không cho bú','prio'],['y','Có thai/cho con bú','dang']]));
  h+=grp('Thuốc đang dùng',[['d_simva','Simvastatin/lovastatin'],['d_atorva','Atorvastatin'],['d_warf','Warfarin'],['d_doac','DOAC'],['d_clopi','Clopidogrel'],['d_qt','Thuốc kéo dài QT/QT dài'],['d_colch','Colchicin'],['d_cni','Ciclosporin/tacrolimus'],['d_steroid','Corticoid'],['d_chel','Antacid/Ca/Fe/Mg/kẽm'],['d_mtx','Methotrexat'],['d_ocp','Thuốc tránh thai'],['d_hiv','Thuốc kháng HIV'],['d_disulf','Disulfiram']].map(x=>mc(x[0],x[1])).join(''),'không chọn = không ghi nhận');
  h+=grp('Khác',mc('etoh','Uống rượu')+mc('tendon','Tiền sử bệnh gân do quinolon','dang')+mc('noVpz','Không có vonoprazan')+mc('rifAvail','Có rifabutin tại cơ sở'));}
 h+='</div>';
 h+='<div class="pout">';
 if(out.status==='miss')h+='<div class="note t-caut">'+ic('i-info','sm')+'<span><b>CHƯA ĐỦ DỮ LIỆU</b> – cần: '+out.missing.join('; ')+'.</span></div>';
 out.alerts.forEach(a=>h+='<div class="note t-'+a[0]+'">'+ic('i-alert','sm')+'<span>'+a[1]+'</span></div>');
 if(out.status==='ok'){
  h+=grp('Hiển thị',chip(W,'show','rec','Phác đồ phù hợp',HP.show==='rec','',1)+chip(W,'show','all','Tất cả 13 phác đồ',HP.show==='all','',1)+chip(W,'show','cmp','So sánh ('+HP.cmp.size+')',HP.show==='cmp','',1));
  const list=HP.show==='rec'?out.regs.filter(r=>['prio','salv','spec','alt','consult'].includes(r.st)):out.regs;
  if(HP.show==='cmp'){const ids=[...HP.cmp];if(!ids.length)h+='<p class="pnote">Chọn "So sánh" ở các phác đồ để đưa vào bảng.</p>';
   else{h+='<div class="mtw"><table class="mt"><thead><tr><th></th>'+ids.map(i=>'<th>'+RG[i].short+'</th>').join('')+'</tr></thead><tbody>';
    const row=(l,fn)=>'<tr><td><b>'+l+'</b></td>'+ids.map(i=>'<td>'+fn(i)+'</td>').join('')+'</tr>';const ev=i=>out.regs.find(r=>r.id===i);
    h+=row('Trạng thái',i=>STAT[ev(i).st][0])+row('Thuốc',i=>[...new Set(drugLines(i,c,HP.sel).map(o=>o.n.split(' (')[0]))].join(' + '))+row('Số ngày',i=>RG[i].ph.reduce((a,p)=>a+p.d,0))+row('Viên/ngày',i=>{const L=drugLines(i,c,HP.sel);return f1(Math.max(...RG[i].ph.map((p,pi)=>L.filter(o=>o.key.split(':')[1]==pi).reduce((a,o)=>a+o.per*o.f,0))),1)+' (tối đa)';})+row('Tổng số viên',i=>drugLines(i,c,HP.sel).reduce((a,o)=>a+o.total,0))+row('Có amoxicillin',i=>usesD(i,'amox')?'Có':'Không')+row('Lý do',i=>'<small>'+ev(i).why+'</small>')+row('Nguồn',i=>RG[i].src.map(k=>REFS[k]?REFS[k].org+' '+REFS[k].y:k).join(', '));
    h+='</tbody></table></div>';}}
  else list.forEach(r=>{const R=RG[r.id],S=STAT[r.st],op=HP.open===r.id;
   h+='<div class="pdc t-'+S[1]+'"><div class="pdh"><span class="xtag t-'+S[1]+'">'+S[0]+'</span> <b>'+R.n+'</b><span class="sp"><button class="ibtn" data-act="w:'+W+':cmp~'+r.id+'">'+(HP.cmp.has(r.id)?'✓ ':'')+'So sánh</button> <button class="ibtn" data-act="w:'+W+':open~'+r.id+'">'+(op?'Thu gọn':'Chi tiết')+'</button></span></div>';
   h+='<p class="pnote"><b>Lý do:</b> '+r.why+'</p>'+(r.B.length>1?'<p class="pnote" style="color:#b42318">'+r.B.slice(1).join(' ')+'</p>':'')+(r.W.length?'<ul class="mtl">'+r.W.map(x=>'<li>⚠ '+x+'</li>').join('')+'</ul>':'');
   if(op){h+='<p class="pnote"><small>'+R.note+'</small></p>'+regDetail(r.id,c);
    if(['prio','salv','spec','alt','consult'].includes(r.st)){h+='<div class="hprx"><div class="grp-l"><b>Xác nhận an toàn trước khi tạo đơn</b> <small>"không ghi nhận" chưa phải "đã xác nhận không có"</small></div>'+out.safety.map(x=>x[0]==='pcn'||x[0]==='preg'?'<div class="hpsf'+(x[2]?' ok':'')+'">'+(x[2]?'✓ ':'✗ ')+x[1]+(x[2]?'':' – mở "Yếu tố đặc biệt" để chọn')+'</div>':chip(W,'m',x[0]==='meds'?'medrev':'organrev',(x[0]==='meds'?'Đã rà soát thuốc đang dùng':'Đã đánh giá chức năng gan, thận')+(x[2]&&x[0]==='organ'&&!HP.m.has('organrev')?' (đã nhập CrCl + gan)':''),x[2],'prio',0)).join('');
     if(!out.safeOK)h+='<div class="note t-caut">'+ic('i-info','sm')+'<span>Chưa đủ xác nhận an toàn – chưa tạo đơn.</span></div>';
     else h+=chip(W,'conf','1','Tôi đã đánh giá chỉ định, chống chỉ định, tương tác – tạo đơn tham khảo',HP.conf,'prio',0);
     if(HP.conf&&out.safeOK){h+='<pre class="hppre">'+esc(rxText(r.id,c))+'</pre><button class="ibtn" data-act="w:'+W+':copy~'+r.id+'">'+ic('i-copy','sm')+'Sao chép đơn</button>';}h+='</div>';}
    h+='<details class="pdd"><summary>Hướng dẫn bệnh nhân</summary><ul class="mtl">'+patientGuide(drugLines(r.id,c,HP.sel)).map(x=>'<li>'+x+'</li>').join('')+'</ul></details>';}
   h+='</div>';});
  h+='<details class="pdd"><summary>Theo dõi tác dụng phụ</summary><ul class="mtl">'+MON.map(x=>'<li>'+x+'</li>').join('')+'</ul></details><details class="pdd" open><summary>Kiểm tra H. pylori sau điều trị</summary><ul class="mtl">'+TOC.map(x=>'<li>'+x+'</li>').join('')+'</ul></details>';
  h+='<p class="pnote"><small>Phân loại: Ưu tiên / Thay thế / Cứu vãn / Chỉ khi có kháng sinh đồ / Cũ – không thường quy / Không phù hợp. Mỗi phác đồ dùng liều của MỘT nguồn ghi kèm; liều PPI chuẩn (biến thể ACG, phác đồ cũ) theo bảng ACG 2024: lansoprazole 30, omeprazole 20, pantoprazole 40, rabeprazole 20, esomeprazole 20 mg × 2 lần/ngày. Tên thương mại chỉ tham khảo – kiểm tra danh mục khoa dược. Chưa có văn bản Bộ Y tế riêng về H. pylori được xác minh trong công cụ này – dùng VNAGE 2022 làm chuẩn trong nước.</small></p>';}
 h+='</div>';el.innerHTML=h;}
EXTW[W]={html:()=>'<div class="card pw" id="hpW"></div>',after(){const el=document.getElementById('hpW');if(!el)return;hpDraw();U.bindInputs(el,()=>HP.v,hpDraw);},
 act(x){const i=x.indexOf('~'),k=x.slice(0,i),val=x.slice(i+1);
  if(k==='reset'){HP=H0();const el=document.getElementById('hpW');if(el)el.querySelectorAll('input').forEach(i=>i.value='');}
  else if(k==='s'){const [kk,vv]=val.split('|');HP.s[kk]=vv==='nr'?null:(HP.s[kk]===vv?null:vv);HP.conf=false;}
  else if(k==='line'||k==='src'){HP.s[k]=val;HP.conf=false;if(k==='line'&&val==='l1')[...HP.m].filter(x=>x.startsWith('f_')).forEach(x=>HP.m.delete(x));}
  else if(k==='xopen'){HP.xopen=!HP.xopen;}
  else if(k==='m'){HP.m.has(val)?HP.m.delete(val):HP.m.add(val);HP.conf=false;}
  else if(k==='ppi'){HP.sel.ppi=val;HP.sel.str={};}
  else if(k==='str'){const [kk,vv]=val.split('|');HP.sel.str[kk]=Number(vv);}
  else if(k==='alt'){const [kk,vv]=val.split('|');HP.sel.alt[kk]=Number(vv);}
  else if(k==='altf'){const [kk,vv]=val.split('|');HP.sel.altf[kk]=Number(vv);}
  else if(k==='altdf'){const [kk,vv]=val.split('|');HP.sel.altdf[kk]=vv.split(',').map(Number);}
  else if(k==='open'){HP.open=HP.open===val?null:val;HP.conf=false;}
  else if(k==='cmp'){HP.cmp.has(val)?HP.cmp.delete(val):HP.cmp.add(val);}
  else if(k==='show')HP.show=val;
  else if(k==='conf')HP.conf=!HP.conf;
  else if(k==='copy'){copyText(rxText(val,lastHP.ctx),'Đã sao chép đơn tham khảo.');return;}
  hpDraw();}};
const d=D.hp;if(d&&d.tabs){d.tabs=d.tabs.filter(t=>t[0]!=='hpplan');d.tabs.unshift(['hpplan','CHỌN PHÁC ĐỒ THEO BỆNH NHÂN','i-amb','dang',{widget:W}]);d.planTab='hpplan';d.defView='t:hpplan';d.refs=[...new Set(['vnage22','acg_hp24','maas6','acg_hp17','toronto16','asean18',...(d.refs||[])])];d.diff=[{k:'Phác đồ đầu tay',intl:'ACG 2024 và Maastricht VI: 4 thuốc có bismuth × 14 ngày khi chưa biết nhạy cảm; ACG 2024 thêm rifabutin bộ ba, vonoprazan kép là thay thế.',vn:'VNAGE 2022: PTMB (PPI + tetracyclin + metronidazole + bismuth) × 14 ngày là ưu tiên; PALB thay thế; không dùng 3 thuốc clarithromycin; không cân nhắc rifabutin.'},{k:'Liều tetracyclin trong BQT',intl:'ACG 2024: 500 mg × 4 lần/ngày.',vn:'VNAGE 2022: 500 mg × 3 lần/ngày.'}];}
})();
