/* ===== Điều hướng: chuyên khoa → nhóm bệnh → bài; từ đồng nghĩa tìm kiếm (v2.5.0) ===== */
const SUB={
 gi:[['Thực quản – dạ dày – tá tràng',['gastritis','pud','hp','gerd']],['Xuất huyết tiêu hóa',['gib']],['Bệnh gan',['cirr','he','asc','hbvhcv']],['Tụy – đường mật',['ap','chole','cholang']],['Ruột',['diar']]],
 resp:[['Nhiễm trùng hô hấp',['cap','hap','mdrp','labs']],['Bệnh đường thở',['copd','asthma']],['Màng phổi',['pleff']]],
 renal:[['Bệnh lý cầu thận',['nephrotic']],['Rối loạn chức năng thận',['aki','ckd']],['Nhiễm khuẩn tiết niệu',['cys','pyelo','cuti']],['Rối loạn điện giải',['hyperk','hypok','hypona','hypernat']],['Rối loạn toan – kiềm',['acidbase']]],
 endo:[['Đái tháo đường',['t2d']],['Cấp cứu chuyển hóa',['hypog','dka','hhs']],['Tuyến giáp',['storm']]],
 id:[['Nhiễm khuẩn toàn thân',['sepsis','mdrbsi','fuo']],['Nhiễm trùng khu trú',['ssti']],['Bệnh nhiệt đới',['dengue']]],
 other:[['Huyết học',['anemia','coag']],['Cấp cứu – độc chất',['tox','anaph']],['Thần kinh',['headache','stroke']]]
};
const subOf=id=>{for(const g in SUB)for(const [l,ids] of SUB[g])if(ids.includes(id))return l;return'';};
const SYN={
 gastritis:'gastritis atrophic olga olgim',pud:'peptic ulcer forrest bleeding ulcer pub',hp:'helicobacter h pylori hp bismuth vonoprazan',gerd:'gerd reflux trào ngược ợ nóng barrett',gib:'gi bleeding ugib lgib hematemesis melena nôn máu đi ngoài phân đen',
 cirr:'cirrhosis xơ gan meld child aclf varices',he:'hepatic encephalopathy he west haven lú lẫn',asc:'ascites saag sbp báng bụng',hbvhcv:'hepatitis b c hbv hcv tenofovir entecavir sofosbuvir',ap:'acute pancreatitis bisap atlanta đau thượng vị lipase',
 chole:'acute cholecystitis murphy đau hạ sườn phải',cholang:'cholangitis charcot reynolds vàng da sốt',diar:'diarrhea c difficile cdi oresol dehydration',
 cap:'community acquired pneumonia cap curb-65',hap:'hospital acquired ventilator associated pneumonia hap vap',mdrp:'mdr esbl cre kpc ndm crab carbapenem',copd:'copd aecopd khó thở',asthma:'asthma khò khè',pleff:'pleural effusion light empyema',labs:'lung abscess',
 nephrotic:'nephrotic syndrome ns phù protein niệu mcd fsgs membranous pla2r',aki:'acute kidney injury aki suy thận cấp creatinin tăng thiểu niệu',ckd:'chronic kidney disease ckd suy thận mạn egfr uacr kfre',
 cys:'cystitis uti tiểu buốt tiểu rắt',pyelo:'pyelonephritis uti sốt đau hông lưng',cuti:'complicated uti urosepsis cauti sonde',
 hyperk:'hyperkalemia tăng k kali cao',hypok:'hypokalemia hạ k kali thấp',hypona:'hyponatremia hạ na siadh',hypernat:'hypernatremia tăng na',
 acidbase:'acid base metabolic acidosis alkalosis respiratory anion gap toan kiềm khí máu co2 winter delta gap toan chuyển hóa kiềm chuyển hóa toan hô hấp kiềm hô hấp',
 t2d:'type 2 diabetes t2dm đtđ tiểu đường',hypog:'hypoglycemia hạ đường huyết',dka:'dka diabetic ketoacidosis toan ceton',hhs:'hhs hyperosmolar',storm:'thyroid storm cường giáp nặng',anaph:'anaphylaxis sốc phản vệ dị ứng'
};
for(const k in SYN)if(D[k])D[k].keys=(D[k].keys||'')+' '+SYN[k];
/* bài liên quan mặc định cho các bài chưa khai báo */
const REL0={cirr:[['aki','grade','Tổn thương thận cấp (HRS-AKI liên kết)'],['he','now','Bệnh não gan'],['asc','now','Cổ trướng'],['gib','now','XHTH do giãn tĩnh mạch']],he:[['cirr','now','Xơ gan'],['hypona','now','Hạ natri máu'],['hypok','now','Hạ kali máu']],asc:[['cirr','now','Xơ gan'],['aki','now','Tổn thương thận cấp'],['hypona','now','Hạ natri máu']],
 dka:[['acidbase','now','Rối loạn thăng bằng kiềm toan'],['hypok','now','Hạ kali máu'],['hyperk','now','Tăng kali máu']],hhs:[['hypernat','now','Tăng natri máu'],['dka','now','DKA']],copd:[['acidbase','now','Toan hô hấp']],gib:[['pud','now','Loét – Forrest'],['cirr','now','Xơ gan']],pud:[['gib','now','XHTH'],['hp','now','H. pylori']]};
for(const k in REL0)if(D[k]&&!D[k].rel)D[k].rel=REL0[k];
/* v2.12.0: liên kết tới bài đã bỏ/gộp */
for(const k in D){const d=D[k];if(!d.rel)continue;const seen=new Set();d.rel=d.rel.filter(r=>!['ca','mg','phos','gn'].includes(r[0])).map(r=>['metacid','metalk','respab'].includes(r[0])?['acidbase',r[1],r[2]]:r).filter(r=>r[0]!==k&&!seen.has(r[0])&&seen.add(r[0]));}
