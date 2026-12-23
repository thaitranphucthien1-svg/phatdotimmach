/* ===================== LÕI DỮ LIỆU ===================== */
const CHECKED='27/11/2026';
const H=(S,...a)=>a.some(x=>S.has(x));
const A=(S,...a)=>a.every(x=>S.has(x));
const N=(S,...a)=>!a.some(x=>S.has(x));
/* dòng thuốc: d = khóa thuốc; dose = liều mỗi lần (kèm tổng/ngày nếu cần); route; freq = số lần + thời điểm; dur = thời gian */
const L=(d,dose,route,freq,dur,x)=>Object.assign({d,dose,route,freq,dur},x||{});
/* nhóm lựa chọn thay thế: chỉ dùng MỘT */
const OR=(...ls)=>({or:ls});
/* Kho thuốc bệnh viện – bác sĩ khai báo 23/12/2026: có Kayexalate/Kalimate; không có SZC, patiromer, tolvaptan */
const BV_KHONG='Bệnh viện hiện không có thuốc này (khai báo 23/12/2026).';
const RESIN_TXT='Có sẵn tại bệnh viện. Khởi phát chậm: KHÔNG thay calci, insulin–glucose hay lọc máu. UKKA 2026 không còn dùng nhựa gắn kali thường quy ở tăng K cấp và mạn; chỉ dùng khi không có SZC/patiromer, ngắn ngày. Không dùng khi tắc ruột, giảm nhu động ruột, táo bón nặng; không kèm sorbitol (hoại tử ruột).';

const GROUPS=[
 {id:'gi',name:'Tiêu hóa – Gan mật',ic:'g-gi',c:'#0D9488',c2:'#5BB98C'},
 {id:'resp',name:'Hô hấp',ic:'g-resp',c:'#2563EB',c2:'#38BDF8'},
 {id:'renal',name:'Thận – Tiết niệu – Điện giải',ic:'g-renal',c:'#6D5FD3',c2:'#A78BFA'},
 {id:'endo',name:'Nội tiết – Chuyển hóa',ic:'g-endo',c:'#D9801F',c2:'#F2B84B'},
 {id:'id',name:'Nhiễm trùng',ic:'g-id',c:'#D9534F',c2:'#9F2B2B'},
 {id:'other',name:'Bệnh lý nội khoa khác',ic:'g-other',c:'#173B57',c2:'#4B6B88'}
];
const CATALOG={
 gi:[['gastritis','Viêm dạ dày cấp và mạn'],['pud','Loét dạ dày – tá tràng'],['hp','Nhiễm Helicobacter pylori'],['gerd','Trào ngược dạ dày thực quản'],['gib','Xuất huyết tiêu hóa trên và dưới'],['cirr','Xơ gan còn bù và mất bù'],['he','Bệnh não gan'],['asc','Cổ trướng do xơ gan'],['hbvhcv','Viêm gan virus B, C'],['ap','Viêm tụy cấp'],['chole','Viêm túi mật cấp','Tokyo Guidelines 2018'],['cholang','Viêm đường mật cấp','Tokyo Guidelines 2018'],['diar','Tiêu chảy cấp và mạn','ACG; IDSA; WHO']],
 resp:[['cap','Viêm phổi cộng đồng'],['hap','Viêm phổi bệnh viện','IDSA/ATS; ERS/ESICM'],['mdrp','Viêm phổi do vi khuẩn đa kháng','IDSA (kháng thuốc)'],['copd','Đợt cấp COPD'],['asthma','Hen phế quản cấp'],['pleff','Tràn dịch màng phổi','BTS'],['labs','Áp xe phổi','Tài liệu chuyên khoa']],
 renal:[['nephrotic','Hội chứng thận hư'],['aki','Tổn thương thận cấp (AKI)'],['ckd','Bệnh thận mạn (CKD)'],['cys','Viêm bàng quang'],['pyelo','Viêm thận – bể thận'],['cuti','Nhiễm khuẩn tiết niệu hệ thống và biến chứng'],['hyperk','Tăng kali máu'],['hypok','Hạ kali máu'],['hypona','Hạ natri máu'],['hypernat','Tăng natri máu'],['acidbase','Rối loạn thăng bằng kiềm toan']],
 endo:[['t2d','Đái tháo đường type 2'],['hypog','Hạ đường huyết'],['dka','Nhiễm toan ceton do đái tháo đường (DKA)'],['hhs','Hội chứng tăng áp lực thẩm thấu (HHS)'],['storm','Cơn bão giáp']],
 id:[['sepsis','Nhiễm khuẩn huyết và sốc nhiễm khuẩn','Surviving Sepsis Campaign'],['fuo','Sốt chưa rõ nguyên nhân','Tài liệu chuyên khoa'],['ssti','Nhiễm trùng da và mô mềm (gồm viêm mô tế bào)','IDSA'],['mdrbsi','Nhiễm khuẩn huyết do vi khuẩn đa kháng','IDSA (kháng thuốc); ESCMID'],['dengue','Sốt xuất huyết Dengue ở người lớn','Bộ Y tế; WHO']],
 other:[['anemia','Thiếu máu','BSH; tài liệu chuyên khoa'],['coag','Rối loạn đông máu','ISTH'],['tox','Ngộ độc thuốc thường gặp','Trung tâm chống độc'],['anaph','Phản vệ','Bộ Y tế; WAO'],['headache','Đau đầu cấp','Tài liệu chuyên khoa'],['stroke','Đột quỵ não (xử trí ban đầu)','AHA/ASA; ESO']]
};
/* mở bài khác kèm lựa chọn tình trạng */
const ALIAS={uti:{to:'pyelo',set:[]},na:{to:'hypona',set:[]},metacid:{to:'acidbase',set:['k_mac']},metalk:{to:'acidbase',set:['k_mal']},respab:{to:'acidbase',set:['k_resp']}};/* v2.12.0: bỏ bài calci, magnesi, phosphat; gộp 3 bài toan – kiềm *//* chỉ chuyển hướng đường dẫn cũ – không hiển thị trong danh mục */

