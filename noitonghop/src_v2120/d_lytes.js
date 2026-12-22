/* ===================== v2.10.0 – 6 PHÂN HỆ HỖ TRỢ QUYẾT ĐỊNH: HẠ/TĂNG NATRI, HẠ/TĂNG KALI, ĐÁI THÁO ĐƯỜNG, HẠ ĐƯỜNG HUYẾT =====================
   Dùng chung một hồ sơ bệnh nhân (LY) cho cả 6 phân hệ → liên kết đa phân hệ, phát hiện xung đột điều trị.
   Liều chỉ lấy từ guideline/tờ HDSD có trích dẫn; mục chưa đối chiếu trực tiếp gắn rv (Chờ kiểm duyệt).
   Tác giả: ThS. BS. Thái Trần Phúc Thiện. Công cụ hỗ trợ – không tự kê đơn, không tự chẩn đoán. */
Object.assign(REFS,{
 ese14:{t:'Spasovski G et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia (ESE/ESICM/ERBP). Eur J Endocrinol 2014;170(3):G1–G47; Nephrol Dial Transplant 2014;29(Suppl 2):i1–i39',org:'ESE/ESICM/ERBP',y:2014,url:'https://doi.org/10.1530/EJE-13-1020',v:'ok'},
 verb13:{t:'Verbalis JG et al. Diagnosis, evaluation, and treatment of hyponatremia: expert panel recommendations. Am J Med 2013;126(10 Suppl 1):S1–S42 – giới hạn tăng Na 10–12 mmol/L/24 giờ, 18/48 giờ; nguy cơ ODS cao: 8 mmol/L/24 giờ',org:'US Expert Panel',y:2013,url:'https://doi.org/10.1016/j.amjmed.2013.07.006',v:'ok'},
 adro_hypo:{t:'Adrogué HJ, Madias NE. Hyponatremia. N Engl J Med 2000;342:1581–1589 – công thức ΔNa = (Na dịch truyền − Na máu)/(TBW + 1)',org:'NEJM',y:2000,v:'ok'},
 adro_hyper:{t:'Adrogué HJ, Madias NE. Hypernatremia. N Engl J Med 2000;342:1493–1499 – thiếu hụt nước, TBW theo tuổi/giới, tốc độ hạ Na',org:'NEJM',y:2000,v:'ok'},
 avp22:{t:'Arima H et al. Changing the name of diabetes insipidus: a position statement of the Working Group for Renaming Diabetes Insipidus. J Clin Endocrinol Metab 2023;108:1–3 (AVP-D: thiếu hụt AVP; AVP-R: đề kháng AVP)',org:'Endocrine Societies',y:2022,v:'ok'},
 sps_k:{t:'NHS Specialist Pharmacy Service – Hypokalaemia; Intravenous potassium: nồng độ ngoại vi ≤ 40 mmol/L, tốc độ thường ≤ 10 mmol/giờ, > 20 mmol/giờ cần monitor tim; phân độ nhẹ 3,0–3,5, vừa 2,5–2,9, nặng < 2,5',org:'NHS SPS',y:2024,url:'https://www.sps.nhs.uk/articles/hypokalaemia/',v:'ok'},
 wa_k:{t:'WA Country Health Service – Potassium Supplementation Procedure: ngoại vi ≤ 10 mmol/giờ, trung tâm ≤ 20 mmol/giờ, monitor tim khi > 10 mmol/giờ; uống là đường ưu tiên',org:'WACHS',y:2023,v:'ok'},
 ada26:{t:'American Diabetes Association. Standards of Care in Diabetes—2026. Diabetes Care 2026;49(Suppl 1) – chẩn đoán (S2), mục tiêu đường huyết và hạ đường huyết (S6), thuốc (S9), CKD (S11), người cao tuổi (S13)',org:'ADA',y:2026,v:'ok'},
 ada_t1:{t:'Holt RIG et al. The management of type 1 diabetes in adults. A consensus report by ADA and EASD. Diabetologia 2021;64:2609–2652 / Diabetes Care 2021;44:2589–2625 – C-peptide < 200 pmol/L gợi ý type 1, > 600 gợi ý type 2',org:'ADA/EASD',y:2021,v:'ok'},
 ada_crisis24:{t:'Umpierrez GE et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care 2024;47:1257–1275 (DKA, HHS, DKA đường huyết bình thường do SGLT2i)',org:'ADA/EASD/JBDS/AACE/DTS',y:2024,v:'ok'},
 jbds_hypo:{t:'JBDS-IP. The hospital management of hypoglycaemia in adults with diabetes mellitus (JBDS 01, bản sửa đổi 2021–2023): ý thức tốt 15–20 g carbohydrate nhanh; nặng/không nuốt được 75–100 mL glucose 20% hoặc 150–200 mL glucose 10% trong 15 phút, glucagon 1 mg IM khi không có đường truyền; kiểm tra lại sau 10 phút',org:'JBDS',y:2023,v:'ok'},
 es_hypo09:{t:'Cryer PE et al. Evaluation and management of adult hypoglycemic disorders: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab 2009;94:709–728 (tam chứng Whipple; xét nghiệm trong cơn ở người không ĐTĐ)',org:'Endocrine Society',y:2009,v:'ok'},
 easl18:{t:'EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis. J Hepatol 2018;69:406–460 (hạ natri: ngừng lợi tiểu khi Na < 125)',org:'EASL',y:2018,v:'ok'},
 dtqg:{t:'Dược thư Quốc gia Việt Nam (Bộ Y tế) – đối chiếu hàm lượng, dạng bào chế tại Việt Nam',org:'Bộ Y tế',y:2022,v:'chk'}
});
(()=>{
const R0=RENALX,RXD=R0.RXD,STS=R0.STS,U=R0.ui;
const nv=v=>{if(v==null)return null;const s=String(v).trim().replace(',','.');if(s==='')return null;const n=Number(s);return isFinite(n)?n:null;};
const f1=(x,d=1)=>x==null?'–':Number(x).toLocaleString('vi-VN',{maximumFractionDigits:d,minimumFractionDigits:0});
const R=(status,why,extra)=>Object.assign({status,why},extra||{});
/* ---------- thuốc/biện pháp mới (dùng chung RXD) ---------- */
Object.assign(RXD,{
 nacl3:{n:'NaCl 3% (ưu trương) – bolus',cls:'Dịch ưu trương (513 mmol Na/L)',str:'NaCl 3%; pha từ NaCl 10%/NaCl 0,9% theo quy trình khoa',start:'150 mL truyền TM trong 20 phút (hoặc ≈ 2 mL/kg)',maint:'Triệu chứng nặng: kiểm tra Na sau 20 phút, nhắc lại 150 mL tối đa 2 lần nữa đến khi Na tăng 5 mmol/L hoặc hết triệu chứng',max:'Dừng khi: hết triệu chứng, hoặc Na tăng 10 mmol/L (tổng), hoặc Na đạt 130 mmol/L',route:'Truyền TM (ngoại vi được với bolus ngắn)',rate:'150 mL/20 phút',ci:'Hạ Na mạn KHÔNG triệu chứng; giả hạ Na/hạ Na ưu trương; quá tải dịch nặng chưa kiểm soát (cân nhắc lợi/hại khi có triệu chứng nặng)',stop:'Na tăng ≥ giới hạn 24 giờ; hết triệu chứng',lab:'Na sau 20 phút mỗi bolus; sau đó 6, 12 giờ và hằng ngày',src:['ese14','verb13']},
 nacl09:{n:'NaCl 0,9%',cls:'Dịch đẳng trương',str:'Chai 500, 1000 mL',start:'Hạ Na giảm thể tích: 0,5–1 mL/kg/giờ; sốc: bù dịch theo phác đồ hồi sức',route:'Truyền TM',ci:'Hạ Na thể tích bình thường (SIAD – có thể làm hạ Na nặng thêm); quá tải dịch, suy tim, xơ gan cổ trướng',stop:'Đã bù đủ thể tích – nguy cơ lợi niệu nước tự do làm Na tăng nhanh',lab:'Na mỗi 4–6 giờ trong 24 giờ đầu',src:['ese14']},
 d5w:{n:'Glucose 5% (nước tự do)',cls:'Dịch nhược trương (không natri)',str:'Chai 500, 1000 mL',start:c=>c&&c.mod==='hypona'?'Hạ Na trở lại khi tăng quá nhanh: 10 mL/kg trong 1 giờ, kiểm Na sau 1 giờ (ESE)':'Theo tốc độ tính ở mục Truy vết, cộng lượng mất tiếp diễn',route:'Truyền TM',ci:'Tăng đường huyết không kiểm soát; phù não do hạ Na',stop:'Na giảm vượt giới hạn; tăng đường huyết',lab:'Na mỗi 2–4 giờ khi điều chỉnh; glucose máu (nhất là ĐTĐ)',src:['ese14','adro_hyper']},
 nacl045:{n:'NaCl 0,45%',cls:'Dịch nhược trương (77 mmol Na/L)',str:'Chai 500 mL (hoặc pha theo quy trình khoa)',start:'Theo tốc độ tính ở mục Truy vết',route:'Truyền TM',ci:'Phù não; hạ Na',lab:'Na mỗi 4–6 giờ',src:['adro_hyper']},
 oralw:{n:'Nước đường uống/qua sonde',cls:'Bù nước tự do',start:'Theo lượng thiếu hụt và lượng mất tiếp diễn, chia nhiều lần',route:'Uống/sonde dạ dày',ci:'Không nuốt được an toàn; nôn; tắc ruột',lab:'Na mỗi 6–12 giờ',src:['adro_hyper']},
 frestr:{n:'Hạn chế dịch nhập',cls:'Biện pháp không dùng thuốc',start:'Tổng dịch (mọi nguồn) thấp hơn lượng nước tiểu 24 giờ khoảng 500 mL (thường 500–1000 mL/ngày)',route:'Ăn uống',ci:'Hạ Na giảm thể tích; xuất huyết dưới nhện (tránh hạn chế dịch)',stop:'Không đáp ứng sau 24–48 giờ → bậc hai',lab:'Na hằng ngày',src:['ese14','verb13']},
 urea:{n:'Urea uống',cls:'Tăng thải nước qua thẩm thấu',str:'Gói (sản phẩm dùng trong SIAD) – hạn chế tại Việt Nam',start:'0,25–0,50 g/kg/ngày',route:'Uống (pha nước/nước cam)',ci:'Xơ gan nặng, suy thận nặng (tăng ure)',lab:'Na, ure sau 24–48 giờ',rv:true,src:['ese14']},
 tolv:{n:'Tolvaptan (đối kháng thụ thể V2)',cls:'Vaptan',str:'Viên 15, 30 mg',start:'15 mg/ngày, khởi trị tại bệnh viện',max:'60 mg/ngày',route:'Uống',ci:'Bệnh gan (FDA cảnh báo tổn thương gan); hạ Na cần điều chỉnh khẩn; giảm thể tích; vô niệu; không uống được nước khi khát',stop:'Na tăng > 8–10 mmol/L/24 giờ',lab:'Na mỗi 6–8 giờ trong 24–48 giờ đầu',rv:true,src:['verb13']},
 ddavp_ov:{n:'Desmopressin – kiểm soát điều chỉnh quá nhanh',cls:'Đồng vận thụ thể V2',str:'Ống 4 µg/mL (TM/dưới da)',start:'2 µg TM',freq:'Không nhắc lại sớm hơn mỗi 8 giờ',route:'Tiêm TM',ci:'Không có giám sát Na sát',stop:'Theo bác sĩ hồi sức/thận/nội tiết',lab:'Na mỗi 1–2 giờ',src:['ese14']},
 ddavp_cdi:{n:'Desmopressin – đái tháo nhạt trung ương (AVP-D)',cls:'Đồng vận thụ thể V2',str:'Viên 0,1; 0,2 mg; xịt mũi; ống tiêm',start:'Liều thấp, chỉnh theo lượng nước tiểu và Na – theo chuyên khoa nội tiết',route:'Uống/xịt mũi/tiêm',ci:'Đái tháo nhạt do thận (AVP-R) – không hiệu quả',stop:'Hạ Na; giữ nước',lab:'Na sau 12–24 giờ, cân nặng, lượng nước tiểu',rv:true,src:['avp22','adro_hyper']},
 kcl_po:{n:'Kali clorid uống',cls:'Bổ sung kali',str:'Viên 600 mg (≈ 8 mmol K); KCl 1 g ≈ 13,4 mmol K',start:c=>c&&c.kHeavyRenal?'CKD G4–G5/AKI: liều nhỏ (≈ 10–20 mmol/lần), kiểm K sau 24 giờ':'20–40 mmol/lần, 2–4 lần/ngày tùy mức thiếu (thường 40–100 mmol/ngày)',route:'Uống sau ăn, uống nhiều nước',freq:'2–4 lần/ngày',ci:'Tăng K; vô niệu; tắc nghẽn tiêu hóa (viên)',stop:'K ≥ 4,0 (≥ 4,0–4,5 ở bệnh tim/digoxin)',lab:'K sau 24–72 giờ',rv:true,src:['sps_k','dtqg']},
 kcl_iv:{n:'Kali clorid truyền TM',cls:'Bổ sung kali (thuốc nguy cơ cao)',str:'Ống KCl 10% 10 mL = 1 g = 13,4 mmol K – CHỈ DÙNG SAU KHI PHA LOÃNG',start:c=>c&&c.kHeavyRenal?'CKD G4–G5/AKI/thiểu niệu: 10 mmol/giờ hoặc chậm hơn, kiểm K sau mỗi 10–20 mmol':'Ngoại vi: ≤ 10 mmol/giờ; nồng độ ≤ 40 mmol/L',max:'Ngoại vi 10 mmol/giờ (không monitor); > 10 mmol/giờ: monitor tim liên tục; đường truyền trung tâm ≤ 20 mmol/giờ',mix:'Pha trong NaCl 0,9% (tránh pha trong glucose – làm K giảm thêm do insulin); ngoại vi ≤ 40 mmol/L (≈ 3 ống KCl 10%/1000 mL)',route:'Truyền TM qua bơm/máy truyền',rate:'≤ 10 mmol/giờ ngoại vi',ci:'TIÊM TM TRỰC TIẾP KCl đậm đặc (gây ngừng tim); tăng K; vô niệu chưa có chỉ định chuyên khoa',stop:'K ≥ 3,5–4,0; nhịp tim bất thường; đau/viêm tĩnh mạch',lab:'K sau 1–2 giờ khi truyền nhanh, sau mỗi 20–40 mmol; Mg; điện tim',src:['sps_k','wa_k']},
 mgso4:{n:'Magnesi sulfat',cls:'Bổ sung magnesi',str:'Ống 15% 10 mL (1,5 g)',start:'Theo bài Hạ magnesi máu (liều theo mức Mg, chức năng thận)',route:'Truyền TM/uống',ci:'Suy thận nặng (giảm liều, theo dõi Mg)',lab:'Mg, K sau bổ sung',rv:true,src:['sps_k']},
 cacl:{n:'Calci clorid 10%',cls:'Ổn định màng tế bào cơ tim',str:'Ống 10 mL (6,8 mmol Ca)',start:'10 mL TM trong 5 phút (≈ 30 mL calci gluconat 10%)',route:'Đường TM lớn/trung tâm (gây hoại tử nếu thoát mạch)',ci:'Đang dùng digoxin (truyền chậm 20 phút); tăng calci',src:['ukka_k26']},
 kbind_note:{n:'Lợi tiểu quai để thải kali',cls:'Lợi tiểu quai',start:'Chỉ khi còn bài niệu và không giảm thể tích',route:'TM',ci:'Vô niệu; giảm thể tích',src:['ukka_k26']},
 cho15:{n:'Carbohydrate hấp thu nhanh đường uống',cls:'Điều trị hạ đường huyết – tỉnh, nuốt được',str:'Glucose 15–20 g: viên glucose, nước đường (3–4 thìa cà phê đường hòa nước), nước ngọt có đường 150–200 mL',start:'15–20 g',maint:'Kiểm tra đường huyết sau 10–15 phút; còn < 70 mg/dL (3,9 mmol/L) → nhắc lại, tối đa 3 lần',route:'Uống',ci:'Rối loạn ý thức/không nuốt được an toàn (nguy cơ hít sặc); CKD/tăng K: tránh nước ép trái cây giàu kali',stop:'Đường huyết ≥ 70 mg/dL → bữa ăn/carbohydrate tác dụng kéo dài 20 g (40 g nếu đã tiêm glucagon)',lab:'Đường huyết mao mạch sau 10–15 phút',src:['ada26','jbds_hypo']},
 glucIV:{n:'Glucose truyền TM (hạ đường huyết nặng)',cls:'Điều trị hạ đường huyết – không uống được',str:'Glucose 10%, 20%, 30% (Việt Nam); tránh 50% (thoát mạch)',start:'15–20 g glucose trong 10–15 phút: 150–200 mL glucose 10% HOẶC 75–100 mL glucose 20% (JBDS); glucose 30%: ≈ 50–65 mL qua tĩnh mạch lớn',maint:'Kiểm tra sau 10 phút; còn < 70 mg/dL (3,9 mmol/L) → nhắc lại; sau đó glucose 10% duy trì nếu nhịn ăn/nguy cơ tái phát',route:'Truyền TM',rate:'Trong 10–15 phút',ci:'Không có',stop:'Tỉnh, ăn được',lab:'Đường huyết sau 10 phút, sau đó mỗi 1–2 giờ',src:['jbds_hypo','ada26']},
 gluc10inf:{n:'Glucose 10% truyền duy trì',cls:'Phòng tái hạ đường huyết',start:c=>c&&c.mod==='hyperk'?'50 mL/giờ trong 5 giờ sau insulin–glucose khi đường huyết trước điều trị < 7 mmol/L (126 mg/dL) – UKKA':'Theo đường huyết (thường 50–100 mL/giờ) khi nhịn ăn hoặc nguy cơ tái hạ đường huyết kéo dài',route:'Truyền TM',ci:'Quá tải dịch (cân nhắc nồng độ cao hơn, thể tích nhỏ hơn)',lab:'Đường huyết mỗi 1–2 giờ',src:['ukka_k26','jbds_hypo']},
 glucagon:{n:'Glucagon',cls:'Hormon tăng đường huyết',str:'Bộ tiêm 1 mg; xịt mũi 3 mg',start:'1 mg tiêm bắp/dưới da (một lần) hoặc 3 mg xịt mũi',route:'Tiêm bắp/dưới da/xịt mũi',ci:'U tủy thượng thận',stop:'Kém hiệu quả: hạ đường huyết do sulfonylurea, suy gan, nghiện rượu, nhịn đói kéo dài (cạn glycogen)',lab:'Đường huyết sau 10–15 phút; nôn sau tiêm – nằm nghiêng',src:['ada26','jbds_hypo']},
 octreo:{n:'Octreotide (hạ đường huyết do sulfonylurea)',cls:'Đồng đẳng somatostatin – ức chế tiết insulin',str:'Ống 50, 100 µg/mL',start:'50 µg tiêm dưới da mỗi 6 giờ (dùng ngoài chỉ định trong tờ HDSD)',route:'Tiêm dưới da',dur:'Đến khi không còn tái hạ đường huyết sau ngừng glucose',ci:'Quá mẫn',lab:'Đường huyết mỗi giờ',rv:true,src:['es_hypo09']},
 lira:{n:'Liraglutide (GLP-1 RA)',cls:'Đồng vận thụ thể GLP-1',str:'Bút 6 mg/mL',start:'0,6 mg/ngày × ≥ 1 tuần',maint:'1,2 mg/ngày',max:'1,8 mg/ngày',route:'Tiêm dưới da',freq:'1 lần/ngày',renal:'Không chỉnh liều; bệnh thận giai đoạn cuối: kinh nghiệm hạn chế – không khuyến cáo (tờ HDSD châu Âu)',ci:'Tiền sử bản thân/gia đình ung thư tuyến giáp thể tủy, MEN2; viêm tụy',ae:'Buồn nôn, nôn, tiêu chảy → mất nước/AKI',ia:'Không phối hợp DPP-4i',rv:true,src:['ada26','kdigo_dm22']},
 dula:{n:'Dulaglutide (GLP-1 RA)',cls:'Đồng vận thụ thể GLP-1',str:'Bút 0,75; 1,5 mg',start:'0,75–1,5 mg/tuần',maint:'1,5 mg/tuần',max:'4,5 mg/tuần',route:'Tiêm dưới da',freq:'1 lần/tuần',renal:'Không chỉnh liều; bệnh thận giai đoạn cuối: kinh nghiệm hạn chế',ci:'Như liraglutide',ae:'Tiêu hóa; mất nước',ia:'Không phối hợp DPP-4i',rv:true,src:['ada26','kdigo_dm22']},
 sita:{n:'Sitagliptin (DPP-4i)',cls:'Ức chế DPP-4',str:'Viên 25, 50, 100 mg',start:c=>c&&(c.dial||c.eg!=null&&c.eg<30)?'25 mg/ngày (eGFR < 30, lọc máu – dùng không phụ thuộc giờ lọc)':c&&c.eg!=null&&c.eg<45?'50 mg/ngày (eGFR 30–44)':'100 mg/ngày (eGFR ≥ 45)',route:'Uống',freq:'1 lần/ngày',renal:'eGFR ≥ 45: 100 mg; 30–44: 50 mg; < 30 và lọc máu: 25 mg (tờ HDSD)',ci:'Tiền sử viêm tụy; phối hợp GLP-1 RA',ae:'Ít hạ đường huyết khi dùng đơn độc',rv:true,src:['ada26','kdigo_dm22']},
 lina:{n:'Linagliptin (DPP-4i)',cls:'Ức chế DPP-4',str:'Viên 5 mg',start:'5 mg/ngày – KHÔNG chỉnh liều theo eGFR/lọc máu',route:'Uống',freq:'1 lần/ngày',renal:'Thải qua mật – không chỉnh liều',ci:'Phối hợp GLP-1 RA',src:['ada26','kdigo_dm22']},
 vilda:{n:'Vildagliptin (DPP-4i)',cls:'Ức chế DPP-4',str:'Viên 50 mg',start:c=>c&&(c.dial||c.eg!=null&&c.eg<50)?'50 mg × 1 lần/ngày (eGFR < 50, kể cả lọc máu)':'50 mg × 2 lần/ngày',route:'Uống',renal:'eGFR < 50: 50 mg/ngày (tờ HDSD châu Âu)',ci:'Suy gan (ALT/AST > 3 lần); phối hợp GLP-1 RA',lab:'Men gan trước điều trị, định kỳ',rv:true,src:['ada26']},
 glic:{n:'Gliclazide MR (sulfonylurea)',cls:'Sulfonylurea',str:'Viên MR 30, 60 mg',start:'30 mg/ngày (bữa sáng)',maint:'Chỉnh mỗi 2–4 tuần',max:'120 mg/ngày',route:'Uống',renal:'Suy thận nhẹ–vừa: dùng liều thấp, theo dõi sát; suy thận NẶNG: chống chỉ định (tờ HDSD)',ci:'Suy thận nặng (eGFR < 30), lọc máu; suy gan nặng; ĐTĐ type 1; DKA',ae:'Hạ đường huyết (kéo dài ở người cao tuổi, CKD)',rv:true,src:['ada26','kdigo_dm22']},
 glim:{n:'Glimepiride (sulfonylurea)',cls:'Sulfonylurea',str:'Viên 1, 2, 4 mg',start:'1 mg/ngày',max:'Thường ≤ 4 mg/ngày ở CKD',route:'Uống',renal:'Suy thận: khởi 1 mg, chỉnh chậm; suy thận NẶNG: chống chỉ định (tờ HDSD châu Âu)',ci:'Suy thận nặng, lọc máu; suy gan nặng; ĐTĐ type 1',ae:'Hạ đường huyết kéo dài (chất chuyển hóa thải qua thận)',rv:true,src:['ada26']},
 insbas:{n:'Insulin nền (glargine/detemir/degludec hoặc NPH)',cls:'Insulin nền',str:'Bút 100 đv/mL',start:c=>c&&c.t1?'ĐTĐ type 1: tổng liều 0,4–1,0 đv/kg/ngày, khoảng 50% là insulin nền – chuyên khoa':c&&(c.dial||c.eg!=null&&c.eg<30)?'10 đv/ngày hoặc 0,1–0,2 đv/kg/ngày – CKD G4–G5/lọc máu chọn mức THẤP, chỉnh chậm':'10 đv/ngày hoặc 0,1–0,2 đv/kg/ngày (ADA)',maint:'Tăng 2 đv mỗi 3 ngày đến đạt đích đường huyết đói, không hạ đường huyết; hạ đường huyết không rõ nguyên nhân → giảm 10–20%',route:'Tiêm dưới da',freq:'1 lần/ngày (NPH 1–2 lần)',renal:'Thanh thải insulin giảm khi eGFR thấp → nhu cầu thường giảm; không có công thức giảm cố định',ci:'Hạ đường huyết',lab:'Đường huyết đói hằng ngày khi chỉnh liều',src:['ada26','kdigo_dm22']},
 insbol:{n:'Insulin bữa ăn (nhanh/regular)',cls:'Insulin bữa ăn',str:'Bút/lọ 100 đv/mL',start:'4 đv hoặc 10% liều nền trước bữa ăn lớn nhất (ADA)',maint:'Tăng 1–2 đv hoặc 10–15% mỗi 1–2 lần/tuần theo đường huyết sau ăn/trước bữa kế',route:'Tiêm dưới da trước ăn',ci:'Không ăn được – bỏ liều bữa đó',lab:'Đường huyết trước các bữa ăn, trước ngủ',src:['ada26']},
 inspremix:{n:'Insulin trộn sẵn (premix)',cls:'Insulin trộn',str:'30/70, 25/75, 50/50',start:'Chia 2 lần trước ăn sáng/tối theo liều nền hiện có (chuyển 1:1 tổng liều nền, chia 2/3 sáng – 1/3 tối)',route:'Tiêm dưới da',ci:'Bữa ăn không đều (nguy cơ hạ đường huyết)',lab:'Đường huyết trước bữa sáng, tối',rv:true,src:['ada26']}
});
/* ---------- bối cảnh dùng chung ---------- */
const RENAL=[['norm','eGFR ≥ 60'],['G3','G3 (30–59)'],['G4','G4 (15–29)'],['G5','G5 chưa lọc máu'],['HD','Chạy thận nhân tạo'],['PD','Lọc màng bụng']];
const LIM={age:[16,110],wt:[25,300],na:[90,200],k:[1,10],gl:[10,2000],posm:[150,450],uosm:[30,1500],una:[0,300],uk:[0,300],urea:[0.5,80],mg:[0.1,5],hco3:[2,50],ph:[6.6,7.8],a1c:[3,20],egfr:[1,150],uo:[0,15000],uoh:[0,2000],hrs:[0.1,96],na0:[90,200],cpep:[0,5000],fpg:[10,2000],ogtt:[10,2000],rpg:[10,2000],bmi:[12,80],sbp:[40,300],hr:[20,250],gcs:[3,15],ins_h:[0,72]};
function lyCtx(I){const v=I.v||{},s=I.s||{},m=new Set(I.m||[]),warn=[];
 const g=k=>{const x=nv(v[k]);if(x==null)return null;const lim=LIM[k];if(lim&&(x<lim[0]||x>lim[1])){warn.push('Giá trị '+k.toUpperCase()+' = '+v[k]+' ngoài giới hạn sinh lý ('+lim[0]+'–'+lim[1]+') – không dùng, kiểm tra lại đơn vị/nhập liệu.');return null;}return x;};
 const gu=s.gu||'mg';const glc=k=>{let x=nv(v[k]);if(x==null)return null;const mg=gu==='mg'?x:x*18;if(mg<10||mg>2000){warn.push('Đường huyết '+v[k]+' '+(gu==='mg'?'mg/dL':'mmol/L')+' ngoài giới hạn – kiểm tra đơn vị.');return null;}return mg;};
 const c={v,s,m,warn,has:k=>m.has(k),on:k=>m.has('d_'+k),age:g('age'),wt:g('wt'),sex:s.sex||null,renal:s.renal||null,eg:g('egfr'),Na:g('na'),K:g('k'),Mg:g('mg'),HCO3:g('hco3'),PH:g('ph'),Posm:g('posm'),Uosm:g('uosm'),UNa:g('una'),UK:g('uk'),Urea:g('urea'),UO:g('uo'),UOH:g('uoh'),HRS:g('hrs'),NA0:g('na0'),A1c:g('a1c'),CPEP:g('cpep'),BMI:g('bmi'),SBP:g('sbp'),HR:g('hr'),GCS:g('gcs'),
  GL:glc('gl'),FPG:glc('fpg'),OGTT:glc('ogtt'),RPG:glc('rpg'),gu};
 c.dial=c.renal==='HD'||c.renal==='PD'?c.renal:null;
 if(c.eg==null&&c.renal){c.eg={norm:null,G3:null,G4:22,G5:10}[c.renal]??null;c.egEst=true;}
 if(c.eg!=null&&c.dial)warn.push('Đã chọn lọc máu – eGFR nhập vào không dùng để chỉnh liều.');
 if(c.eg!=null&&!c.egEst&&!c.dial){const b=c.eg>=60?'norm':c.eg>=30?'G3':c.eg>=15?'G4':'G5';if(c.renal&&b!==c.renal)warn.push('eGFR '+c.eg+' không khớp nhóm chức năng thận đã chọn ('+c.renal+') – ưu tiên giá trị eGFR.');c.renal=b;}
 c.g4=c.renal==='G4';c.g5nd=c.renal==='G5';c.ckd45=c.g4||c.g5nd||!!c.dial;c.aki=c.has('aki');
 c.anur=(c.UO!=null&&c.UO<100)||c.has('anur');if(c.has('anur')&&c.UO!=null&&c.UO>=400)warn.push('Đã chọn "Vô niệu" nhưng nước tiểu '+c.UO+' mL/24 giờ – dữ liệu mâu thuẫn.');
 c.oligo=!c.anur&&c.UO!=null&&c.UO<400;
 c.kHeavyRenal=c.ckd45||c.aki||c.oligo||c.anur;
 c.elder=c.age!=null&&c.age>=65;
 c.TBW=c.wt!=null&&c.sex?c.wt*(c.sex==='m'?(c.elder?0.5:0.6):(c.elder?0.45:0.5)):null;
 c.glMmol=c.GL!=null?c.GL/18:null;
 if(c.age!=null&&c.age<18)warn.push('Công cụ dành cho người lớn (≥ 18 tuổi) – trẻ em cần phác đồ nhi khoa.');
 return c;}
const gTxt=(mg,gu)=>mg==null?'–':gu==='mmol'?f1(mg/18,1)+' mmol/L ('+f1(mg,0)+' mg/dL)':f1(mg,0)+' mg/dL ('+f1(mg/18,1)+' mmol/L)';
/* ---------- liên kết đa phân hệ / xung đột điều trị ---------- */
function XLINK(c,mod){const L=[];const p=(lv,t)=>L.push([lv,t]);
 const Kh=c.K!=null&&c.K>=5.5,Kl=c.K!=null&&c.K<3.5,Nal=c.Na!=null&&c.Na<135,Nah=c.Na!=null&&c.Na>145,hypo=c.GL!=null&&c.GL<70;
 if(c.ckd45&&Nal&&mod!=='hypona')p('caut','CKD G4–G5/lọc máu + hạ Na: thận khó thải nước tự do – hạn chế dịch; lọc máu điều chỉnh Na có thể quá nhanh → hội chẩn thận.');
 if(c.ckd45&&Nah&&mod!=='hyperna')p('caut','CKD G4–G5/lọc máu + tăng Na: bù nước nhược trương cẩn trọng (quá tải dịch).');
 if(c.kHeavyRenal&&Kl&&mod!=='hypok')p('caut','Suy thận/AKI + hạ K: bổ sung liều nhỏ, kiểm K sớm – nguy cơ chuyển nhanh sang tăng K.');
 if(Kh&&c.anur)p('dang','Tăng K + VÔ NIỆU: lợi tiểu không thải được kali – không dùng làm biện pháp loại K; cần chất gắn kali/lọc máu.');
 if(Kh&&(c.on('ras')||c.on('mra')||c.on('finer')))p(c.K>=6?'dang':'caut','Đang dùng ACEi/ARB/MRA/finerenone + K '+f1(c.K)+': '+(c.K>=6?'TẠM NGỪNG (NICE NG203: K ≥ 6,0)':'xem lại liều, không tăng liều, cân nhắc chất gắn kali để duy trì thuốc bảo vệ thận (KDIGO 2024)')+'.');
 if(Kh&&(c.on('ksup')||c.on('nsaid')||c.on('trimeth')||c.on('hep')))p('caut','Thuốc làm tăng K đang dùng (bổ sung K/NSAID/trimethoprim/heparin) – ngừng/thay thế.');
 if(Kl&&(c.on('ins')||c.has('dka')))p(c.K<3.3&&c.has('dka')?'dang':'caut',c.K<3.3&&c.has('dka')?'K < 3,3 khi cần insulin (DKA/HHS): HOÃN insulin, bù K trước (ADA 2024).':'Insulin làm K giảm thêm – theo dõi K khi dùng insulin.');
 if(Kl&&(c.on('loop')||c.on('thz')))p('caut','Lợi tiểu quai/thiazide gây mất K – cân nhắc giảm liều, phối hợp thuốc giữ K nếu chức năng thận và K cho phép.');
 if(Nal&&c.on('thz'))p('caut','Thiazide là nguyên nhân thường gặp của hạ Na – ngừng thiazide.');
 if(c.on('sglt2')&&(c.has('dehyd')||c.aki||c.has('dka')||c.has('ill')))p('dang','SGLT2i + mất nước/AKI/ốm cấp/nhiễm toan ceton: TẠM NGỪNG SGLT2i (ngày ốm), bù dịch; kiểm tra ceton (DKA đường huyết bình thường).');
 if(c.on('metf')&&(c.aki||c.has('dehyd')||c.has('sepsis')||c.dial||c.renal==='G5'||c.renal==='G4'))p(c.aki||c.dial||c.renal==='G5'||c.renal==='G4'?'dang':'caut','Metformin + '+(c.aki?'AKI':c.dial?'lọc máu':c.renal==='G4'||c.renal==='G5'?'eGFR < 30':'mất nước/nhiễm khuẩn')+': ngừng metformin (nguy cơ nhiễm toan lactic).');
 if(hypo&&Kh&&mod!=='hypog')p('dang','Hạ đường huyết + tăng K: điều trị hạ đường huyết TRƯỚC; nếu cần insulin để chuyển K phải kèm đủ glucose và theo dõi đường huyết sát; ưu tiên salbutamol, chất gắn kali, lọc máu.');
 if(c.has('hkins')&&mod!=='hyperk')p('caut','Đã dùng insulin–glucose điều trị tăng K: theo dõi đường huyết ≥ 6 giờ (UKKA 2026); CKD G4–G5/lọc máu, đường huyết trước < 7 mmol/L → glucose 10% 50 mL/giờ × 5 giờ.');
 if(hypo&&c.ckd45)p('caut','Hạ đường huyết ở CKD G4–G5/lọc máu: giảm thanh thải insulin, giảm tân tạo glucose tại thận, chất chuyển hóa sulfonylurea tích lũy → theo dõi kéo dài, giảm/ngừng thuốc gây hạ đường huyết.');
 if(hypo&&c.on('su')&&(c.ckd45||c.renal==='G3'))p('dang','Hạ đường huyết do sulfonylurea ở suy thận: nguy cơ tái phát kéo dài ≥ 24–72 giờ – nhập viện, ngừng sulfonylurea.');
 if(c.on('su')&&c.on('ins')&&(c.ckd45||c.has('hyporisk')))p('caut','Phối hợp sulfonylurea + insulin ở người nguy cơ hạ đường huyết cao/CKD G4–G5 – cân nhắc ngừng sulfonylurea.');
 if(c.on('dpp4')&&c.on('glp1'))p('caut','DPP-4i + GLP-1 RA: không phối hợp (không thêm lợi ích) – ngừng DPP-4i.');
 if(c.has('hf')&&Nal&&c.has('overload'))p('caut','Suy tim + hạ Na + quá tải: KHÔNG truyền NaCl 0,9%; hạn chế dịch, lợi tiểu quai, tối ưu điều trị suy tim.');
 if(c.anur&&c.on('loop'))p('dang','Vô niệu đang dùng lợi tiểu quai: không có tác dụng – ngừng; dùng biện pháp thay thế.');
 return L;}
R0.lyCtx=lyCtx;R0.XLINK=XLINK;
/* ---------- khung kết quả ---------- */
function mkOut(c,mod){const out={status:'ok',alerts:[],sections:[],ctx:c,meds:{},missing:[],trace:[],mod};c.mod=mod;
 const al=(l,t)=>out.alerts.push([l,t]);
 const sec=(key,title,icon,tone,items,notes)=>{const it=(items||[]).filter(x=>x&&x.r);if(!it.length&&!(notes||[]).length)return;out.sections.push({key,title,icon,tone,items:it,notes:notes||[]});it.forEach(x=>{if(x.d)out.meds[x.d]=x.r.status;});};
 const D=(d,r,o)=>r?Object.assign({d,r},o||{}):null,X=(label,r)=>r?{d:null,r,label,nocard:true}:null;
 const tr=(t)=>out.trace.push(t);
 c.warn.forEach(w=>al('caut',w));
 return {out,al,sec,D,X,tr};}
function finish(o,c,mod){const x=XLINK(c,mod);if(x.length)o.sec('xl','Liên kết đa phân hệ – xung đột điều trị','i-layers','caut',[],x.map(a=>(a[0]==='dang'?'<b>⚠ </b>':'')+a[1]));
 if(o.out.trace.length)o.sec('trace','Truy vết tính toán','i-calc','mon',[],o.out.trace);return o.out;}
function miss(o,list){o.out.status='miss';o.out.missing=list;return o.out;}

/* ================= 1. HẠ NATRI MÁU ================= */
function hyponaEngine(I){const c=lyCtx(I),o=mkOut(c,'hypona'),{out,al,sec,D,X,tr}=o;
 if(c.Na==null)return miss(o,['Natri máu (mmol/L)']);
 if(c.Na>=135){out.status='none';out.note='Na '+f1(c.Na)+' mmol/L – không hạ natri máu.';return out;}
 const s=c.s,Na=c.Na,sx=s.sx||null,on=s.onset||null;
 if(!sx)return miss(o,['Mức triệu chứng (không/ vừa/ nặng)']);
 const sev=sx==='sev'||c.has('seiz')||c.has('coma')||(c.GCS!=null&&c.GCS<=8);
 const modS=!sev&&sx==='mod';
 const acute=on==='acute',chronic=!acute; /* không rõ → xử như mạn (ESE) */
 const odsHigh=Na<=105||c.has('etoh')||c.has('maln')||c.has('liver')||(c.K!=null&&c.K<3.5)||c.has('hypokx');
 const lim24=odsHigh?8:10,lim48=odsHigh?16:18;
 /* điều chỉnh theo glucose */
 let tonic='hypo';const gl=c.GL;
 if(gl!=null&&gl>100){const c16=Na+1.6*(gl-100)/100,c24=Na+2.4*(gl-100)/100;tr('Na hiệu chỉnh theo glucose '+gTxt(gl,c.gu)+': Katz (1,6) = '+f1(c16)+'; Hillier (2,4) = '+f1(c24)+' mmol/L');
  if(c24>=135){tonic='hyper';al('caut','<b>Hạ Na do tăng đường huyết</b> (Na hiệu chỉnh '+f1(c16)+'–'+f1(c24)+' mmol/L): dịch chuyển nước – điều trị tăng đường huyết, KHÔNG dùng NaCl 3%.');}}
 if(c.Posm!=null){if(c.Posm>295)tonic='hyper';else if(c.Posm>=275&&tonic!=='hyper')tonic='iso';}
 if(c.Na!=null&&c.GL!=null&&c.Urea!=null){const calc=2*Na+c.GL/18+c.Urea;tr('ALTT tính = 2 × Na + glucose (mmol/L) + ure (mmol/L) = '+f1(calc,0)+' mOsm/kg'+(c.Posm!=null?'; khoảng trống thẩm thấu = '+f1(c.Posm-calc,0):''));}
 const grade=Na>=130?'nhẹ (130–134)':Na>=125?'trung bình (125–129)':'nặng (< 125)';
 const notes=['Na '+f1(Na)+' mmol/L – mức sinh hóa <b>'+grade+'</b>; '+(acute?'<b>cấp</b> (< 48 giờ)':on==='chronic'?'<b>mạn</b> (≥ 48 giờ)':'<b>không rõ thời gian → xử trí như mạn</b> (ESE 2014)')+'; triệu chứng: '+(sev?'<b>NẶNG</b>':modS?'trung bình':'không/nhẹ')+'.',
  'Phân loại theo trương lực: '+(tonic==='hyper'?'<b>ưu trương</b> (glucose, mannitol…)':tonic==='iso'?'<b>đẳng trương</b> (giả hạ Na: tăng lipid/protein máu; dịch đẳng trương không chứa Na)':c.Posm!=null?'<b>nhược trương</b> (ALTT '+f1(c.Posm,0)+')':'giả định <b>nhược trương</b> – CHƯA đo ALTT máu')+'.'];
 if(odsHigh)notes.push('<b>NGUY CƠ HỘI CHỨNG HỦY MYELIN THẨM THẤU (ODS) CAO</b> ('+[Na<=105?'Na ≤ 105':'',c.has('etoh')?'nghiện rượu':'',c.has('maln')?'suy dinh dưỡng':'',c.has('liver')?'bệnh gan nặng':'',(c.K!=null&&c.K<3.5)||c.has('hypokx')?'hạ K':''].filter(Boolean).join(', ')+') → giới hạn tăng <b>8 mmol/L/24 giờ</b> (US Expert Panel 2013).');
 notes.push('<b>Giới hạn an toàn</b>: tăng ≤ '+lim24+' mmol/L trong 24 giờ đầu và ≤ '+lim48+' mmol/L trong 48 giờ; mục tiêu tối thiểu 4–6 mmol/L/24 giờ'+(acute?' (hạ Na cấp thật sự: nguy cơ ODS thấp nhưng vẫn theo dõi)':'')+'. Bù K cũng làm tăng Na.');
 sec('dx','Chẩn đoán và phân độ','i-target','mon',[],notes);
 /* tốc độ điều chỉnh / quá nhanh */
 if(c.NA0!=null&&c.HRS!=null){const rise=Na-c.NA0,rate=rise/c.HRS;tr('Tốc độ: Na '+f1(c.NA0)+' → '+f1(Na)+' sau '+f1(c.HRS)+' giờ = '+(rise>=0?'+':'')+f1(rise)+' mmol/L ('+f1(rate,2)+' mmol/L/giờ)');
  const limNow=c.HRS<=24?lim24:lim48;
  if(rise>limNow||(c.HRS<=24&&rise>lim24))al('dang','<b>ĐIỀU CHỈNH QUÁ NHANH</b>: Na tăng '+f1(rise)+' mmol/L trong '+f1(c.HRS)+' giờ (giới hạn '+limNow+'). Ngừng NaCl ưu trương/đẳng trương, vaptan; hội chẩn; cân nhắc hạ Na trở lại: glucose 5% 10 mL/kg trong 1 giờ ± desmopressin 2 µg TM (≥ 8 giờ/lần), kiểm Na mỗi 1–2 giờ (ESE 2014).');
  else if(rise>=limNow-2&&rise>0)al('caut','Na đã tăng '+f1(rise)+' mmol/L ('+f1(c.HRS)+' giờ) – gần giới hạn '+limNow+': giảm/ngừng dịch làm tăng Na, kiểm Na mỗi 2–4 giờ.');
  if(c.HRS>=24&&rise<4&&!sev)al('caut','Na tăng < 4 mmol/L sau 24 giờ – chưa đạt mục tiêu tối thiểu: đánh giá lại nguyên nhân/thể tích.');}
 if(c.UOH!=null&&c.UOH>100)al('caut','Nước tiểu '+f1(c.UOH,0)+' mL/giờ (> 100): lợi niệu nước tự do – Na có thể tăng nhanh vượt giới hạn; kiểm Na mỗi 2 giờ.');
 const over=c.NA0!=null&&c.HRS!=null&&(Na-c.NA0)>(c.HRS<=24?lim24:lim48);
 /* cấp cứu */
 const E=[];let eN=[];
 if(tonic==='hyper'||tonic==='iso'){E.push(D('nacl3',R('ci','Hạ Na '+(tonic==='hyper'?'ưu trương':'đẳng trương')+': KHÔNG dùng NaCl 3% – điều trị nguyên nhân.')));}
 else if(over){E.push(D('nacl3',R('ci','Đang điều chỉnh vượt giới hạn – NGỪNG mọi dịch làm tăng Na.')));E.push(D('d5w',R('er','Hạ Na trở lại có kiểm soát khi tăng vượt giới hạn (ESE 2014) – theo chỉ định chuyên khoa.')));E.push(D('ddavp_ov',R('comb','Phối hợp glucose 5% để ngăn tăng Na tiếp (ESE 2014).')));}
 else if(sev){E.push(D('nacl3',R('er','Hạ Na có TRIỆU CHỨNG NẶNG (bất kể cấp/mạn): 150 mL NaCl 3% trong 20 phút, kiểm Na sau 20 phút, nhắc lại đến khi Na tăng 5 mmol/L (ESE 2014).')));
  eN.push('Sau khi Na tăng 5 mmol/L và triệu chứng cải thiện: ngừng NaCl 3%, giữ đường truyền NaCl 0,9% tốc độ tối thiểu; điều trị nguyên nhân; Na sau 6 giờ, 12 giờ, rồi hằng ngày.','Triệu chứng KHÔNG cải thiện sau +5 mmol/L: tiếp tục NaCl 3% để tăng thêm 1 mmol/L/giờ; dừng khi hết triệu chứng, Na tăng tổng 10 mmol/L, hoặc Na đạt 130; tìm nguyên nhân khác gây triệu chứng thần kinh.','Nhập ICU/đơn vị theo dõi sát; ABC, chống co giật theo phác đồ.');}
 else if(modS){E.push(D('nacl3',R('prio','Triệu chứng trung bình: MỘT bolus 150 mL NaCl 3% trong 20 phút, mục tiêu tăng 5 mmol/L/24 giờ (ESE 2014).')));eN.push('Kiểm Na sau 1, 6, 12 giờ; ngừng điều trị không đặc hiệu nếu Na tiếp tục giảm dù đã điều trị nguyên nhân → xử trí như triệu chứng nặng.');}
 else if(acute&&c.has('drop10')){E.push(D('nacl3',R('comb','Hạ Na CẤP, giảm > 10 mmol/L, chưa có triệu chứng nặng: cân nhắc một bolus 150 mL NaCl 3% (ESE 2014).',{rv:true})));}
 else E.push(D('nacl3',R('noind','Hạ Na '+(acute?'cấp ':'mạn ')+'không triệu chứng/nhẹ: KHÔNG dùng NaCl 3% – nguy cơ điều chỉnh quá nhanh; điều trị theo thể tích/nguyên nhân.')));
 if(c.TBW!=null&&tonic==='hypo'){const d=(513-Na)/(c.TBW+1);tr('TBW = '+f1(c.wt)+' kg × '+f1(c.TBW/c.wt,2)+' = '+f1(c.TBW)+' L');tr('Adrogué–Madias: 1 L NaCl 3% làm Na tăng ≈ (513 − '+f1(Na)+')/('+f1(c.TBW)+' + 1) = '+f1(d,1)+' mmol/L → 150 mL ≈ +'+f1(d*0.15,1)+' mmol/L; mức tối đa cho phép '+lim24+' mmol/L/24 giờ ≈ '+f1(lim24/d*1000,0)+' mL NaCl 3% (CHƯA tính nước tiểu – thực tế thường tăng nhanh hơn dự kiến).');}
 else if(tonic==='hypo')tr('Chưa đủ cân nặng/giới để tính TBW và dự kiến mức tăng Na.');
 sec('er','Xử trí cấp cứu – triệu chứng thần kinh','i-alert','dang',E,eN);
 if(sev)al('dang','<b>HẠ NATRI CÓ TRIỆU CHỨNG NẶNG</b> (co giật/hôn mê/rối loạn ý thức/nôn, suy hô hấp): NaCl 3% 150 mL/20 phút NGAY, không chờ xét nghiệm nguyên nhân (ESE 2014).');
 /* chẩn đoán nguyên nhân */
 const cause=[],vol=s.vol||null,diu=c.on('thz')||c.on('loop');
 if(tonic==='hypo'){
  if(c.Uosm==null)cause.push('<b>Cần ALTT niệu</b> để tiếp tục thuật toán (ESE 2014).');
  else if(c.Uosm<=100)cause.push('ALTT niệu '+f1(c.Uosm,0)+' ≤ 100 → <b>uống quá nhiều nước / ăn ít chất tan</b> (uống bia nhiều, "trà và bánh mì").');
  else{if(c.UNa==null)cause.push('ALTT niệu '+f1(c.Uosm,0)+' > 100 – <b>cần Na niệu</b> (lấy cùng lúc, trước khi truyền dịch).');
   else if(c.UNa<=30)cause.push('Na niệu '+f1(c.UNa,0)+' ≤ 30 → <b>giảm thể tích tuần hoàn hiệu dụng</b>: '+(vol==='hyper'?'suy tim, xơ gan, hội chứng thận hư':vol==='hypo'?'mất qua tiêu hóa (nôn – kiềm chuyển hóa; tiêu chảy), mất vào khoang thứ ba':'mất dịch ngoài thận, hoặc suy tim/xơ gan/thận hư (đánh giá thể tích)')+'.');
   else{cause.push('Na niệu '+f1(c.UNa,0)+' > 30 → '+(diu||c.ckd45?'<b>lợi tiểu hoặc bệnh thận</b> làm Na niệu không còn giá trị phân biệt':vol==='hypo'?'<b>mất Na qua thận</b>: nôn (kiềm), suy thượng thận nguyên phát, mất muối qua thận/não':'<b>thể tích bình thường: SIAD</b> – chỉ chẩn đoán SIAD sau khi loại trừ suy thượng thận (cortisol), suy giáp (TSH), thuốc, lợi tiểu')+'.');}}
  if(diu)cause.push('Đang dùng '+(c.on('thz')?'thiazide':'lợi tiểu quai')+' – nguyên nhân/góp phần'+(c.on('thz')?' (thiazide thường gặp nhất)':'')+'.');
  if(c.on('ssri')||c.on('carba')||c.on('ppi'))cause.push('Thuốc gây SIAD/hạ Na đang dùng (SSRI, carbamazepin/oxcarbazepin, …) – cân nhắc ngừng.');
  if(c.has('adrenal'))cause.push('Nghi suy thượng thận: cortisol máu sáng/test kích thích; nghi cơn suy thượng thận cấp → hydrocortisone ngay, không chờ kết quả.');
  if(c.ckd45)cause.push('CKD G4–G5/lọc máu: giảm khả năng thải nước tự do; Na niệu không giúp phân biệt.');}
 if(c.has('hf'))cause.push('Suy tim: hạ Na thể tích tăng – tiên lượng xấu.');if(c.has('cirr'))cause.push('Xơ gan: hạ Na thể tích tăng.');
 sec('cause','Nguyên nhân có khả năng','i-layers','mon',[],cause);
 /* điều trị theo thể tích (không cấp cứu) */
 const T=[],tn=[];
 if(tonic==='hypo'&&!sev&&!over){
  if(!vol)tn.push('<b>Chưa đánh giá thể tích</b> – chọn giảm/bình thường/tăng để có hướng điều trị.');
  if(vol==='hypo'){T.push(D('nacl09',R(c.has('hf')||c.has('cirr')?'consult':'prio','Hạ Na giảm thể tích: NaCl 0,9% 0,5–1 mL/kg/giờ, Na mỗi 4–6 giờ trong 24 giờ đầu (ESE 2014); khi thể tích hồi phục → lợi niệu nước, Na có thể tăng nhanh.')));}
  else if(vol==='eu'){const fail=(c.Uosm!=null&&c.Uosm>500)||(c.UNa!=null&&c.UK!=null&&(c.UNa+c.UK)/Na>1);
   if(c.UNa!=null&&c.UK!=null)tr('Tỷ số (Na niệu + K niệu)/Na máu = ('+f1(c.UNa,0)+' + '+f1(c.UK,0)+')/'+f1(Na)+' = '+f1((c.UNa+c.UK)/Na,2)+(((c.UNa+c.UK)/Na)>1?' > 1: hạn chế dịch khó hiệu quả':''));
   T.push(D('frestr',R('prio','SIAD/thể tích bình thường: hạn chế dịch là bậc một (ESE 2014).'+(fail?' Dự báo đáp ứng kém (ALTT niệu > 500 hoặc (Na + K niệu)/Na máu > 1) → chuẩn bị bậc hai.':''))));
   T.push(D('nacl09',R('ci','Thể tích bình thường (SIAD): NaCl 0,9% có thể làm hạ Na thêm khi ALTT niệu cao.')));
   T.push(D('urea',R(fail?'comb':'alt','Bậc hai cho SIAD (ESE 2014): urea 0,25–0,50 g/kg/ngày, hoặc lợi tiểu quai liều thấp + NaCl uống.',{rv:true})));
   T.push(D('tolv',R('consult','Vaptan: ESE 2014 KHÔNG khuyến cáo trong hạ Na trung bình/nặng; US Expert Panel 2013 chấp nhận tolvaptan (khởi trị tại viện, tránh ở bệnh gan) – hai khuyến cáo KHÁC NHAU → hội chẩn.',{rv:true})));}
  else if(vol==='hyper'){T.push(D('frestr',R('prio','Thể tích tăng (suy tim/xơ gan/thận hư): hạn chế dịch; điều trị bệnh nền (ESE 2014).')));
   T.push(D('nacl09',R('ci','Thể tích tăng: KHÔNG truyền NaCl 0,9% (tăng quá tải).')));
   if(c.has('hf'))T.push(D('furoiv',R(c.anur?'ci':'comb',c.anur?'Vô niệu: lợi tiểu không có tác dụng.':'Suy tim quá tải: lợi tiểu quai kèm hạn chế dịch (ESC HF).')));
   if(c.has('cirr'))tn.push('Xơ gan: ngừng lợi tiểu khi Na < 125 mmol/L (EASL 2018); albumin trong một số tình huống; tránh NaCl ưu trương trừ triệu chứng nặng.');
   if(c.dial)tn.push('Lọc máu: hạn chế nước giữa kỳ lọc; điều chỉnh Na dịch lọc để tránh tăng Na quá nhanh – đơn vị thận quyết định.');}
  if(c.on('thz'))T.push(X('Thiazide',R('hold','Ngừng thiazide – không dùng lại nếu hạ Na do thiazide.')));
  if(c.g5nd||c.dial)tn.push('<b>CKD G5/lọc máu</b>: thận gần như không thải nước tự do – hạn chế dịch là chính; lọc máu nâng Na rất nhanh → phải giới hạn (dịch lọc Na thấp, lọc ngắn) – hội chẩn thận.');}
 sec('tx','Điều trị theo thể tích và nguyên nhân','i-drop','prio',T,tn);
 sec('fu','Theo dõi và đánh giá lại','i-clock','mon',[],[(sev||modS?'Na sau mỗi bolus (20 phút), sau đó 6 giờ, 12 giờ; ':'')+'Na mỗi 4–6 giờ trong 24 giờ đầu khi điều trị tích cực, sau đó hằng ngày; K (bù K làm Na tăng); lượng nước tiểu theo giờ (> 100 mL/giờ → nguy cơ tăng nhanh).','Dấu hiệu ODS (xuất hiện 2–6 ngày sau): rối loạn vận ngôn, nuốt khó, liệt tứ chi, thay đổi ý thức.','Đánh giá lại: sau mỗi mốc Na; khi Na ≥ 130 và hết triệu chứng → chuyển điều trị nguyên nhân.']);
 return finish(o,c,'hypona');}

/* ================= 2. TĂNG NATRI MÁU ================= */
function hypernaEngine(I){const c=lyCtx(I),o=mkOut(c,'hyperna'),{out,al,sec,D,X,tr}=o;
 if(c.Na==null)return miss(o,['Natri máu (mmol/L)']);
 if(c.Na<=145){out.status='none';out.note='Na '+f1(c.Na)+' mmol/L – không tăng natri máu.';return out;}
 const s=c.s,Na=c.Na,acute=s.onset==='acute',vol=s.vol||null;
 const shock=c.has('shock'),neuro=c.has('consc')||c.has('seiz')||(c.GCS!=null&&c.GCS<15);
 const grade=Na<=150?'nhẹ (146–150)':Na<160?'trung bình (151–159)':'nặng (≥ 160)';
 const n=['Na '+f1(Na)+' mmol/L – <b>'+grade+'</b> (phân độ thường dùng, không có ngưỡng thống nhất giữa các khuyến cáo); '+(acute?'<b>cấp</b> (< 48 giờ)':'<b>mạn/không rõ</b> (≥ 48 giờ – xử trí như mạn)')+'; thể tích: '+(vol==='hypo'?'giảm':vol==='hyper'?'tăng':vol==='eu'?'bình thường':'<b>chưa đánh giá</b>')+'.',
  '<b>Tốc độ hạ Na</b>: '+(acute?'cấp: có thể hạ ≈ 1 mmol/L/giờ':'mạn: ≤ 10 mmol/L/24 giờ (≈ 0,5 mmol/L/giờ) để tránh phù não')+' (Adrogué–Madias 2000).'];
 if(neuro)al(Na>=160?'dang':'caut','<b>Tăng Na có rối loạn ý thức/co giật</b>: theo dõi tại đơn vị hồi sức; bù nước có kiểm soát, kiểm Na mỗi 2–4 giờ.');
 if(shock)al('dang','<b>SỐC GIẢM THỂ TÍCH</b>: hồi sức bằng NaCl 0,9% (dịch đẳng trương) TRƯỚC – không dùng dịch nhược trương để hồi sức; bù nước tự do sau khi huyết động ổn định.');
 sec('dx','Chẩn đoán và phân độ','i-target','mon',[],n);
 /* nguyên nhân */
 const cs=[];
 if(c.Uosm!=null){if(c.Uosm<300)cs.push('ALTT niệu '+f1(c.Uosm,0)+' < 300 + đa niệu → <b>đái tháo nhạt</b> (thiếu hụt AVP – trung ương, hoặc đề kháng AVP – do thận); test desmopressin để phân biệt.');
  else if(c.Uosm>600)cs.push('ALTT niệu '+f1(c.Uosm,0)+' > 600 → thận cô đặc tốt: <b>mất nước ngoài thận</b> (tiêu hóa, da, hô hấp) hoặc <b>không tiếp cận được nước</b>.');
  else cs.push('ALTT niệu 300–600 → đái tháo nhạt một phần hoặc <b>lợi niệu thẩm thấu</b> (glucose, ure, mannitol).');}
 else cs.push('<b>Cần ALTT niệu và lượng nước tiểu</b> để phân biệt mất nước ngoài thận, đái tháo nhạt, lợi niệu thẩm thấu.');
 if(c.GL!=null&&c.GL>250)cs.push('Tăng đường huyết '+gTxt(c.GL,c.gu)+': lợi niệu thẩm thấu; Na hiệu chỉnh (×1,6) = '+f1(Na+1.6*(c.GL-100)/100)+' mmol/L – mất nước thực sự nặng hơn; xem HHS.');
 if(c.has('cdi'))cs.push('Đái tháo nhạt trung ương (AVP-D): desmopressin.');if(c.has('ndi'))cs.push('Đái tháo nhạt do thận (AVP-R): lithi, tăng calci, hạ K, bệnh ống thận.'+(c.on('lith')?' Đang dùng lithi.':''));
 if(c.has('elderx')||c.elder)cs.push('Người cao tuổi/giảm cảm giác khát/không tự uống được – nguyên nhân thường gặp.');
 if(c.has('hf'))cs.push('Suy tim + tăng Na: thường do lợi tiểu mạnh + hạn chế nước; thể tích có thể tăng.');
 sec('cause','Nguyên nhân có khả năng','i-layers','mon',[],cs);
 /* tính toán */
 const T=[],tn=[];
 if(c.TBW!=null){const def=c.TBW*(Na/140-1);tr('TBW = '+f1(c.wt)+' kg × '+f1(c.TBW/c.wt,2)+' = '+f1(c.TBW)+' L');tr('Thiếu hụt nước tự do = TBW × (Na/140 − 1) = '+f1(c.TBW)+' × ('+f1(Na)+'/140 − 1) = <b>'+f1(def,1)+' L</b> (ước tính – KHÔNG phải y lệnh cố định)');
  const tgt=acute?Math.min(Na-145,24):10;const dD5=(0-Na)/(c.TBW+1),d45=(77-Na)/(c.TBW+1);
  tr('Adrogué–Madias: 1 L glucose 5% hạ Na ≈ '+f1(-dD5,1)+' mmol/L; 1 L NaCl 0,45% hạ ≈ '+f1(-d45,1)+' mmol/L');
  const L5=tgt/(-dD5);tr('Để hạ '+f1(tgt,0)+' mmol/L trong 24 giờ cần ≈ '+f1(L5,1)+' L glucose 5% (≈ '+f1(L5*1000/24,0)+' mL/giờ) + lượng mất tiếp diễn (nước tiểu, mất không nhận biết ≈ 30–40 mL/giờ, sốt, tiêu chảy) – điều chỉnh theo Na mỗi 4–6 giờ.');}
 else tr('Chưa đủ cân nặng và giới để tính TBW, thiếu hụt nước.');
 if(shock||vol==='hypo')T.push(D('nacl09',R(shock?'er':'prio',shock?'Sốc: dịch đẳng trương hồi sức trước.':'Giảm thể tích rõ: NaCl 0,9% để phục hồi thể tích trước, sau đó dịch nhược trương.')));
 const overloadRisk=vol==='hyper'||c.has('hf')||c.ckd45;
 T.push(D('oralw',R(c.has('consc')||c.has('npo')?'ci':'prio',c.has('consc')||c.has('npo')?'Rối loạn ý thức/không nuốt được: không uống – qua sonde nếu an toàn, hoặc truyền TM.':'Đường ruột ưu tiên khi uống/sonde được (an toàn, ít quá tải).')));
 T.push(D('d5w',R(shock?'notyet':'prio',shock?'Chưa – hồi sức huyết động trước.':'Bù nước tự do TM khi không dùng đường ruột'+(overloadRisk?' – thể tích nhỏ, theo dõi quá tải'+(vol==='hyper'?', kèm lợi tiểu quai nếu còn bài niệu':''):'')+'; theo dõi đường huyết (ĐTĐ: cân nhắc NaCl 0,45% hoặc insulin).')));
 T.push(D('nacl045',R(shock?'notyet':'alt','Thay glucose 5% khi kèm thiếu Na/giảm thể tích nhẹ hoặc tăng đường huyết.')));
 if(c.has('cdi'))T.push(D('ddavp_cdi',R('prio','Đái tháo nhạt trung ương: desmopressin – liều theo nội tiết; khi đang truyền nhược trương phải theo dõi Na sát (nguy cơ hạ Na nhanh).')));
 if(c.has('ndi')){T.push(D('ddavp_cdi',R('noind','Đái tháo nhạt do thận: desmopressin không hiệu quả.')));tn.push('Đái tháo nhạt do thận: điều trị nguyên nhân (ngừng lithi nếu được – amilorid cho ĐTN do lithi; sửa tăng calci, hạ K), chế độ ít muối/đạm, thiazide ± NSAID dưới chuyên khoa.');}
 if(vol==='hyper'||c.has('hf'))T.push(D('furoiv',R(c.anur?'ci':'comb',c.anur?'Vô niệu: lợi tiểu không có tác dụng.':'Thể tích tăng: lợi tiểu quai + nước tự do (thải Na thừa).')));
 if(c.dial)tn.push('Lọc máu: điều chỉnh Na dịch lọc, hạ Na từ từ – đơn vị thận quyết định.');
 else if(c.g5nd||c.g4)tn.push('CKD G4–G5: khả năng cô đặc/pha loãng hạn chế; bù nước thể tích nhỏ, đánh giá quá tải thường xuyên.');
 sec('tx','Điều trị','i-drop','prio',T,tn);
 /* đáp ứng / tốc độ */
 if(c.NA0!=null&&c.HRS!=null){const fall=c.NA0-Na,rate=fall/c.HRS;tr('Tốc độ: Na '+f1(c.NA0)+' → '+f1(Na)+' sau '+f1(c.HRS)+' giờ = '+(fall>=0?'−':'+')+f1(Math.abs(fall))+' mmol/L ('+f1(rate,2)+' mmol/L/giờ)');
  if(!acute&&((c.HRS<=24&&fall>10)||rate>0.5&&fall>3))al('dang','<b>HẠ NA QUÁ NHANH</b> ('+f1(fall)+' mmol/L/'+f1(c.HRS)+' giờ) ở tăng Na mạn: nguy cơ phù não – giảm tốc độ dịch nhược trương, đánh giá thần kinh, kiểm Na mỗi 2 giờ.');
  else if(acute&&rate>1)al('caut','Hạ Na '+f1(rate,2)+' mmol/L/giờ – nhanh hơn 1 mmol/L/giờ ngay cả khi tăng Na cấp.');
  if(c.HRS>=12&&fall<=0)al('caut','<b>Không đáp ứng</b>: Na không giảm sau '+f1(c.HRS)+' giờ – đánh giá mất nước tiếp diễn (đa niệu, đái tháo nhạt, tăng đường huyết, sốt, tiêu chảy), tăng lượng nước bù.');}
 sec('fu','Theo dõi','i-clock','mon',[],['Na mỗi 2–4 giờ (nặng/có triệu chứng) hoặc 4–6 giờ; glucose (truyền glucose 5% có thể gây tăng đường huyết), K, creatinin, lượng nước tiểu theo giờ, cân bằng dịch vào–ra, cân nặng.','Đánh giá lại sau mỗi kết quả Na: điều chỉnh tốc độ theo mức giảm thực tế, không theo công thức.']);
 return finish(o,c,'hyperna');}

/* ================= 3. HẠ KALI MÁU ================= */
function hypokEngine(I){const c=lyCtx(I),o=mkOut(c,'hypok'),{out,al,sec,D,X,tr}=o;
 if(c.K==null)return miss(o,['Kali máu (mmol/L)']);
 if(c.K>=3.5){out.status='none';out.note='K '+f1(c.K)+' mmol/L – không hạ kali máu.';return out;}
 const K=c.K,ecg=c.has('ecgk'),arr=c.has('arr'),para=c.has('para'),dig=c.on('digox'),cardiac=c.has('cad')||c.has('hf')||dig;
 const grade=K>=3.0?'nhẹ (3,0–3,4)':K>=2.5?'trung bình (2,5–2,9)':'nặng (< 2,5)';
 const danger=K<2.5||ecg||arr||para;const po=!c.has('npo');
 const n=['K '+f1(K)+' mmol/L – <b>'+grade+'</b> (NHS SPS); '+(danger?'<b>NGUY HIỂM</b>: '+[K<2.5?'K < 2,5':'',ecg?'biến đổi điện tim (sóng U, ST chênh xuống, QT/QU dài)':'',arr?'loạn nhịp':'',para?'yếu cơ/liệt':''].filter(Boolean).join(', '):'không có dấu hiệu nguy hiểm đã nhập')+'.'];
 if(c.Mg!=null&&c.Mg<0.7)n.push('<b>Hạ magnesi</b> ('+f1(c.Mg,2)+' mmol/L): hạ K khó điều chỉnh khi chưa bù Mg.');else if(c.Mg==null)n.push('Chưa có Mg máu – cần đo (hạ Mg làm hạ K kháng trị).');
 if(cardiac)n.push('Bệnh tim/digoxin: mục tiêu K 4,0–5,0 mmol/L; hạ K làm tăng độc tính digoxin.');
 if(danger)al('dang','<b>HẠ KALI NGUY HIỂM</b>: monitor điện tim liên tục, bù KCl đường TM có kiểm soát; KHÔNG tiêm TM trực tiếp KCl đậm đặc.');
 sec('dx','Chẩn đoán và mức độ nguy hiểm','i-target','mon',[],n);
 const cs=[];if(c.has('gi'))cs.push('Mất qua tiêu hóa (tiêu chảy, nôn – nôn gây mất K qua thận do kiềm).');if(c.on('loop')||c.on('thz'))cs.push('Lợi tiểu quai/thiazide.');
 if(c.on('ins')||c.has('dka'))cs.push('Insulin/điều trị DKA – chuyển K vào tế bào.');if(c.on('beta2'))cs.push('Đồng vận beta-2 (salbutamol liều cao).');if(c.has('refeed'))cs.push('Hội chứng nuôi ăn lại (kèm hạ phosphat, Mg).');
 if(c.has('htn'))cs.push('Tăng huyết áp + hạ K → tầm soát cường aldosteron nguyên phát (aldosteron/renin).');
 if(c.HCO3!=null&&c.HCO3>28)cs.push('Kiềm chuyển hóa (HCO₃ '+f1(c.HCO3,0)+'): nôn, lợi tiểu, cường mineralocorticoid.');else if(c.HCO3!=null&&c.HCO3<22)cs.push('Toan chuyển hóa (HCO₃ '+f1(c.HCO3,0)+'): tiêu chảy, toan ống thận, DKA.');
 if(c.UK!=null)cs.push('K niệu '+f1(c.UK,0)+' mmol/L: '+(c.UK>20?'> 20 gợi ý mất K qua thận':'< 20 gợi ý mất ngoài thận/chuyển vào tế bào')+' (giá trị tham khảo – tốt hơn dùng tỷ K/creatinin niệu).');
 sec('cause','Nguyên nhân có khả năng','i-layers','mon',[],cs.length?cs:['Chưa nhập yếu tố nguyên nhân – đánh giá thuốc, tiêu hóa, huyết áp, toan–kiềm, K niệu.']);
 const T=[],tn=[];
 if(c.anur&&!c.dial){T.push(D('kcl_iv',R('consult','Vô niệu: bù K có nguy cơ tăng K nhanh – chỉ bù khi thật cần, liều nhỏ, kiểm K mỗi 1–2 giờ, hội chẩn thận.')));}
 else if(danger||!po){T.push(D('kcl_iv',R(danger?'er':'prio',(danger?'Hạ K nguy hiểm':'Không uống được')+': KCl TM pha loãng; ngoại vi ≤ 10 mmol/giờ, ≤ 40 mmol/L; > 10 mmol/giờ chỉ khi monitor tim liên tục, trung tâm ≤ 20 mmol/giờ (NHS SPS; WACHS).'+(c.kHeavyRenal?' Suy thận/AKI/thiểu niệu: tốc độ thấp, kiểm K sau mỗi 10–20 mmol.':''))));
  if(po&&!danger)T.push(D('kcl_po',R('alt','Chuyển sang uống khi uống được.')));else if(po)T.push(D('kcl_po',R('comb','Phối hợp đường uống khi uống được (đường ưu tiên).')));}
 else{T.push(D('kcl_po',R(c.dial?'consult':'prio',c.dial?'Lọc máu: hạ K hiếm – thường do ăn kém/dịch lọc K thấp; điều chỉnh dịch lọc, bổ sung thận trọng – đơn vị thận quyết định.':'Hạ K '+(K>=3?'nhẹ':'trung bình')+', uống được, không dấu hiệu nguy hiểm: KCl uống là đường ưu tiên.'+(c.kHeavyRenal?' CKD G4–G5/AKI: liều nhỏ, kiểm K trong 24 giờ.':''))));
  T.push(D('kcl_iv',R('noind','Không cần đường TM khi uống được và không có dấu hiệu nguy hiểm.')));}
 if(c.Mg!=null&&c.Mg<0.7)T.push(D('mgso4',R('prio','Bù Mg đồng thời – hạ K không điều chỉnh được khi còn hạ Mg.')));
 if(c.on('loop')||c.on('thz'))T.push(X('Lợi tiểu gây mất K',R('consult','Xem lại liều; cân nhắc thuốc giữ K (MRA/ACEi/ARB) nếu có chỉ định và K, eGFR cho phép – không phối hợp bổ sung K + thuốc giữ K ở CKD G4–G5.')));
 if(c.has('dka')&&K<3.3)tn.push('<b>DKA/HHS + K < 3,3</b>: HOÃN insulin, bù K đến ≥ 3,3 trước (ADA 2024).');
 tn.push('<b>An toàn KCl TM</b>: KHÔNG tiêm TM trực tiếp KCl đậm đặc; luôn pha loãng, lắc đều; dùng bơm/máy truyền; ghi y lệnh bằng mmol; không áp một tốc độ cho mọi bệnh nhân.');
 sec('tx','Điều trị và lựa chọn đường bù kali','i-pill','prio',T,tn);
 const est=K>=3?'≈ 100–200':'≈ 200–400';tr('Thiếu hụt K toàn cơ thể ước tính '+est+' mmol khi K '+f1(K)+' (giảm 0,3 mmol/L ≈ 100 mmol – chỉ ước lượng thô; không dùng khi hạ K do chuyển vào tế bào).');
 sec('fu','Theo dõi','i-clock','mon',[],['K sau 1–2 giờ khi truyền tốc độ cao hoặc sau mỗi 20–40 mmol; 24–72 giờ khi bổ sung uống.','Điện tim liên tục khi K < 2,5, có biến đổi điện tim, hoặc truyền > 10 mmol/giờ; Mg; creatinin và lượng nước tiểu (thiểu niệu → giảm tốc độ).','Hạ K do chuyển vào tế bào (insulin, liệt chu kỳ do cường giáp): nguy cơ tăng K "dội lại" khi bù mạnh.']);
 return finish(o,c,'hypok');}

/* ================= 4. TĂNG KALI MÁU ================= */
function hyperkEngine(I){const c=lyCtx(I),o=mkOut(c,'hyperk'),{out,al,sec,D,X,tr}=o;
 if(c.K==null)return miss(o,['Kali máu (mmol/L)']);
 if(c.K<5.5){out.status='none';out.note='K '+f1(c.K)+' mmol/L – chưa đến ngưỡng tăng kali (≥ 5,5).';return out;}
 const K=c.K,ecg=c.has('ecgt')||c.has('ecgqrs')||c.has('ecgp')||c.has('brady'),arrest=c.has('arrest');
 const pseudo=c.has('hemol')||c.has('plt')||c.has('wbc');
 const grade=K>=6.5?'NẶNG (≥ 6,5)':K>=6?'trung bình (6,0–6,4)':'nhẹ (5,5–5,9)';
 const sevE=K>=6.5||ecg||arrest;
 const n=['K '+f1(K)+' mmol/L – <b>'+grade+'</b> (UKKA/ERC)'+(ecg?'; <b>CÓ biến đổi điện tim</b>':'; điện tim: '+(c.has('ecgok')?'bình thường':'<b>chưa đánh giá – làm điện tim 12 chuyển đạo NGAY</b>'))+'.',
  'Nhánh thận: <b>'+(c.dial==='HD'?'chạy thận nhân tạo':c.dial==='PD'?'lọc màng bụng':c.aki?'AKI':c.g5nd?'CKD G5 chưa lọc máu':c.g4?'CKD G4':c.renal==='G3'?'CKD G3':c.renal==='norm'?'chức năng thận bình thường':'chưa chọn')+'</b>'+(c.anur?' + <b>vô niệu</b>':c.oligo?' + thiểu niệu':'')+'.'];
 if(pseudo)n.push('<b>Nghi giả tăng K</b> ('+[c.has('hemol')?'mẫu tan máu':'',c.has('plt')?'tăng tiểu cầu':'',c.has('wbc')?'tăng bạch cầu':''].filter(Boolean).join(', ')+'): lấy lại mẫu (không garô lâu, không nắm tay, đo bằng khí máu/ống heparin). '+(sevE?'<b>K ≥ 6,5 hoặc có biến đổi điện tim → ĐIỀU TRỊ NGAY trong khi chờ mẫu lại.</b>':'Không biến đổi điện tim, K < 6,5: có thể chờ kết quả lặp lại (trong vòng 1 giờ).'));
 sec('dx','Chẩn đoán và đánh giá nguy hiểm','i-target','mon',[],n);
 if(arrest)al('dang','<b>NGỪNG TUẦN HOÀN nghi do tăng K</b>: CPR theo ALS; calci clorid 10% 10 mL TM nhanh; insulin–glucose; cân nhắc bicarbonat; lọc máu trong hồi sinh (ERC).');
 else if(sevE)al('dang','<b>TĂNG KALI '+(ecg?'CÓ BIẾN ĐỔI ĐIỆN TIM':'NẶNG')+'</b>: monitor tim, xử trí cấp cứu NGAY – không chờ điện tim bất thường mới điều trị khi K ≥ 6,5 (UKKA).');
 else if(K>=6)al('caut','<b>Tăng K trung bình</b>: điều trị theo lâm sàng, điện tim, tốc độ tăng (UKKA).');
 const notTreatYet=pseudo&&!sevE;
 const hypoNow=c.GL!=null&&c.GL<70,preLow=c.GL!=null&&c.GL<126,hiRisk=c.ckd45||c.aki||!c.has('dm')||(c.wt!=null&&c.wt<60)||preLow;
 /* Bước 2 calci */
 const S1=[];S1.push(D('cagluc',R(ecg||arrest?'er':'noind',ecg||arrest?'Có biến đổi điện tim: calci gluconat 10% 30 mL TM trong 5–10 phút qua tĩnh mạch lớn; làm lại điện tim, nhắc lại sau 5 phút nếu còn biến đổi (UKKA)'+(c.on('digox')?'; ĐANG DÙNG DIGOXIN: truyền chậm trong 20 phút':'')+'. Tác dụng 30–60 phút – không làm giảm K.':'Không có biến đổi điện tim: không dùng calci (UKKA) – theo dõi điện tim.')));
 if(ecg||arrest)S1.push(D('cacl',R('alt','Thay calci gluconat khi ngừng tim/có đường truyền trung tâm.')));
 sec('s2','Bước 1–2: Đánh giá điện tim – ổn định màng tế bào cơ tim','i-alert','dang',S1,['Biến đổi điện tim do tăng K: sóng T cao nhọn, PR dài, mất sóng P, QRS giãn rộng, nhịp chậm, nhịp thoát, sóng hình sin, rung thất/vô tâm thu. Điện tim bình thường KHÔNG loại trừ nguy cơ.']);
 /* Bước 3 chuyển K */
 const S2=[],n2=[];
 let ig;if(notTreatYet)ig=R('notyet','Chờ kết quả K lặp lại (nghi giả tăng K, không biến đổi điện tim, K < 6,5).');
 else if(hypoNow)ig=R('notyet','ĐANG HẠ ĐƯỜNG HUYẾT ('+gTxt(c.GL,c.gu)+'): điều trị hạ đường huyết trước; nếu vẫn cần insulin → kèm đủ glucose và theo dõi sát; dùng salbutamol, chất gắn kali, lọc máu.');
 else if(sevE)ig=R('er','Insulin nhanh 10 đv + 25 g glucose truyền TM trong 15 phút (UKKA).'+(hiRisk?' <b>Nguy cơ hạ đường huyết cao</b> ('+[c.ckd45?'CKD G4–G5/lọc máu':'',c.aki?'AKI':'',!c.has('dm')?'không ĐTĐ':'',c.wt!=null&&c.wt<60?'cân nặng < 60 kg':'',preLow?'đường huyết trước < 7 mmol/L':''].filter(Boolean).join(', ')+').':''));
 else if(K>=6)ig=R('prio','Tăng K trung bình: insulin–glucose theo lâm sàng và điện tim (UKKA).');
 else ig=R('noind','K 5,5–5,9 không triệu chứng: không cần chuyển K cấp – xử trí nguyên nhân, thuốc, chế độ ăn.');
 S2.push(D('insglu',ig));
 if(c.GL==null&&['er','prio'].includes(ig.status))n2.push('<b>Đo đường huyết mao mạch TRƯỚC khi dùng insulin</b> – quyết định truyền glucose 10% bổ sung.');
 S2.push(D('gluc10inf',['er','prio'].includes(ig.status)?R(preLow||c.ckd45?'prio':'comb',preLow?'Đường huyết trước điều trị < 7 mmol/L (126 mg/dL): glucose 10% 50 mL/giờ × 5 giờ sau insulin–glucose (UKKA).':c.ckd45?'CKD G4–G5/lọc máu: nguy cơ hạ đường huyết muộn – cân nhắc glucose 10% 50 mL/giờ × 5 giờ (chờ kiểm duyệt).':'Cân nhắc khi đường huyết giảm < 7 mmol/L trong theo dõi.',{rv:!preLow&&c.ckd45}):null));
 S2.push(D('salb',sevE||K>=6?R(c.has('tachy')?'consult':'comb','Phối hợp, không dùng đơn độc: salbutamol khí dung 10–20 mg (10 mg nếu bệnh mạch vành) (UKKA).'+(c.has('tachy')?' Nhịp nhanh/loạn nhịp nhanh – cân nhắc.':'')):null));
 S2.push(D('bicariv',sevE||K>=6?(c.HCO3!=null&&c.HCO3<22?(c.has('overload')||c.anur&&!c.dial?R('consult','Toan chuyển hóa nhưng quá tải/vô niệu – bicarbonat tăng gánh Na và dịch.'):R('comb','Toan chuyển hóa (HCO₃ '+f1(c.HCO3,0)+'): cân nhắc bicarbonat – không dùng thường quy (UKKA).',{rv:true})):c.HCO3==null?R('nodata','Cần HCO₃/khí máu để quyết định bicarbonat.'):R('noind','Không toan chuyển hóa – bicarbonat không chỉ định.')):null));
 sec('s3','Bước 3: Chuyển kali vào tế bào','i-bolt','dang',S2,n2.concat(['Tác dụng 15–30 phút, kéo dài 4–6 giờ – K tăng trở lại nếu không loại bỏ K.']));
 /* Bước 4 loại K */
 const S3=[],n3=[];
 S3.push(D('szck',sevE||K>=6?R(notTreatYet?'notyet':'prio','Chất gắn kali cho tăng K trung bình và nặng (UKKA 2026): SZC 10 g × 3 lần/ngày, tối đa 72 giờ.'):null));
 S3.push(D('patir',sevE||K>=6?R(notTreatYet?'notyet':'alt','Thay SZC – khởi phát chậm hơn (giờ), không dùng đơn độc khi cấp cứu.'):R(c.has('recur')?'prio':'comb',c.has('recur')?'Tăng K tái phát: chất gắn kali duy trì để giữ thuốc ức chế RAAS (KDIGO 2024).':'Tăng K nhẹ: chất gắn kali khi cần duy trì ACEi/ARB/MRA (KDIGO 2024).')));
 if(c.anur){S3.push(D('furoiv',R('ci','VÔ NIỆU: lợi tiểu KHÔNG phải biện pháp loại K đáng tin cậy.')));}
 else if(!c.dial&&(sevE||K>=6)){S3.push(D('furoiv',R(c.has('dehyd')?'ci':c.has('overload')?'comb':'consult',c.has('dehyd')?'Giảm thể tích: không dùng lợi tiểu – bù dịch.':c.has('overload')?'Còn bài niệu + quá tải: lợi tiểu quai tăng thải K.':'Còn bài niệu, thể tích bình thường: lợi tiểu tăng thải K – cân nhắc, tránh giảm thể tích.')));}
 const krtInd=c.dial==='HD'?(sevE||K>=6?'er':'consult'):(K>=6.5&&(c.anur||c.g5nd||c.aki))||c.has('refr')?'er':(K>=6&&(c.g5nd||c.anur||c.aki))?'urgent':null;
 if(c.dial==='HD')n3.push('<b>Chạy thận nhân tạo</b>: lọc máu là điều trị dứt điểm – liên hệ đơn vị chạy thận '+(sevE?'NGAY (lọc cấp cứu)':'để lọc sớm')+'; điều trị cầu nối (calci nếu biến đổi điện tim, insulin–glucose, salbutamol, SZC) trong khi chờ.');
 else if(c.dial==='PD')n3.push('<b>Lọc màng bụng</b>: tăng K ít gặp – tìm nguyên nhân (ăn uống, thuốc, tan máu); điều trị nội khoa; tăng K nặng/kháng trị → liên hệ đơn vị thận (có thể cần chạy thận cấp).');
 else if(krtInd==='er')n3.push('<b>Chỉ định lọc máu cấp</b>: K ≥ 6,5 kèm '+(c.anur?'vô niệu':c.aki?'AKI':'CKD G5')+(c.has('refr')?' hoặc không đáp ứng điều trị nội khoa':'')+' – hội chẩn thận/hồi sức NGAY (KDIGO 2012; UKKA).');
 else if(krtInd==='urgent')n3.push('K ≥ 6,0 ở '+(c.anur?'người vô niệu':c.aki?'AKI':'CKD G5 chưa lọc máu')+': hội chẩn thận sớm về lọc máu nếu không giảm sau điều trị nội khoa.');
 sec('s4','Bước 4: Loại bỏ kali khỏi cơ thể','i-drop','prio',S3,n3);
 /* nguyên nhân + thuốc */
 const M=[],nm=[];
 if(c.on('ras'))M.push(X('ACEi/ARB',R(K>=6?'hold':'consult',K>=6?'K ≥ 6,0: tạm ngừng (NICE NG203); dùng lại khi K < 5,5 kèm chất gắn kali.':'K 5,5–5,9: không tăng liều; cân nhắc chất gắn kali để duy trì (KDIGO 2024).')));
 if(c.on('mra')||c.on('finer'))M.push(X('MRA/finerenone',R(K>5.5?'hold':'consult','Tạm ngừng khi K > 5,5 (finerenone: ngừng khi > 5,5).')));
 for(const [k,l] of [['ksup','Bổ sung kali/muối kali'],['nsaid','NSAID'],['trimeth','Trimethoprim'],['hep','Heparin'],['bbns','Chẹn beta không chọn lọc']])if(c.on(k))M.push(X(l,R('hold','Ngừng/thay thế – làm tăng K.')));
 if(c.has('adrenal'))nm.push('Nghi suy thượng thận (tăng K + hạ Na + tụt HA): cortisol, hydrocortisone nếu cơn cấp.');
 if(c.HCO3!=null&&c.HCO3<22)nm.push('Toan chuyển hóa góp phần chuyển K ra ngoài tế bào.');
 if(c.GL!=null&&c.GL>250&&c.has('dm'))nm.push('Tăng đường huyết/thiếu insulin (DKA/HHS) – K toàn cơ thể thực tế thường THIẾU; theo dõi K sát khi bắt đầu insulin.');
 sec('cause','Nguyên nhân và thuốc cần xem lại','i-layers','mon',M,nm);
 sec('fu','Bước 5: Theo dõi','i-clock','mon',[],['K sau 1 giờ, 2 giờ, 4 giờ, 6 giờ và 24 giờ sau điều trị cấp (theo mức độ); K tăng trở lại sau 4–6 giờ khi chỉ dùng biện pháp chuyển K.','Đường huyết mao mạch trước insulin và theo dõi ít nhất 6 giờ (UKKA 2026), dày hơn ở CKD G4–G5/AKI/không ĐTĐ; mục tiêu 4–7 mmol/L.','Monitor điện tim liên tục khi K ≥ 6,5 hoặc có biến đổi điện tim; theo dõi hạ K do điều trị quá mức (chất gắn kali, lọc máu).','Tăng K tái phát: tìm nguyên nhân, chế độ ăn, chất gắn kali duy trì, xem lại thuốc.']);
 return finish(o,c,'hyperk');}

/* ================= 5. ĐÁI THÁO ĐƯỜNG ================= */
const BANDS=[['b90','≥ 90'],['b60','60–89'],['b45','45–59'],['b30','30–44'],['b15','15–29'],['b0','< 15'],['HD','Chạy thận'],['PD','Lọc màng bụng']];
const bandOf=c=>c.dial?c.dial:c.eg==null?null:c.eg>=90?'b90':c.eg>=60?'b60':c.eg>=45?'b45':c.eg>=30?'b30':c.eg>=15?'b15':'b0';
/* ma trận: [khởi trị, tiếp tục, liều/ghi chú] – Y có, N không, R giảm liều, C hội chẩn/hạn chế dữ liệu */
const MAT={
 metf:{n:'Metformin',b90:['Y','Y','Liều thường'],b60:['Y','Y','Liều thường; eGFR mỗi 3–6 tháng'],b45:['Y','Y','Liều thường; eGFR mỗi 3–6 tháng'],b30:['N','R','Không khởi trị mới; đang dùng: tối đa 1000 mg/ngày'],b15:['N','N','Chống chỉ định'],b0:['N','N','Chống chỉ định'],HD:['N','N','Chống chỉ định'],PD:['N','N','Chống chỉ định']},
 sglt2:{n:'SGLT2i (empagliflozin/dapagliflozin)',b90:['Y','Y','Bảo vệ thận–tim; hạ đường huyết đầy đủ'],b60:['Y','Y','Như trên'],b45:['Y','Y','Như trên'],b30:['Y','Y','Hạ đường huyết yếu; vẫn bảo vệ thận–tim'],b15:['Y*','Y','Khởi trị: empagliflozin eGFR ≥ 20, dapagliflozin ≥ 25; hạ đường huyết không đáng kể'],b0:['N','Y','Không khởi trị; đang dùng → tiếp tục đến khi lọc máu'],HD:['N','N','Ngừng khi bắt đầu lọc máu'],PD:['N','N','Ngừng khi bắt đầu lọc máu']},
 glp1:{n:'GLP-1 RA (semaglutide, liraglutide, dulaglutide)',b90:['Y','Y','Không chỉnh liều'],b60:['Y','Y','Không chỉnh liều'],b45:['Y','Y','Không chỉnh liều'],b30:['Y','Y','Không chỉnh liều; ưu tiên bổ sung ở ĐTĐ + CKD (KDIGO 2022)'],b15:['Y','Y','Không chỉnh liều; theo dõi mất nước do tiêu hóa'],b0:['C','C','Dữ liệu hạn chế'],HD:['C','C','Dữ liệu hạn chế – tờ HDSD châu Âu không khuyến cáo ở bệnh thận giai đoạn cuối'],PD:['C','C','Dữ liệu hạn chế']},
 dpp4:{n:'DPP-4i',b90:['Y','Y','Sitagliptin 100 mg; linagliptin 5 mg; vildagliptin 50 mg × 2'],b60:['Y','Y','Như trên'],b45:['Y','Y','Sitagliptin 100 mg; vildagliptin 50 mg × 2 (eGFR ≥ 50) / × 1 (< 50)'],b30:['R','R','Sitagliptin 50 mg; vildagliptin 50 mg × 1; linagliptin 5 mg (không chỉnh)'],b15:['R','R','Sitagliptin 25 mg; vildagliptin 50 mg × 1; linagliptin 5 mg'],b0:['R','R','Như trên'],HD:['R','R','Sitagliptin 25 mg; linagliptin 5 mg; vildagliptin 50 mg × 1'],PD:['R','R','Như trên']},
 su:{n:'Sulfonylurea (gliclazide, glimepiride)',b90:['Y','Y','Nguy cơ hạ đường huyết'],b60:['Y','Y','Nguy cơ hạ đường huyết'],b45:['R','R','Liều thấp, theo dõi sát (gliclazide ưu tiên hơn glimepiride)'],b30:['R','R','Liều thấp nhất; nguy cơ hạ đường huyết kéo dài'],b15:['N','N','Chống chỉ định (tờ HDSD châu Âu: suy thận nặng)'],b0:['N','N','Chống chỉ định'],HD:['N','N','Chống chỉ định'],PD:['N','N','Chống chỉ định']},
 ins:{n:'Insulin',b90:['Y','Y','Theo đường huyết'],b60:['Y','Y','Theo đường huyết'],b45:['Y','Y','Nhu cầu có thể giảm'],b30:['Y','Y','Nhu cầu giảm – chỉnh chậm'],b15:['Y','Y','Nhu cầu giảm rõ – liều khởi thấp, theo dõi hạ đường huyết'],b0:['Y','Y','Như trên'],HD:['Y','Y','Ngày lọc có thể cần giảm liều; theo dõi đường huyết quanh buổi lọc'],PD:['Y','Y','Dịch lọc chứa glucose làm tăng nhu cầu insulin']}};
R0.MAT=MAT;
function dmEngine(I){const c=lyCtx(I),o=mkOut(c,'dm'),{out,al,sec,D,X,tr}=o;const s=c.s;
 const typ=s.dmtype||null;c.t1=typ==='t1';
 const anyGl=c.FPG!=null||c.A1c!=null||c.OGTT!=null||c.RPG!=null;
 if(!typ&&!anyGl)return miss(o,['Loại ĐTĐ đã biết (type 1/type 2/đang chẩn đoán) HOẶC xét nghiệm chẩn đoán (glucose đói, HbA1c, OGTT, glucose bất kỳ)']);
 if(typ==='gdm'){out.status='none';out.note='Đái tháo đường thai kỳ: ngoài phạm vi phân hệ – theo phác đồ sản khoa – nội tiết (ADA 2026 mục 15).';return out;}
 /* A. chẩn đoán */
 const dx=[],crit=[],pre=[];
 if(c.FPG!=null){if(c.FPG>=126)crit.push('glucose đói '+gTxt(c.FPG,c.gu)+' ≥ 126 mg/dL');else if(c.FPG>=100)pre.push('glucose đói 100–125');}
 if(c.A1c!=null){if(c.A1c>=6.5)crit.push('HbA1c '+f1(c.A1c)+'% ≥ 6,5%');else if(c.A1c>=5.7)pre.push('HbA1c 5,7–6,4%');}
 if(c.OGTT!=null){if(c.OGTT>=200)crit.push('OGTT 2 giờ '+gTxt(c.OGTT,c.gu)+' ≥ 200 mg/dL');else if(c.OGTT>=140)pre.push('OGTT 2 giờ 140–199');}
 const rpgDx=c.RPG!=null&&c.RPG>=200&&c.has('sym');
 if(rpgDx)crit.push('glucose bất kỳ ≥ 200 mg/dL + triệu chứng tăng đường huyết');
 if(typ==='new'||!typ){if(rpgDx||crit.length>=2)dx.push('<b>Đủ tiêu chuẩn chẩn đoán ĐTĐ</b> (ADA 2026): '+crit.join('; ')+'.');
  else if(crit.length===1)dx.push('<b>Một tiêu chí bất thường</b> ('+crit[0]+'): cần xét nghiệm thứ hai (cùng mẫu khác chỉ số, hoặc lặp lại) để xác định chẩn đoán (ADA 2026).');
  else if(pre.length)dx.push('<b>Tiền đái tháo đường</b>: '+pre.join('; ')+' – thay đổi lối sống, cân nhắc metformin ở nguy cơ cao; tầm soát lại hằng năm (ADA 2026).');
  else if(anyGl)dx.push('Không đủ tiêu chuẩn ĐTĐ/tiền ĐTĐ với xét nghiệm đã nhập.');}
 const a1cBad=c.ckd45||c.has('anemia')||c.has('esa')||c.has('transf')||c.has('hbpath');
 if(c.A1c!=null&&(c.FPG!=null||c.OGTT!=null)){const a=c.A1c>=6.5,g=(c.FPG!=null&&c.FPG>=126)||(c.OGTT!=null&&c.OGTT>=200);if(a!==g)dx.push('<b>HbA1c và glucose KHÔNG ĐỒNG NHẤT</b>: '+(a1cBad?'HbA1c kém tin cậy ('+[c.ckd45?'CKD G4–G5/lọc máu':'',c.has('anemia')?'thiếu máu':'',c.has('esa')?'ESA/sắt':'',c.has('transf')?'truyền máu gần đây':'',c.has('hbpath')?'bệnh hemoglobin':''].filter(Boolean).join(', ')+') → ưu tiên glucose/CGM':'lặp lại xét nghiệm bất thường; dùng chỉ số bất thường để chẩn đoán')+' (ADA 2026).');}
 else if(a1cBad&&c.A1c!=null)dx.push('HbA1c kém tin cậy ở '+(c.ckd45?'CKD G4–G5/lọc máu':'thiếu máu/ESA/truyền máu')+' – đối chiếu glucose mao mạch/CGM.');
 /* phân biệt type */
 if(typ==='new'||typ==='unk'||c.CPEP!=null||c.has('gad')){const t1f=[c.age!=null&&c.age<35?'tuổi < 35':'',c.BMI!=null&&c.BMI<25?'BMI < 25':'',c.has('keto')?'nhiễm ceton/DKA':'',c.has('wloss')?'sụt cân nhanh':'',c.has('gad')?'kháng thể (GAD…) dương tính':''].filter(Boolean);
  let t='';if(c.has('gad'))t='Kháng thể tự miễn dương tính → <b>ĐTĐ type 1</b> (ADA/EASD 2021).';
  else if(c.CPEP!=null)t='C-peptide '+f1(c.CPEP,0)+' pmol/L: '+(c.CPEP<200?'< 200 → gợi ý <b>type 1</b>':c.CPEP>600?'> 600 → gợi ý <b>type 2</b>':'200–600 → trung gian, theo dõi và xét nghiệm lại')+' (ADA/EASD 2021; đo khi glucose đồng thời > 4 mmol/L, đã ngưng insulin cấp).';
  else if(t1f.length)t='Đặc điểm gợi ý type 1: '+t1f.join(', ')+' → định lượng kháng thể (GAD), C-peptide.';
  if(t)dx.push(t);}
 sec('dx','A. Chẩn đoán','i-target','mon',[],dx.length?dx:['ĐTĐ '+(typ==='t1'?'type 1':typ==='t2'?'type 2':'')+' đã chẩn đoán.']);
 /* B. phân tầng + C. mục tiêu */
 const band=bandOf(c);
 const risk=[c.has('ascvd')?'bệnh tim mạch xơ vữa':'',c.has('hf')?'suy tim':'',band&&['b45','b30','b15','b0','HD','PD'].includes(band)?'CKD '+BANDS.find(b=>b[0]===band)[1]:'',c.has('alb')?'albumin niệu':'',c.has('liver')?'bệnh gan':'',c.has('hyporisk')?'nguy cơ hạ đường huyết cao':'',c.has('retino')?'bệnh võng mạc':'',c.has('neuro')?'thần kinh':'',c.has('foot')?'bàn chân ĐTĐ':'',c.has('frail')?'suy yếu':''].filter(Boolean);
 let tgt,tw;
 if(c.has('frail')||c.has('lifelim')){tgt='< 8,0%';tw='suy yếu/tuổi thọ hạn chế/nhiều bệnh nặng – ưu tiên tránh hạ đường huyết; người rất yếu: không dựa vào HbA1c, tránh hạ đường huyết và tăng đường huyết có triệu chứng (ADA 2026 mục 13)';}
 else if(c.has('hyporisk')||(c.elder&&(c.has('ascvd')||c.ckd45))){tgt='< 7,5–8,0%';tw='nguy cơ hạ đường huyết/người cao tuổi nhiều bệnh – cá thể hóa (ADA 2026)';}
 else if(c.ckd45){tgt='< 6,5% đến < 8,0% (cá thể hóa)';tw='CKD G4–G5/lọc máu: KDIGO 2022 – HbA1c kém tin cậy, dùng thêm glucose/CGM';}
 else if(c.elder){tgt='< 7,0–7,5%';tw='người cao tuổi khỏe mạnh (ADA 2026)';}
 else{tgt='< 7,0%';tw='mục tiêu chung; < 6,5% nếu đạt được an toàn, không hạ đường huyết (ADA 2026)';}
 sec('goal','B–C. Phân tầng và mục tiêu điều trị','i-scale','mon',[],['Yếu tố phân tầng: '+(risk.length?risk.join(', '):'chưa nhập')+(c.BMI!=null?'; BMI '+f1(c.BMI):'')+(c.SBP!=null?'; HA '+f1(c.SBP,0):'')+'.','<b>Mục tiêu HbA1c: '+tgt+'</b> – '+tw+'. Không dùng một mục tiêu chung cho mọi người.'+(c.A1c!=null?' Hiện tại '+f1(c.A1c)+'%.':''),'Glucose mao mạch trước ăn 80–130 mg/dL, sau ăn < 180 mg/dL (ADA 2026) – nới lỏng khi nguy cơ hạ đường huyết cao.']);
 /* F. biến chứng cấp – trước thuốc */
 const ac=[];const gl=c.GL;
 if(gl!=null&&gl<70)al('dang','<b>HẠ ĐƯỜNG HUYẾT</b> '+gTxt(gl,c.gu)+' – xử trí ngay theo phân hệ Hạ đường huyết.');
 const ket=c.has('keto')||c.has('ketpos');
 if(ket&&(c.PH!=null&&c.PH<7.3||c.HCO3!=null&&c.HCO3<18)){al('dang','<b>NHIỄM TOAN CETON (DKA)</b>'+(gl!=null&&gl<250?' – đường huyết < 250 mg/dL: <b>DKA đường huyết bình thường</b>'+(c.on('sglt2')?' liên quan SGLT2i':''):'')+': nhập viện, theo phác đồ DKA (ADA/EASD 2024); K < 3,3 → hoãn insulin.');}
 else if(ket)ac.push('Có ceton: đánh giá khí máu (pH, HCO₃) để loại trừ DKA.');
 if(gl!=null&&gl>=600&&(c.Posm==null||c.Posm>320)&&!(c.PH!=null&&c.PH<7.3))al('dang','<b>Nghi HHS</b> (glucose ≥ 600 mg/dL'+(c.Posm!=null?', ALTT '+f1(c.Posm,0):' – cần ALTT')+'): bù dịch tích cực, theo phác đồ HHS.');
 if(c.on('sglt2')&&(c.has('ill')||c.has('dehyd')||c.has('surg')))ac.push('SGLT2i: tạm ngừng khi ốm cấp/mất nước/nhịn ăn; ngừng ≥ 3 ngày trước phẫu thuật (ADA 2026).');
 if(c.has('dehyd')||c.aki)ac.push('Mất nước/AKI: tạm ngừng metformin, SGLT2i, lợi tiểu, ACEi/ARB (ngày ốm); bù dịch; theo dõi creatinin, K, ceton.');
 sec('acute','F. Biến chứng cấp và ngày ốm','i-alert','caut',[],ac);
 /* D–E. thuốc theo eGFR */
 const T=[],tn=[];const on=c.on,MATS=k=>band?MAT[k][band]:null;
 const confirmed=typ==='t1'||typ==='t2'||(typ==='new'&&(rpgDx||crit.length>=2));
 if(!confirmed)tn.push('<b>Chưa xác định chẩn đoán ĐTĐ</b> – không đề xuất thuốc hạ đường huyết; hoàn tất chẩn đoán trước.');
 else if(!band)tn.push('<b>Chưa có eGFR/tình trạng lọc máu</b> – không thể chọn thuốc theo chức năng thận.');
 if(!confirmed){}
 else if(c.t1){T.push(D('insbas',R('prio','ĐTĐ type 1: insulin nền + bữa ăn (basal–bolus) hoặc bơm insulin – KHÔNG BAO GIỜ ngừng insulin nền (ADA 2026).')));T.push(D('insbol',R('prio','Insulin bữa ăn theo lượng carbohydrate.')));
  T.push(X('SGLT2i',R('ci','ĐTĐ type 1: không chỉ định SGLT2i (nguy cơ DKA).')));T.push(X('Sulfonylurea/DPP-4i/metformin đơn độc',R('noind','Không thay thế insulin ở type 1.')));}
 else if(band){
  const cardioRenal=c.has('ascvd')||c.has('hf')||['b45','b30','b15','b0'].includes(band)||c.has('alb');
  const aboveT=c.A1c!=null&&c.A1c>=(c.has('frail')||c.has('hyporisk')?8:7);
  const severeHyper=(c.A1c!=null&&c.A1c>10)||(gl!=null&&gl>=300)||c.has('sym')&&c.has('wloss');
  /* metformin */
  const m=MATS('metf');let rm;
  if(c.aki||c.has('dehyd')||c.has('sepsis'))rm=R(on('metf')?'hold':'notyet','AKI/mất nước/nhiễm khuẩn nặng: tạm ngừng – nguy cơ nhiễm toan lactic.');
  else if(m[1]==='N')rm=R('ci','eGFR < 30/lọc máu: metformin chống chỉ định.');
  else if(on('metf'))rm=R(m[1]==='R'?'reduce':'cont',m[2]+'.');
  else if(m[0]==='N')rm=R('notyet','eGFR 30–44: không khởi trị mới metformin (FDA).');
  else rm=R('prio','Thuốc nền ĐTĐ type 2 khi eGFR ≥ 45 (KDIGO 2022; ADA 2026).');
  if(c.has('liver')&&rm.status!=='ci'&&c.has('cirrd'))rm=R('ci','Suy gan mất bù: tránh metformin.');
  T.push(D('metf',rm));
  /* SGLT2 */
  const sg=MATS('sglt2');let rs;
  if(c.has('dehyd')||c.aki||c.has('ill')||ket)rs=R(on('sglt2')?'hold':'notyet','Ốm cấp/mất nước/AKI/ceton: tạm ngừng, dùng lại khi ổn định.');
  else if(c.dial)rs=R(on('sglt2')?'hold':'noind','Lọc máu: ngừng SGLT2i.');
  else if(on('sglt2'))rs=R('cont','Tiếp tục đến khi lọc máu (KDIGO 2022/2024).');
  else if(sg[0]==='N'||(c.eg!=null&&c.eg<20))rs=R('notyet','eGFR < 20: không khởi trị mới SGLT2i (empagliflozin ≥ 20, dapagliflozin ≥ 25).');
  else rs=R(cardioRenal?'prio':'comb',(cardioRenal?'ĐTĐ type 2 có CKD/albumin niệu/suy tim/xơ vữa: SGLT2i bảo vệ thận–tim, KHÔNG phụ thuộc HbA1c (KDIGO 2022; ADA 2026).':'Lựa chọn hạ đường huyết có lợi ích tim–thận.')+(sg[0]==='Y*'?' '+sg[2]+'.':''));
  T.push(D(band==='b15'&&c.eg!=null&&c.eg<25?'empa':'empa',rs));if(rs.status==='prio'||rs.status==='comb')T.push(D('dapa',R('alt','Thay empagliflozin – chọn MỘT SGLT2i'+(c.eg!=null&&c.eg<25?' (dapagliflozin chỉ khởi trị khi eGFR ≥ 25)':'')+'.')));
  /* GLP-1 */
  const gp=MATS('glp1');let rg;
  if(on('glp1'))rg=R(gp[1]==='C'?'consult':'cont',gp[1]==='C'?gp[2]+' – đánh giá tiếp tục.':'Tiếp tục.');
  else if(gp[0]==='C')rg=R('consult',gp[2]+'.');
  else if(c.has('panc')||c.has('mtc'))rg=R('ci','Tiền sử viêm tụy/ung thư tuyến giáp thể tủy, MEN2.');
  else if(cardioRenal&&(aboveT||c.has('ascvd')||(c.BMI!=null&&c.BMI>=30)))rg=R('prio','ĐTĐ + CKD/xơ vữa/béo phì, cần thêm thuốc: GLP-1 RA có lợi ích tim mạch, ưu tiên bổ sung (KDIGO 2022; ADA 2026; FLOW).');
  else if(aboveT||(c.BMI!=null&&c.BMI>=30))rg=R('comb','Thêm khi chưa đạt mục tiêu/cần giảm cân (ADA 2026).');
  else rg=null;
  if(rg){T.push(D('sema',rg));if(rg.status==='prio'||rg.status==='comb'){T.push(D('lira',R('alt','Thay semaglutide – chọn MỘT GLP-1 RA.',{rv:true})));T.push(D('dula',R('alt','Thay semaglutide – chọn MỘT GLP-1 RA.',{rv:true})));}}
  /* DPP-4 */
  let rd=null;const glpOn=on('glp1')||(rg&&['prio','comb'].includes(rg.status));
  if(on('dpp4'))rd=on('glp1')?R('hold','Đang dùng GLP-1 RA: ngừng DPP-4i (không thêm lợi ích).'):R(MATS('dpp4')[1]==='R'?'reduce':'cont',MATS('dpp4')[2]+'.');
  else if(aboveT&&!glpOn)rd=R('alt','Khi không dùng được GLP-1 RA: DPP-4i ít hạ đường huyết – '+MATS('dpp4')[2]+'.');
  if(rd){T.push(D(c.has('liver')?'lina':'lina',rd));if(['alt','reduce','cont'].includes(rd.status)&&!on('glp1'))T.push(D('sita',R('alt','Thay linagliptin – chỉnh liều theo eGFR.')));}
  /* SU */
  const su=MATS('su');let ru=null;
  if(on('su'))ru=su[1]==='N'?R('ci','eGFR < 30/lọc máu: ngừng sulfonylurea (tờ HDSD).'):c.has('hyporisk')||(gl!=null&&gl<70)?R('hold','Nguy cơ/đang hạ đường huyết: giảm liều hoặc ngừng sulfonylurea (ADA 2026).'):R(su[1]==='R'?'reduce':'cont',su[2]+'.');
  else if(aboveT&&su[0]!=='N'&&!c.has('hyporisk')&&!c.elder)ru=R('alt','Chi phí thấp; nguy cơ hạ đường huyết – '+su[2]+'.');
  else if(aboveT&&(su[0]==='N'||c.has('hyporisk')))ru=R(su[0]==='N'?'ci':'notyet',su[0]==='N'?'eGFR < 30/lọc máu: chống chỉ định sulfonylurea.':'Nguy cơ hạ đường huyết cao: tránh sulfonylurea.');
  if(ru)T.push(D('glic',ru));
  /* insulin */
  let ri=null;
  if(on('ins'))ri=R(c.has('hyporisk')||(gl!=null&&gl<70)?'reduce':'cont',(c.has('hyporisk')||(gl!=null&&gl<70)?'Hạ đường huyết/nguy cơ: giảm liều 10–20%, tìm nguyên nhân (ADA 2026). ':'')+MAT.ins[band][2]+'.');
  else if(severeHyper)ri=R('prio','HbA1c > 10% hoặc glucose ≥ 300 mg/dL hoặc triệu chứng dị hóa: cân nhắc insulin (ADA 2026). '+MAT.ins[band][2]+'.');
  else if(aboveT&&c.A1c!=null&&c.A1c>=9)ri=R('comb','Chưa đạt mục tiêu dù thuốc uống/GLP-1 RA: thêm insulin nền (ADA 2026).');
  if(ri)T.push(D('insbas',ri));
  if(on('ins')&&c.A1c!=null&&c.A1c>=(c.has('hyporisk')?8:7.5)&&!c.has('hyporisk'))T.push(D('insbol',R('comb','Đã dùng insulin nền chưa đạt mục tiêu (liều nền > 0,5 đv/kg hoặc glucose đói đạt mà HbA1c cao): thêm insulin bữa ăn lớn nhất, hoặc chuyển premix/GLP-1 RA (ADA 2026).')));
  if(on('su')&&on('ins'))tn.push('Sulfonylurea + insulin: tăng nguy cơ hạ đường huyết – thường ngừng sulfonylurea khi dùng insulin bữa ăn.');
 }
 /* ma trận */
 if(band){const sym={Y:'được',N:'KHÔNG',R:'giảm liều','Y*':'được (theo từng thuốc)',C:'hạn chế dữ liệu'};
  tn.push('<details class="pdd"><summary>Ma trận thuốc – eGFR '+BANDS.find(b=>b[0]===band)[1]+' (khởi trị / tiếp tục / liều)</summary><ul class="mtl">'+Object.values(MAT).map(r=>'<li><b>'+r.n+'</b>: khởi trị <b>'+sym[r[band][0]]+'</b> · tiếp tục <b>'+sym[r[band][1]]+'</b> – '+r[band][2]+'</li>').join('')+'</ul></details>');}
 sec('drug','D–E. Thuốc điều trị theo chức năng thận','i-pill','prio',T,tn);
 sec('fu','Theo dõi','i-clock','mon',[],['HbA1c mỗi 3 tháng khi chưa đạt/đổi thuốc, 6 tháng khi ổn định (kém tin cậy ở CKD G4–G5/thiếu máu → glucose/CGM).','eGFR, UACR ít nhất mỗi năm (mỗi 3–6 tháng khi eGFR < 45 hoặc đang dùng metformin); K khi dùng ACEi/ARB/MRA/finerenone.','Khám mắt, bàn chân, thần kinh hằng năm; huyết áp, lipid mỗi lần khám.','Giáo dục nhận biết và xử trí hạ đường huyết khi dùng insulin/sulfonylurea; kế hoạch ngày ốm.']);
 return finish(o,c,'dm');}

/* ================= 6. HẠ ĐƯỜNG HUYẾT ================= */
const INSDUR={rapid:'3–5 giờ',reg:'6–8 giờ',nph:'12–18 giờ',long:'24 giờ (degludec ≥ 42 giờ)',mix:'12–18 giờ'};
function hypogEngine(I){const c=lyCtx(I),o=mkOut(c,'hypog'),{out,al,sec,D,X,tr}=o;const s=c.s;
 if(c.GL==null)return miss(o,['Đường huyết (chọn đơn vị mg/dL hoặc mmol/L)']);
 const gl=c.GL,cons=s.cons||null;
 if(gl>=70&&!c.has('recent')){out.status='none';out.note='Đường huyết '+gTxt(gl,c.gu)+' – không hạ đường huyết (ngưỡng < 70 mg/dL – 3,9 mmol/L).';return out;}
 if(!cons)return miss(o,['Tri giác: tỉnh và nuốt được / rối loạn ý thức – không nuốt được / hôn mê – co giật']);
 const impaired=cons!=='alert'||c.has('seiz');
 const lvl=impaired?3:gl<54?2:1;
 tr('Quy đổi: '+f1(gl,0)+' mg/dL ÷ 18 = '+f1(gl/18,1)+' mmol/L (ADA dùng hệ số 18)');
 const n=['Đường huyết '+gTxt(gl,c.gu)+' – <b>mức '+lvl+'</b> (ADA 2026: mức 1 54–69 mg/dL [3,0–3,8 mmol/L]; mức 2 < 54 mg/dL [< 3,0]; mức 3 = nặng, cần người khác hỗ trợ do thay đổi tâm thần/thể chất, không phụ thuộc trị số).'];
 if(lvl===3)al('dang','<b>HẠ ĐƯỜNG HUYẾT NẶNG (MỨC 3)</b>: ABC, KHÔNG cho ăn uống qua miệng; glucose TM ngay (hoặc glucagon nếu chưa có đường truyền).');
 else if(lvl===2)al('caut','<b>Hạ đường huyết mức 2</b> (< 54 mg/dL): xử trí ngay, tìm nguyên nhân, xem lại phác đồ.');
 const T=[],tn=[];
 if(!impaired){T.push(D('cho15',R('er','Tỉnh, nuốt được: 15–20 g glucose/carbohydrate nhanh; kiểm tra lại sau 15 phút, nhắc lại nếu < 70 mg/dL (quy tắc 15–15) (ADA 2026; JBDS).'+(c.ckd45?' CKD G4–G5/lọc máu: dùng viên glucose/nước đường, TRÁNH nước ép trái cây giàu kali.':''))));
  T.push(D('glucIV',R(c.has('fail3')?'er':'notyet',c.has('fail3')?'Đã 3 lần carbohydrate uống không hiệu quả: glucose TM (JBDS).':'Chỉ khi uống thất bại sau 3 lần hoặc tri giác xấu đi.')));}
 else{T.push(D('cho15',R('ci','Rối loạn ý thức/không nuốt được: KHÔNG cho uống đường/thức ăn (hít sặc).')));
  T.push(D('glucIV',R(c.has('iv')||!c.has('noiv')?'er':'notyet',c.has('noiv')?'Chưa có đường truyền – dùng glucagon, đặt đường truyền.':'Glucose TM 15–20 g trong 10–15 phút (150–200 mL glucose 10% hoặc 75–100 mL glucose 20%; tránh 50%); kiểm tra lại sau 10 phút (JBDS).')));
  T.push(D('glucagon',R(c.has('noiv')?'er':'alt',(c.has('noiv')?'Chưa có đường truyền: ':'Khi chưa đặt được đường truyền: ')+'glucagon 1 mg tiêm bắp (một lần) – kém hiệu quả khi do sulfonylurea, suy gan, rượu, nhịn đói (ADA 2026; JBDS).')));
  if(c.on('insiv'))tn.push('Đang truyền insulin TM: NGỪNG ngay; khởi động lại với tốc độ thấp hơn khi đường huyết > 4 mmol/L (JBDS).');}
 T.push(D('gluc10inf',R(c.has('npo')||c.on('su')||c.ckd45||c.has('recur')||c.has('hkins')||lvl===3?'prio':'noind',c.has('npo')?'Nhịn ăn: glucose 10% duy trì sau khi đường huyết > 70 mg/dL.':c.on('su')||c.ckd45||c.has('recur')?'Nguy cơ tái hạ đường huyết kéo dài (sulfonylurea/CKD/tái diễn): truyền duy trì + theo dõi mỗi 1–2 giờ.':c.has('hkins')?'Sau insulin–glucose điều trị tăng K: glucose 10% 50 mL/giờ × 5 giờ (UKKA).':lvl===3?'Sau hạ đường huyết nặng: duy trì đến khi ăn được.':'Ăn được – không cần truyền duy trì.')));
 sec('tx','Xử trí ngay','i-alert','dang',T,tn.concat(['Sau khi đường huyết ≥ 70 mg/dL và tỉnh: ăn bữa chính hoặc 20 g carbohydrate tác dụng kéo dài (40 g nếu đã dùng glucagon) (JBDS).']));
 /* nguyên nhân */
 const C=[],cn=[];
 if(c.on('su')){const st=s.sutype||null;C.push(D('octreo',R(c.has('recur')||lvl>=2?'comb':'consult','Hạ đường huyết do sulfonylurea tái diễn dù đã truyền glucose: octreotide ức chế tiết insulin (dùng ngoài chỉ định – chờ kiểm duyệt).',{rv:true})));
  cn.push('<b>Sulfonylurea'+(st?' ('+({glic:'gliclazide',glim:'glimepiride',glib:'glibenclamide'})[st]+')':'')+'</b>: nguy cơ tái hạ đường huyết kéo dài – NHẬP VIỆN, theo dõi đường huyết mỗi 1–2 giờ ít nhất 24 giờ'+(c.ckd45||c.renal==='G3'||st==='glib'||st==='glim'?' (kéo dài 48–72 giờ khi suy thận/glibenclamide/glimepiride)':'')+'; ngừng sulfonylurea; truyền glucose có thể kích thích tiết insulin → octreotide khi tái diễn.');
  C.push(X('Sulfonylurea đang dùng',R(c.ckd45?'ci':'hold',c.ckd45?'eGFR < 30/lọc máu: chống chỉ định – ngừng hẳn.':'Ngừng; đánh giá lại chỉ định.')));}
 if(c.on('ins')){const it=s.instype||null;cn.push('<b>Insulin'+(it?' ('+({rapid:'nhanh',reg:'regular',nph:'NPH',long:'nền tác dụng kéo dài',mix:'trộn sẵn'})[it]+')':'')+'</b>'+(it?': thời gian tác dụng ≈ '+INSDUR[it]+' – theo dõi tái hạ đường huyết tương ứng':': xác định loại insulin, giờ tiêm, liều để ước thời gian tác dụng')+(c.has('insover')?'; QUÁ LIỀU insulin: theo dõi kéo dài, truyền glucose liên tục, nhập viện':'')+'. Hạ đường huyết không rõ nguyên nhân → giảm liều 10–20% (ADA 2026).');}
 if(c.ckd45)cn.push('<b>CKD G4–G5/lọc máu</b>: giảm thanh thải insulin và sulfonylurea, giảm tân tạo glucose tại thận, ăn kém/suy dinh dưỡng → tái phát kéo dài; giảm liều insulin, ngừng sulfonylurea, DPP-4i chỉnh liều (sitagliptin 25 mg; linagliptin không chỉnh)'+(c.dial==='HD'?'; chạy thận: hạ đường huyết trong/sau buổi lọc – theo dõi quanh buổi lọc, xem lại liều ngày lọc':'')+'.');
 if(c.has('nodm'))cn.push('<b>Không ĐTĐ</b>: xác định tam chứng Whipple; lấy máu TRONG cơn: glucose, insulin, C-peptide, proinsulin, beta-hydroxybutyrate, tầm soát sulfonylurea; cân nhắc suy thượng thận, suy gan, nhiễm khuẩn, rượu, insulinoma (Endocrine Society 2009).');
 for(const [k,l] of [['fast','nhịn ăn/bỏ bữa'],['liver','suy gan'],['sepsis','nhiễm khuẩn'],['adrenal','suy thượng thận'],['etoh','rượu'],['exer','vận động nhiều']])if(c.has(k))cn.push('Yếu tố: '+l+'.');
 if(c.has('hkins'))cn.push('<b>Sau insulin–glucose điều trị tăng K</b>: hạ đường huyết muộn 1–6 giờ, nhất là CKD G4–G5/AKI, không ĐTĐ, đường huyết trước < 7 mmol/L – theo dõi ≥ 6 giờ (UKKA 2026).');
 sec('cause','Nguyên nhân và thuốc','i-layers','mon',C,cn);
 const disc=['Đường huyết ổn định ≥ 70 mg/dL nhiều lần, không tái hạ đường huyết trong thời gian theo dõi phù hợp loại thuốc (sulfonylurea ≥ 24 giờ, lâu hơn ở CKD).','Đã xác định nguyên nhân; đã điều chỉnh phác đồ (giảm/ngừng insulin, sulfonylurea).','Ăn uống được; có máy đo đường huyết, kế hoạch theo dõi, tái khám.','Giáo dục bệnh nhân/người nhà: nhận biết triệu chứng, quy tắc 15–15, glucagon tại nhà nếu nguy cơ cao.'];
 sec('fu','Theo dõi và tiêu chí xuất viện','i-clock','mon',[],['Đường huyết sau 10–15 phút mỗi lần xử trí; sau đó mỗi 1–2 giờ trong 4–6 giờ (lâu hơn với sulfonylurea/insulin tác dụng kéo dài/CKD).'].concat(disc));
 n.push('Triệu chứng giao cảm (run, vã mồ hôi, hồi hộp, đói) và thần kinh (lú lẫn, rối loạn hành vi, co giật, hôn mê); người cao tuổi, dùng chẹn beta, hạ đường huyết tái diễn có thể mất triệu chứng cảnh báo.');
 out.sections.unshift({key:'dx',title:'Phân loại (ADA)',icon:'i-target',tone:'mon',items:[],notes:n});
 return finish(o,c,'hypog');}

const ENG={hypona:hyponaEngine,hyperna:hypernaEngine,hypok:hypokEngine,hyperk:hyperkEngine,dm:dmEngine,hypog:hypogEngine};
R0.LY=ENG;
/* ================= UI dùng chung ================= */
const MEDL=[['ras','ACEi/ARB'],['mra','Spironolacton/eplerenon'],['finer','Finerenone'],['loop','Lợi tiểu quai'],['thz','Thiazide'],['ksup','Bổ sung kali'],['nsaid','NSAID'],['trimeth','Trimethoprim'],['hep','Heparin'],['digox','Digoxin'],['beta2','Salbutamol liều cao'],['ssri','SSRI'],['carba','Carbamazepin/oxcarbazepin'],['lith','Lithi'],['ins','Insulin'],['insiv','Insulin truyền TM'],['su','Sulfonylurea'],['metf','Metformin'],['sglt2','SGLT2i'],['glp1','GLP-1 RA'],['dpp4','DPP-4i']];
const MODCFG={
 hypona:{t:'Hạ natri máu',f:[['na','Natri máu','mmol/L'],['gl','Glucose máu','gu'],['posm','ALTT máu','mOsm/kg'],['urea','Ure máu','mmol/L'],['uosm','ALTT niệu','mOsm/kg'],['una','Na niệu','mmol/L'],['uk','K niệu','mmol/L'],['k','Kali máu','mmol/L'],['uoh','Nước tiểu','mL/giờ'],['gcs','Glasgow',''],['na0','Na lúc bắt đầu điều trị','mmol/L'],['hrs','Thời gian từ khi bắt đầu','giờ']],
  s:[['sx','Triệu chứng',[['none','Không/nhẹ'],['mod','Vừa (buồn nôn, lú lẫn, đau đầu)','caut'],['sev','Nặng (nôn, co giật, ngủ gà, hôn mê, suy hô hấp)','dang']]],['onset','Thời gian',[['acute','Cấp < 48 giờ'],['chronic','Mạn ≥ 48 giờ'],['unk','Không rõ']]],['vol','Thể tích',[['hypo','Giảm'],['eu','Bình thường'],['hyper','Tăng']]]],
  c:[['seiz','Co giật','dang'],['coma','Hôn mê','dang'],['drop10','Na giảm > 10 mmol/L cấp'],['etoh','Nghiện rượu'],['maln','Suy dinh dưỡng'],['liver','Bệnh gan nặng'],['hf','Suy tim'],['cirr','Xơ gan'],['adrenal','Nghi suy thượng thận'],['overload','Quá tải dịch']],med:['thz','loop','ssri','carba']},
 hyperna:{t:'Tăng natri máu',f:[['na','Natri máu','mmol/L'],['gl','Glucose máu','gu'],['uosm','ALTT niệu','mOsm/kg'],['uo','Nước tiểu','mL/24 giờ'],['gcs','Glasgow',''],['na0','Na lúc bắt đầu điều trị','mmol/L'],['hrs','Thời gian từ khi bắt đầu','giờ']],
  s:[['onset','Thời gian',[['acute','Cấp < 48 giờ'],['chronic','Mạn/không rõ']]],['vol','Thể tích',[['hypo','Giảm'],['eu','Bình thường'],['hyper','Tăng']]]],
  c:[['shock','Sốc giảm thể tích','dang'],['consc','Rối loạn ý thức','dang'],['seiz','Co giật','dang'],['npo','Không uống/sonde được'],['gi','Mất qua tiêu hóa'],['cdi','Đái tháo nhạt trung ương'],['ndi','Đái tháo nhạt do thận'],['hf','Suy tim'],['elderx','Không tự tiếp cận nước']],med:['loop','lith']},
 hypok:{t:'Hạ kali máu',f:[['k','Kali máu','mmol/L'],['mg','Magnesi máu','mmol/L'],['hco3','HCO₃','mmol/L'],['uk','K niệu','mmol/L'],['hr','Nhịp tim','lần/phút']],s:[],
  c:[['ecgk','Biến đổi điện tim (U, ST↓, QT dài)','dang'],['arr','Loạn nhịp','dang'],['para','Yếu cơ/liệt','dang'],['npo','Không uống được'],['cad','Bệnh mạch vành'],['hf','Suy tim'],['gi','Tiêu chảy/nôn'],['htn','Tăng huyết áp'],['refeed','Nuôi ăn lại'],['dka','DKA/HHS đang điều trị']],med:['loop','thz','ins','beta2','digox']},
 hyperk:{t:'Tăng kali máu',f:[['k','Kali máu','mmol/L'],['gl','Đường huyết trước điều trị','gu'],['hco3','HCO₃','mmol/L'],['ph','pH',''],['uo','Nước tiểu','mL/24 giờ']],s:[],
  c:[['ecgok','Điện tim bình thường'],['ecgt','T cao nhọn','dang'],['ecgp','Mất sóng P/PR dài','dang'],['ecgqrs','QRS giãn rộng','dang'],['brady','Nhịp chậm/block','dang'],['arrest','Ngừng tuần hoàn','dang'],['hemol','Mẫu tan máu'],['plt','Tăng tiểu cầu'],['wbc','Tăng bạch cầu'],['dm','Có ĐTĐ'],['overload','Quá tải dịch'],['dehyd','Giảm thể tích'],['tachy','Nhịp nhanh'],['recur','Tăng K tái phát'],['refr','Không đáp ứng điều trị nội khoa','dang'],['adrenal','Nghi suy thượng thận']],med:['ras','mra','finer','ksup','nsaid','trimeth','hep','digox','ins']},
 dm:{t:'Đái tháo đường',f:[['fpg','Glucose đói','gu'],['a1c','HbA1c','%'],['ogtt','OGTT 2 giờ','gu'],['rpg','Glucose bất kỳ','gu'],['gl','Glucose hiện tại','gu'],['cpep','C-peptide','pmol/L'],['bmi','BMI','kg/m²'],['sbp','HA tâm thu','mmHg'],['ph','pH',''],['hco3','HCO₃','mmol/L'],['posm','ALTT máu','mOsm/kg']],
  s:[['dmtype','Loại ĐTĐ',[['t2','Type 2'],['t1','Type 1'],['new','Đang chẩn đoán'],['gdm','Thai kỳ']]]],
  c:[['sym','Triệu chứng tăng đường huyết'],['wloss','Sụt cân nhanh'],['keto','Nhiễm ceton','dang'],['gad','Kháng thể GAD (+)'],['ascvd','Bệnh tim mạch xơ vữa'],['hf','Suy tim'],['alb','Albumin niệu'],['liver','Bệnh gan'],['cirrd','Xơ gan mất bù'],['hyporisk','Nguy cơ hạ đường huyết cao','caut'],['frail','Suy yếu'],['lifelim','Tuổi thọ hạn chế'],['retino','Bệnh võng mạc'],['neuro','Bệnh thần kinh'],['foot','Bàn chân ĐTĐ'],['anemia','Thiếu máu'],['esa','Dùng ESA/sắt'],['panc','Tiền sử viêm tụy'],['ill','Ốm cấp'],['dehyd','Mất nước'],['sepsis','Nhiễm khuẩn nặng']],med:['metf','sglt2','glp1','dpp4','su','ins','ras']},
 hypog:{t:'Hạ đường huyết',f:[['gl','Đường huyết','gu']],
  s:[['cons','Tri giác',[['alert','Tỉnh, nuốt được'],['impaired','Rối loạn ý thức/không nuốt','dang'],['coma','Hôn mê','dang']]],['instype','Loại insulin',[['rapid','Nhanh'],['reg','Regular'],['nph','NPH'],['long','Nền kéo dài'],['mix','Trộn sẵn']]],['sutype','Sulfonylurea',[['glic','Gliclazide'],['glim','Glimepiride'],['glib','Glibenclamide']]]],
  c:[['seiz','Co giật','dang'],['noiv','Chưa có đường truyền'],['npo','Nhịn ăn'],['fail3','Uống 3 lần không hiệu quả','caut'],['recur','Tái diễn'],['insover','Quá liều insulin','dang'],['nodm','Không ĐTĐ'],['hkins','Sau insulin–glucose (tăng K)','caut'],['fast','Bỏ bữa'],['liver','Suy gan'],['sepsis','Nhiễm khuẩn'],['adrenal','Suy thượng thận'],['etoh','Rượu']],med:['ins','insiv','su','dpp4']}};
const L0=()=>({v:{},s:{gu:'mg'},m:new Set()});let LY=L0(),lastLY={};
const lyIn=()=>({v:LY.v,s:LY.s,m:[...LY.m]});
R0.loadLY=inp=>{LY={v:Object.assign({},inp.v||{}),s:Object.assign({gu:'mg'},inp.s||{}),m:new Set(inp.m||[])};};
function lyDraw(mod){const el=document.getElementById('lyW_'+mod);if(!el)return;const cfg=MODCFG[mod],W='ly_'+mod,{chip,fld,grp,outHTML}=U;
 const out=ENG[mod](lyIn()),c=out.ctx;lastLY[mod]=out;const unit=u=>u==='gu'?(LY.s.gu==='mmol'?'mmol/L':'mg/dL'):u;
 let h='<div class="sec-t">'+ic('i-target')+'Thông số bệnh nhân – '+cfg.t+' <small>hồ sơ dùng chung cho 6 phân hệ điện giải – ĐTĐ; ô trống = chưa có dữ liệu</small><span class="sp"><button class="ibtn" data-act="w:'+W+':reset~1">'+ic('i-reset','sm')+'Đặt lại</button></span></div>';
 h+='<div class="pfgrid">'+fld('ly_age','Tuổi','năm',LY.v.age)+fld('ly_wt','Cân nặng','kg',LY.v.wt)+fld('ly_egfr','eGFR','mL/phút/1,73 m²',LY.v.egfr)+fld('ly_uo','Nước tiểu','mL/24 giờ',LY.v.uo)+'</div>';
 h+=grp('Giới',chip(W,'s','sex|m','Nam',LY.s.sex==='m','',1)+chip(W,'s','sex|f','Nữ',LY.s.sex==='f','',1));
 h+=grp('Chức năng thận',RENAL.map(r=>chip(W,'s','renal|'+r[0],r[1],LY.s.renal===r[0],'',1)).join('')+chip(W,'m','aki','AKI',LY.m.has('aki'),'caut',0)+chip(W,'m','anur','Vô niệu',LY.m.has('anur'),'dang',0));
 if(cfg.f.some(f=>f[2]==='gu'))h+=grp('Đơn vị glucose',chip(W,'s','gu|mg','mg/dL',LY.s.gu!=='mmol','',1)+chip(W,'s','gu|mmol','mmol/L',LY.s.gu==='mmol','',1));
 h+='<div class="pfgrid">'+cfg.f.map(f=>fld('ly_'+f[0],f[1],unit(f[2]),LY.v[f[0]])).join('')+'</div>';
 cfg.s.forEach(([k,l,opts])=>{h+=grp(l,opts.map(op=>chip(W,'s',k+'|'+op[0],op[1],LY.s[k]===op[0],op[2]||'',1)).join(''));});
 h+=grp('Lâm sàng',cfg.c.map(x=>chip(W,'m',x[0],x[1],LY.m.has(x[0]),x[2]||'',0)).join(''));
 h+=grp('Thuốc đang dùng',MEDL.filter(x=>cfg.med.includes(x[0])||LY.m.has('d_'+x[0])).map(x=>chip(W,'m','d_'+x[0],x[1],LY.m.has('d_'+x[0]),'',0)).join(''),'thuốc chọn ở phân hệ khác vẫn hiện');
 h+='<div class="pout">';
 if(out.status==='miss')h+='<div class="note t-caut">'+ic('i-info','sm')+'<span><b>CHƯA ĐỦ DỮ LIỆU THIẾT YẾU</b> – không đưa khuyến nghị điều trị. Cần: '+out.missing.join('; ')+'.</span></div>'+out.alerts.map(a=>'<div class="note t-'+a[0]+'">'+ic('i-alert','sm')+'<span>'+a[1]+'</span></div>').join('');
 else if(out.status==='none')h+='<div class="note t-prio">'+ic('i-check','sm')+'<span>'+out.note+'</span></div>'+out.alerts.map(a=>'<div class="note t-'+a[0]+'">'+ic('i-alert','sm')+'<span>'+a[1]+'</span></div>').join('');
 else{h+='<div class="phead"><div><b>'+cfg.t+'</b><small>'+[c.Na!=null?'Na '+f1(c.Na):'',c.K!=null?'K '+f1(c.K):'',c.GL!=null?'Glucose '+gTxt(c.GL,c.gu):'',c.renal?'Thận: '+(RENAL.find(r=>r[0]===c.renal)||[0,c.renal])[1]:''].filter(Boolean).join(' · ')+'</small></div><button class="ibtn" data-act="w:'+W+':copy~1">'+ic('i-copy','sm')+'Sao chép</button></div>';h+=outHTML(out,c,U.deep());}
 h+='</div>';el.innerHTML=h;}
for(const mod of Object.keys(MODCFG)){const W='ly_'+mod;
 EXTW[W]={html:()=>'<div class="card pw" id="lyW_'+mod+'"></div>',after(){const el=document.getElementById('lyW_'+mod);if(!el)return;lyDraw(mod);U.bindInputs(el,()=>LY.v,()=>lyDraw(mod));},
  act(x){const i=x.indexOf('~'),k=x.slice(0,i),val=x.slice(i+1);
   if(k==='reset')LY=L0();
   else if(k==='copy'){const out=lastLY[mod];if(!out||out.status!=='ok')return;copyText(U.outText('PHÂN HỆ '+MODCFG[mod].t.toUpperCase(),'',out,out.ctx),'Đã sao chép (chỉ thuốc phù hợp).');return;}
   else if(k==='s'){const [kk,vv]=val.split('|');LY.s[kk]=LY.s[kk]===vv&&kk!=='gu'?null:vv;if(kk==='gu'){}}
   else if(k==='m'){LY.m.has(val)?LY.m.delete(val):LY.m.add(val);const XX={anur:null};}
   lyDraw(mod);}};}
const MAP={hypona:'hypona',hypernat:'hyperna',hypok:'hypok',hyperk:'hyperk',t2d:'dm',hypog:'hypog'};
for(const [id,mod] of Object.entries(MAP)){const d=D[id];if(!d||!d.tabs)continue;const tid=d.tabs.find(t=>t[0]==='now')?'now':d.tabs[0][0];d.tabs=d.tabs.filter(t=>t[0]!=='lyplan');d.tabs.unshift(['lyplan','ĐIỀU TRỊ THEO BỆNH NHÂN','i-amb','dang',{widget:'ly_'+mod}]);d.planTab='lyplan';d.defView='t:lyplan';
 const extra={hypona:['ese14','verb13','adro_hypo','easl18'],hyperna:['adro_hyper','avp22'],hypok:['sps_k','wa_k'],hyperk:['ukka_k26','kdigo_ckd24c','nice203'],dm:['ada26','kdigo_dm22','ada_t1','ada_crisis24'],hypog:['ada26','jbds_hypo','es_hypo09','ukka_k26']}[mod];d.refs=[...new Set([...extra,...(d.refs||[])])];}
})();