/* ===================== TÀI LIỆU THAM KHẢO =====================
 v: ok = đã kiểm tra tên, năm, DOI/đường dẫn qua tra cứu ngày CHECKED
    exist = đã xác nhận văn bản tồn tại, CHƯA đối chiếu nội dung chi tiết
    chk = trích dẫn theo tài liệu gốc, cần đối chiếu toàn văn
    no = chưa xác minh được                                              */
const REFS={
 acg_hp24:{t:'ACG Clinical Guideline: Treatment of Helicobacter pylori Infection (Chey WD et al.). Am J Gastroenterol 2024;119:1730–1753',org:'ACG',y:2024,url:'https://doi.org/10.14309/ajg.0000000000002968',v:'ok'},
 maas6:{t:'Management of Helicobacter pylori infection: the Maastricht VI/Florence consensus report. Gut 2022;71:1724–1762',org:'EHMSG',y:2022,url:'https://doi.org/10.1136/gutjnl-2022-327745',v:'ok'},
 acg_ugib21:{t:'ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding (Laine L et al.). Am J Gastroenterol 2021;116:899–917',org:'ACG',y:2021,url:'https://doi.org/10.14309/ajg.0000000000001245',v:'ok'},
 esge21:{t:'Endoscopic diagnosis and management of nonvariceal upper GI hemorrhage: ESGE Guideline – Update 2021. Endoscopy 2021;53:300–332',org:'ESGE',y:2021,url:'https://doi.org/10.1055/a-1369-5274',v:'chk'},
 lanza09:{t:'Guidelines for prevention of NSAID-related ulcer complications (Lanza FL et al.). Am J Gastroenterol 2009;104:728–738',org:'ACG',y:2009,url:'https://doi.org/10.1038/ajg.2009.115',v:'chk'},
 haltit:{t:'HALT-IT: tranexamic acid in gastrointestinal bleeding. Lancet 2020;395:1927–1936',org:'RCT',y:2020,url:'https://doi.org/10.1016/S0140-6736(20)30848-5',v:'chk'},
 acg_dys17:{t:'ACG and CAG Clinical Guideline: Management of Dyspepsia (Moayyedi PM et al.). Am J Gastroenterol 2017;112:988–1013',org:'ACG/CAG',y:2017,url:'https://doi.org/10.1038/ajg.2017.154',v:'chk'},
 aga_gim20:{t:'AGA Clinical Practice Guidelines on Management of Gastric Intestinal Metaplasia. Gastroenterology 2020;158:693–702',org:'AGA',y:2020,url:'https://doi.org/10.1053/j.gastro.2019.12.003',v:'chk'},
 maps2:{t:'Management of epithelial precancerous conditions and lesions in the stomach (MAPS II). Endoscopy 2019;51:365–388',org:'ESGE',y:2019,url:'https://doi.org/10.1055/a-0859-1883',v:'chk'},
 revise24:{t:'REVISE: Stress ulcer prophylaxis during invasive mechanical ventilation (Cook D et al.). N Engl J Med 2024;391:9–20',org:'RCT',y:2024,url:'https://doi.org/10.1056/NEJMoa2404245',v:'chk'},
 acg_gerd22:{t:'ACG Clinical Guideline for the Diagnosis and Management of Gastroesophageal Reflux Disease (Katz PO et al.). Am J Gastroenterol 2022;117:27–56',org:'ACG',y:2022,url:'https://doi.org/10.14309/ajg.0000000000001538',v:'ok'},
 acg_lgib23:{t:'ACG Clinical Guideline: Management of Acute Lower Gastrointestinal Bleeding (Sengupta N et al.). Am J Gastroenterol 2023;118:208–231',org:'ACG',y:2023,url:'https://doi.org/10.14309/ajg.0000000000002130',v:'chk'},
 aasld_asc21:{t:'Diagnosis, Evaluation, and Management of Ascites, SBP and Hepatorenal Syndrome: 2021 Practice Guidance by AASLD. Hepatology 2021;74:1014–1048',org:'AASLD',y:2021,url:'https://doi.org/10.1002/hep.31884',v:'ok'},
 baveno7:{t:'Baveno VII – Renewing consensus in portal hypertension. J Hepatol 2022;76:959–974',org:'Baveno',y:2022,url:'https://doi.org/10.1016/j.jhep.2021.12.022',v:'ok'},
 easl_dc18:{t:'EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis. J Hepatol 2018;69:406–460',org:'EASL',y:2018,url:'https://doi.org/10.1016/j.jhep.2018.03.024',v:'chk'},
 he14:{t:'Hepatic encephalopathy in chronic liver disease: 2014 Practice Guideline by AASLD and EASL. Hepatology 2014;60:715–735',org:'AASLD/EASL',y:2014,url:'https://doi.org/10.1002/hep.27210',v:'chk'},
 aasld_ph17:{t:'Portal hypertensive bleeding in cirrhosis – 2016 AASLD Practice Guidance (Garcia-Tsao G et al.). Hepatology 2017;65:310–335',org:'AASLD',y:2017,url:'https://doi.org/10.1002/hep.28906',v:'chk'},
 aasld_ph24:{t:'AASLD Practice Guidance 2024 về tăng áp lực tĩnh mạch cửa và giãn tĩnh mạch – chưa đối chiếu toàn văn',org:'AASLD',y:2024,url:'',v:'no'},
 confirm21:{t:'CONFIRM: Terlipressin plus albumin for hepatorenal syndrome type 1. N Engl J Med 2021;384:818–828',org:'RCT',y:2021,url:'https://doi.org/10.1056/NEJMoa2008290',v:'chk'},
 sort99:{t:'Intravenous albumin in cirrhosis and spontaneous bacterial peritonitis (Sort P et al.). N Engl J Med 1999;341:403–409',org:'RCT',y:1999,url:'https://doi.org/10.1056/NEJM199908053410603',v:'chk'},
 easl_hbv25:{t:'EASL Clinical Practice Guidelines on the management of hepatitis B virus infection. J Hepatol 2025',org:'EASL',y:2025,url:'https://doi.org/10.1016/j.jhep.2025.03.018',v:'ok'},
 aasld_hbv18:{t:'Update on prevention, diagnosis, and treatment of chronic hepatitis B: AASLD 2018 hepatitis B guidance (Terrault NA et al.). Hepatology 2018;67:1560–1599',org:'AASLD',y:2018,url:'https://doi.org/10.1002/hep.29800',v:'chk'},
 who_hbv24:{t:'WHO Guidelines for the prevention, diagnosis, care and treatment for people with chronic hepatitis B infection (03/2024)',org:'WHO',y:2024,url:'https://www.who.int/publications/i/item/9789240090903',v:'chk'},
 moh_hbv26:{t:'Bộ Y tế – Hướng dẫn chẩn đoán, điều trị viêm gan vi rút B (QĐ 1740/QĐ-BYT, 16/6/2026; thay thế QĐ 3310/QĐ-BYT 2019) – đã đọc phần chữ và Phụ lục 4; Phụ lục 3 (tái hoạt HBV) và Phụ lục 6 (mẹ – con) là hình ảnh, chưa đọc được',org:'Bộ Y tế',y:2026,url:'https://luatvietnam.vn/y-te/quyet-dinh-1740-qd-byt-2026-huong-dan-chan-doan-va-dieu-tri-viem-gan-vi-rut-b-437918-d1.html',v:'part'},
 moh_hcv24:{t:'Bộ Y tế – Hướng dẫn chẩn đoán và điều trị bệnh viêm gan vi rút C (QĐ 2855/QĐ-BYT, 25/9/2024)',org:'Bộ Y tế',y:2024,url:'https://vnras.com/quyet-dinh-so-2855-qd-byt-ngay-25-thang-9-nam-2024-ve-viec-ban-hanh-huong-dan-chan-doan-va-dieu-tri-benh-viem-gan-vi-rut-c/',v:'part'},
 kasl_asc26:{t:'KASL clinical practice guidelines for liver cirrhosis: Ascites and related complications 2026. Clin Mol Hepatol 2026',org:'KASL (Hàn Quốc)',y:2026,url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13430399/',v:'part'},
 ueg_chol26:{t:'Grimaldi J et al. Acute Cholangitis: Optimal Antibiotic and Non-Antibiotic Management in 2026. United European Gastroenterol J 2026 – mới đọc tóm tắt',org:'UEG J',y:2026,url:'https://pubmed.ncbi.nlm.nih.gov/43224847',v:'abs'},
 htgp_ins:{t:'Truyền insulin trong viêm tụy cấp do tăng triglycerid: tổng hợp của UIC Drug Information (01/2026) và nghiên cứu so sánh với điều trị bảo tồn (PMC6977947) – đọc phần trích',org:'UIC',y:2026,url:'https://dig.pharmacy.uic.edu/faqs/2026-2/january-2026-faqs/what-is-the-role-of-insulin-infusion-in-hypertriglyceridemia-induced-acute-pancreatitis/',v:'part'},
 moh_hbv19:{t:'Bộ Y tế – Hướng dẫn chẩn đoán và điều trị bệnh viêm gan vi rút B (QĐ 3310/QĐ-BYT, 29/7/2019) – ĐÃ BỊ THAY THẾ bởi QĐ 1740/2026',org:'Bộ Y tế',y:2019,url:'',v:'chk'},
 easl_hcv20:{t:'EASL recommendations on treatment of hepatitis C: Final update of the series. J Hepatol 2020;73:1170–1218',org:'EASL',y:2020,url:'https://doi.org/10.1016/j.jhep.2020.08.018',v:'chk'},
 aasld_hcv:{t:'AASLD–IDSA HCV Guidance: Recommendations for Testing, Managing, and Treating Hepatitis C (cập nhật liên tục)',org:'AASLD/IDSA',y:'—',url:'https://www.hcvguidelines.org',v:'chk'},
 acg_ap24:{t:'American College of Gastroenterology Guidelines: Management of Acute Pancreatitis (Tenner S et al.). Am J Gastroenterol 2024;119:419–437',org:'ACG',y:2024,url:'https://doi.org/10.14309/ajg.0000000000002645',v:'ok'},
 atlanta12:{t:'Classification of acute pancreatitis – 2012: revision of the Atlanta classification. Gut 2013;62:102–111',org:'Atlanta',y:2012,url:'https://doi.org/10.1136/gutjnl-2012-302779',v:'chk'},
 waterfall:{t:'WATERFALL: Aggressive or moderate fluid resuscitation in acute pancreatitis. N Engl J Med 2022;387:989–1000',org:'RCT',y:2022,url:'https://doi.org/10.1056/NEJMoa2202884',v:'chk'},
 pointer21:{t:'POINTER: Immediate versus postponed intervention for infected necrotizing pancreatitis. N Engl J Med 2021;385:1372–1381',org:'RCT',y:2021,url:'https://doi.org/10.1056/NEJMoa2100826',v:'chk'},
 tg18:{t:'Tokyo Guidelines 2018: antimicrobial therapy for acute cholangitis and cholecystitis. J Hepatobiliary Pancreat Sci 2018;25:3–16',org:'TG18',y:2018,url:'https://doi.org/10.1002/jhbp.518',v:'chk'},
 ats_cap19:{t:'Diagnosis and Treatment of Adults with Community-acquired Pneumonia – Official ATS/IDSA Clinical Practice Guideline (Metlay JP et al.). Am J Respir Crit Care Med 2019;200:e45–e67',org:'ATS/IDSA',y:2019,url:'https://doi.org/10.1164/rccm.201908-1581ST',v:'chk'},
 moh_cap26:{t:'Bộ Y tế – Hướng dẫn chẩn đoán và điều trị viêm phổi mắc phải cộng đồng ở người lớn (QĐ 2147/QĐ-BYT, 15/7/2026; thay thế QĐ 4815/QĐ-BYT 2020)',org:'Bộ Y tế',y:2026,url:'https://luatvietnam.vn/y-te/quyet-dinh-2147-qd-byt-2026-huong-dan-chan-doan-va-dieu-tri-viem-phoi-mac-phai-cong-dong-440770-d1.html',v:'part'},
 capecod23:{t:'CAPE COD: Hydrocortisone in severe community-acquired pneumonia (Dequin PF et al.). N Engl J Med 2023;388:1931–1941',org:'RCT',y:2023,url:'https://doi.org/10.1056/NEJMoa2215145',v:'chk'},
 gold26:{t:'Global Strategy for Prevention, Diagnosis and Management of COPD: 2026 Report (công bố 10/11/2025)',org:'GOLD',y:2026,url:'https://goldcopd.org',v:'ok'},
 moh_copd23:{t:'Bộ Y tế – Hướng dẫn chẩn đoán và điều trị bệnh phổi tắc nghẽn mạn tính (QĐ 2767/QĐ-BYT, 04/7/2023) – ĐÃ BỊ THAY THẾ bởi QĐ 2131/2026',org:'Bộ Y tế',y:2023,url:'',v:'ok'},
 moh_copd26:{t:'Bộ Y tế – Hướng dẫn chẩn đoán và điều trị bệnh phổi tắc nghẽn mạn tính (QĐ 2131/QĐ-BYT, 14/7/2026; thay thế QĐ 2767/QĐ-BYT 2023)',org:'Bộ Y tế',y:2026,url:'https://luatvietnam.vn/y-te/quyet-dinh-2131-qd-byt-2026-huong-dan-chan-doan-va-dieu-tri-benh-phoi-tac-nghen-man-tinh-441140-d1.html',v:'part'},
 gina25:{t:'Global Strategy for Asthma Management and Prevention 2025 (cập nhật nhỏ 15/11/2025)',org:'GINA',y:2025,url:'https://ginasthma.org/2025-gina-strategy-report/',v:'ok'},
 idsa_cuti25:{t:'Complicated Urinary Tract Infections (cUTI): Clinical Guidelines for Treatment and Management (17/7/2025)',org:'IDSA',y:2025,url:'https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/',v:'ok'},
 idsa_cys10:{t:'International clinical practice guidelines for acute uncomplicated cystitis and pyelonephritis in women: 2010 update by IDSA and ESCMID (Gupta K et al.). Clin Infect Dis 2011;52:e103–e120',org:'IDSA/ESCMID',y:2010,url:'https://doi.org/10.1093/cid/ciq257',v:'chk'},
 kdigo_aki12:{t:'KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl 2012;2:1–138',org:'KDIGO',y:2012,url:'https://kdigo.org/guidelines/acute-kidney-injury/',v:'chk'},
 kdigo_ckd24:{t:'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int 2024;105(4S):S117–S314',org:'KDIGO',y:2024,url:'https://doi.org/10.1016/j.kint.2023.10.018',v:'ok'},
 kdigo_bp21:{t:'KDIGO 2021 Clinical Practice Guideline for the Management of Blood Pressure in CKD. Kidney Int 2021;99(3S):S1–S87',org:'KDIGO',y:2021,url:'https://doi.org/10.1016/j.kint.2020.11.003',v:'chk'},
 fda_kayex:{t:'KAYEXALATE (natri polystyren sulfonat) – FDA Prescribing Information 07/2017',org:'FDA',y:2017,url:'https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/011287s026lbl.pdf',v:'part'},
 kalimate_pi:{t:'Kalimate (calci polystyren sulfonat) 5 g – nội dung tờ hướng dẫn sử dụng đăng tại Việt Nam và Nhật Bản; cần đối chiếu tờ hướng dẫn của lô thuốc tại khoa dược',org:'Nhà sản xuất',y:2017,url:'https://vnras.com/drug/kalimate/',v:'part'},
 ukka_k26:{t:'UKKA Clinical Practice Guideline – Management of Hyperkalaemia in Adults (10/2023, cập nhật 07/2026)',org:'UKKA',y:2026,url:'https://www.ukkidney.org/sites/default/files/documents/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20UPDATED%20JULY%202026_0.pdf',v:'ok'},
 eu_na14:{t:'Clinical practice guideline on diagnosis and treatment of hyponatraemia (Spasovski G et al.). Eur J Endocrinol 2014;170:G1–G47',org:'ESE/ESICM/ERA',y:2014,url:'https://doi.org/10.1530/EJE-13-1020',v:'chk'},
 us_na13:{t:'Diagnosis, evaluation, and treatment of hyponatremia: expert panel recommendations (Verbalis JG et al.). Am J Med 2013;126(10 Suppl 1):S1–S42',org:'US expert panel',y:2013,url:'https://doi.org/10.1016/j.amjmed.2013.07.006',v:'chk'},
 hypok18:{t:'Hypokalemia: a clinical update (Kardalas E et al.). Endocr Connect 2018;7:R135–R146 – tổng quan, không phải hướng dẫn chính thức',org:'Tổng quan',y:2018,url:'https://doi.org/10.1530/EC-18-0109',v:'chk'},
 ada26:{t:'9. Pharmacologic Approaches to Glycemic Treatment: Standards of Care in Diabetes—2026. Diabetes Care 2026;49(Suppl 1):S183–S215',org:'ADA',y:2026,url:'https://doi.org/10.2337/dc26-S009',v:'ok'},
 moh_t2d20:{t:'Bộ Y tế – Hướng dẫn chẩn đoán và điều trị đái tháo đường típ 2 (QĐ 5481/QĐ-BYT, 30/12/2020) – cần kiểm tra văn bản thay thế mới hơn',org:'Bộ Y tế',y:2020,url:'',v:'chk'},
 acr_gout20:{t:'2020 American College of Rheumatology Guideline for the Management of Gout (FitzGerald JD et al.). Arthritis Care Res 2020;72:744–760',org:'ACR',y:2020,url:'https://doi.org/10.1002/acr.24180',v:'chk'},
 eular_gout16:{t:'2016 updated EULAR evidence-based recommendations for the management of gout (Richette P et al.). Ann Rheum Dis 2017;76:29–42',org:'EULAR',y:2016,url:'https://doi.org/10.1136/annrheumdis-2016-209707',v:'chk'}
};

const PPI1=(dur,eso)=>OR(L('panto','40 mg','Uống','1 lần/ngày, trước ăn sáng 30–60 phút',dur),L('eso',eso||'40 mg','Uống','1 lần/ngày, trước ăn sáng 30–60 phút',dur),L('ome','20 mg','Uống','1 lần/ngày, trước ăn sáng 30–60 phút',dur),L('rabe','20 mg','Uống','1 lần/ngày, trước ăn sáng 30–60 phút',dur),L('lanso','30 mg','Uống','1 lần/ngày, trước ăn sáng 30–60 phút',dur));
const PPI2=(dur)=>OR(L('panto','40 mg (80 mg/ngày)','Uống','2 lần/ngày, trước ăn sáng và tối 30–60 phút',dur),L('eso','40 mg (80 mg/ngày)','Uống','2 lần/ngày, trước ăn sáng và tối 30–60 phút',dur),L('ome','20–40 mg','Uống','2 lần/ngày, trước ăn sáng và tối 30–60 phút',dur),L('rabe','20 mg','Uống','2 lần/ngày, trước ăn sáng và tối 30–60 phút',dur),L('lanso','30 mg','Uống','2 lần/ngày, trước ăn sáng và tối 30–60 phút',dur));
const PPIIV=()=>OR(L('eso','Bolus 80 mg, sau đó truyền 8 mg/giờ','Tiêm TM + truyền TM liên tục','Liên tục (hoặc 40 mg TM × 2 lần/ngày liều cao ngắt quãng)','72 giờ sau cầm máu nội soi',{note:'Pha 80 mg/50 mL (1,6 mg/mL) → 8 mg/giờ = 5 mL/giờ'}),L('panto','Bolus 80 mg, sau đó truyền 8 mg/giờ','Tiêm TM + truyền TM liên tục','Liên tục (hoặc 40 mg TM × 2 lần/ngày)','72 giờ sau cầm máu nội soi',{note:'Pha 80 mg/50 mL (1,6 mg/mL) → 8 mg/giờ = 5 mL/giờ'}));
const BQT=(dur)=>[PPI2(dur||'14 ngày'),L('bis','120 mg × 4 lần (hoặc 240 mg × 2 lần) = 480 mg/ngày','Uống','Trước 3 bữa ăn và trước ngủ (hoặc trước ăn sáng, tối)',dur||'14 ngày'),L('tet','500 mg × 4 lần = 2 g/ngày','Uống','Sau 3 bữa ăn và trước ngủ, uống nhiều nước',dur||'14 ngày'),L('met','500 mg × 3–4 lần = 1,5–2 g/ngày','Uống','Sau ăn',dur||'14 ngày')];
