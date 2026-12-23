/* ===== BÀI GIẢNG: VIÊM TÚI MẬT CẤP (mã 'chole') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
const A=(k,ctx,ind,x)=>G(k,'viêm túi mật cấp – '+ctx,ind,Object.assign({wt:'Liều cố định; chỉnh theo CrCl',src:['tg18','tg18mx']},x||{}));
Object.assign(LECD,{
 ch_cefaz:A('cefaz','độ I cộng đồng','Độ I cộng đồng',{start:'2 g TM mỗi 8 giờ',dur:'Đến ≤ 24 giờ sau cắt túi mật'}),
 ch_ceftri:A('ceftri','độ I–II cộng đồng','Độ I–II (± metronidazol)',{start:'2 g TM 1 lần/ngày',dur:'Độ I: ≤ 24 giờ sau mổ; độ II: 4–7 ngày nếu chưa mổ'}),
 ch_ampsul:A('ampsul','độ I cộng đồng','Độ I (kiểm tra tỉ lệ kháng E. coli tại chỗ)',{start:'3 g TM mỗi 6 giờ'}),
 ch_piptazo:A('piptazo','độ II–III hoặc liên quan chăm sóc y tế','Độ II–III',{start:'4,5 g TM mỗi 6 giờ (có thể truyền kéo dài)',dur:'4–7 ngày sau kiểm soát nguồn'}),
 ch_ertap:A('ertap','nguy cơ ESBL độ I–II','Nguy cơ ESBL',{start:'1 g TM 1 lần/ngày'}),
 ch_mero:A('mero','độ III/sốc, nguy cơ ESBL','Độ III, sốc',{start:'1 g TM mỗi 8 giờ'}),
 ch_cefep:A('cefep','độ III/liên quan chăm sóc y tế – phối hợp metronidazol','Độ III',{start:'2 g TM mỗi 8–12 giờ'}),
 ch_met:A('met','phủ kỵ khí khi có nối mật – ruột/sinh hơi, phối hợp cephalosporin/quinolon','Phối hợp',{start:'500 mg TM mỗi 8 giờ'}),
 ch_cipro:A('cipro','dị ứng beta-lactam (chỉ khi kháng quinolon tại chỗ < 20%) + metronidazol','Dị ứng beta-lactam',{start:'400 mg TM mỗi 12 giờ'}),
 ch_para:G('para','giảm đau viêm túi mật','Giảm đau nền',{src:['tg18mx']})
});
LEC.chole={title:'Viêm túi mật cấp',upd:'23/12/2026',
quick:{
 alarm:['Sốc nhiễm khuẩn, rối loạn ý thức, suy cơ quan (độ III)','Viêm phúc mạc toàn thể (thủng túi mật)','Khí trong thành túi mật/hoại tử (sinh hơi)','Vàng da + sốt (viêm đường mật kèm)'],
 now:['Nhịn ăn, dịch truyền, giảm đau ('+d('ch_para','paracetamol')+', NSAID nếu không chống chỉ định, opioid)','Cấy máu (độ II–III); kháng sinh sớm (trong 1 giờ nếu sốc)','Siêu âm bụng; phân độ Tokyo 2018','Đánh giá nguy cơ phẫu thuật (CCI, ASA)'],
 labs:['Công thức máu, CRP','Bilirubin, men gan, ALP (loại trừ sỏi ống mật chủ/viêm đường mật)','Creatinin, INR, tiểu cầu, khí máu (tiêu chí độ III)','Lipase (viêm tụy kèm)'],
 tx:['Độ I: '+d('ch_cefaz','cefazolin')+'/'+d('ch_ceftri','ceftriaxone')+' + cắt túi mật nội soi sớm','Độ II: '+d('ch_piptazo','piperacillin-tazobactam')+' hoặc ceftriaxone ± '+d('ch_met','metronidazol')+'; mổ sớm tại trung tâm có kinh nghiệm','Độ III: hồi sức + kháng sinh phổ rộng + dẫn lưu túi mật/mổ theo đánh giá'],
 avoid:['Trì hoãn cắt túi mật khi đủ điều kiện mổ sớm','Kéo dài kháng sinh sau mổ khi đã kiểm soát nguồn (độ I–II: ≤ 24 giờ)','Quinolon theo kinh nghiệm khi kháng tại chỗ cao','Bỏ sót sỏi ống mật chủ'],
 call:['Ngoại khoa: mọi viêm túi mật cấp','Can thiệp: dẫn lưu túi mật qua da khi không mổ được','Tiêu hóa: ERCP khi sỏi ống mật chủ/viêm đường mật'],
 icu:['Độ III (suy tim mạch, thần kinh, hô hấp, thận, gan, huyết học)']},
s:{
1:H.h('Tiêu chuẩn Tokyo 2018')+s('tg18dx')+H.tb(['Nhóm','Tiêu chí'],[['A – Viêm tại chỗ','Murphy, khối/đau/phản ứng hạ sườn phải'],['B – Viêm toàn thân','Sốt, CRP tăng, bạch cầu tăng'],['C – Hình ảnh','Đặc trưng viêm túi mật cấp (siêu âm: thành dày, dịch quanh túi mật, Murphy trên siêu âm)']])+H.p('Nghi ngờ: 1 A + 1 B. Xác định: A + B + C.')+H.h('Yếu tố nguy cơ')+H.ul(['Sỏi túi mật (≥ 90%)','Không do sỏi: hồi sức, nuôi ăn TM, bỏng, ĐTĐ, cao tuổi']),
2:s('tg18mx')+H.ol(['Huyết động, suy cơ quan → phân độ','Kháng sinh sớm, cấy máu','Siêu âm; loại trừ sỏi ống mật chủ, viêm đường mật, viêm tụy','Đánh giá nguy cơ phẫu thuật → chọn mổ sớm/dẫn lưu'])+H.tb(['Tình trạng','Hướng'],[['Không ổn định (độ III)','Hồi sức, kháng sinh, dẫn lưu khẩn/mổ chọn lọc'],['Độ II','Kháng sinh, mổ sớm tại trung tâm có kinh nghiệm'],['Độ I','Mổ sớm']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị','Ý nghĩa','Hướng xử trí'],[
  ['Bạch cầu, CRP','Mọi bệnh nhân','Bạch cầu > 18 G/L: tiêu chí độ II','Phân độ','—'],
  ['Siêu âm bụng','Đầu tay','Thành > 4 mm, dịch quanh túi mật, Murphy siêu âm','Xác định','CT khi nghi biến chứng'],
  ['Bilirubin, ALP, GGT, men gan','Mọi bệnh nhân','Tăng gợi ý sỏi ống mật chủ','Viêm đường mật?','MRCP/EUS'],
  ['Creatinin, INR, tiểu cầu, PaO₂/FiO₂, HA, ý thức','Mọi bệnh nhân','Theo tiêu chí độ III','Suy cơ quan','Hồi sức'],
  ['Cấy máu','Độ II–III','—','Vi khuẩn','Xuống thang'],
  ['Cấy dịch mật','Khi dẫn lưu/mổ','—','Vi khuẩn','—'],
  ['CT bụng','Nghi hoại tử, sinh hơi, thủng, áp xe','—','Biến chứng','Mổ/dẫn lưu khẩn'],
  ['Lipase','Đau lan lưng','> 3 lần','Viêm tụy kèm','Bài Viêm tụy cấp']]),
4:H.h('Chẩn đoán phân biệt')+H.tb(['Bệnh','Phân biệt'],[['Cơn đau quặn mật','Không sốt, không viêm toàn thân, hết trong vài giờ'],['Viêm đường mật','Vàng da, sốt, giãn đường mật'],['Viêm tụy cấp','Lipase'],['Loét thủng','Hơi tự do'],['Áp xe gan, viêm phổi thùy dưới phải, viêm ruột thừa sau manh tràng','Hình ảnh'],['Hội chứng vành cấp thành dưới','Điện tim, troponin']]),
5:H.h('Phân độ Tokyo 2018')+s('tg18mx')+H.tb(['Độ','Tiêu chí'],[['III (nặng)','Suy ≥ 1 cơ quan: tim mạch (cần vận mạch), thần kinh, hô hấp (PaO₂/FiO₂ < 300), thận (thiểu niệu, creatinin > 2 mg/dL), gan (INR > 1,5), huyết học (tiểu cầu < 100 G/L)'],['II (vừa)','Bạch cầu > 18 G/L, khối hạ sườn phải sờ được, triệu chứng > 72 giờ, viêm tại chỗ nặng (hoại thư, áp xe, viêm phúc mạc mật, sinh hơi)'],['I (nhẹ)','Không đủ II/III']])+H.p('Nguy cơ phẫu thuật: chỉ số bệnh kèm Charlson (CCI) và ASA; độ III có yếu tố tiên lượng xấu (vàng da, rối loạn thần kinh, suy hô hấp) → dẫn lưu thay mổ sớm.'),
6:s('tg18mx')+H.h('0–6 giờ')+H.ul(['Dịch truyền, nhịn ăn, giảm đau','Cấy máu (độ II–III) → kháng sinh theo độ (mục 08)','Sốc: kháng sinh trong 1 giờ, hồi sức theo bài Nhiễm khuẩn huyết'])+H.h('6–72 giờ')+H.ul(['Độ I: cắt túi mật nội soi sớm (trong 72 giờ, có thể đến 7 ngày khởi phát)','Độ II: mổ sớm tại trung tâm có kinh nghiệm; không đủ điều kiện → điều trị nội/dẫn lưu rồi mổ trì hoãn','Độ III: hồi sức; mổ sớm chỉ khi suy tạng đáp ứng nhanh và không có yếu tố tiên lượng xấu; còn lại dẫn lưu túi mật','Không đáp ứng điều trị nội 24–48 giờ → dẫn lưu túi mật qua da (PTGBD)']),
7:s('tg18')+s('idsa_amr26')+H.tb(['Bối cảnh','Xử trí'],[
  ['Nguy cơ ESBL','Carbapenem: '+d('ch_ertap','ertapenem')+' (độ I–II), '+d('ch_mero','meropenem')+' (độ III/sốc)'],
  ['Liên quan chăm sóc y tế/độ III','Phổ chống Pseudomonas ('+d('ch_piptazo','piperacillin-tazobactam')+', '+d('ch_cefep','cefepim')+' + metronidazol, meropenem); thêm vancomycin (Enterococcus)'],
  ['Dị ứng beta-lactam',d('ch_cipro','Ciprofloxacin')+'/levofloxacin + metronidazol (chỉ khi kháng quinolon < 20%); aztreonam + metronidazol (độ III)'],
  ['Hoại tử/sinh hơi/thủng','Mổ cấp cứu hoặc dẫn lưu khẩn; phủ kỵ khí (Clostridium)'],
  ['Không do sỏi','Dẫn lưu sớm'],
  ['Sỏi ống mật chủ kèm','ERCP trước/trong/sau mổ']])+
 H.h('Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[['Người cao tuổi','Triệu chứng không điển hình; nguy cơ phẫu thuật cao → PTGBD'],['Suy tim','Nguy cơ phẫu thuật; dịch thận trọng'],['Bệnh thận mạn','Chỉnh piperacillin-tazobactam, cefepim, meropenem, cefazolin theo CrCl '+H.c('crcl','Tính CrCl')],['Xơ gan','Nguy cơ phẫu thuật cao (Child B/C)'],['ĐTĐ','Viêm túi mật sinh hơi, không do sỏi'],['Có thai','Mổ nội soi an toàn ở quý II; hội chẩn sản']]),
8:H.p('Chạm tên thuốc – liều theo bối cảnh viêm túi mật.')+H.tb(['Độ','Kháng sinh (chọn MỘT)'],[['I cộng đồng',d('ch_cefaz')+' · '+d('ch_ceftri')+' · '+d('ch_ampsul')+' · '+d('ch_ertap')],['II cộng đồng',d('ch_piptazo')+' · '+d('ch_ceftri')+' ± '+d('ch_met')+' · '+d('ch_ertap')],['III/liên quan chăm sóc y tế',d('ch_piptazo')+' · '+d('ch_cefep')+' + '+d('ch_met')+' · '+d('ch_mero')],['Dị ứng beta-lactam',d('ch_cipro')+' + '+d('ch_met')]])+H.box('caut','Thời gian kháng sinh: độ I–II đã cắt túi mật → ≤ 24 giờ sau mổ; độ II chưa mổ/độ III → 4–7 ngày sau kiểm soát nguồn.'),
9:H.tb(['Tình huống','Hướng'],[['Không đáp ứng điều trị nội 24–48 giờ','Dẫn lưu túi mật qua da/qua EUS; CT tìm biến chứng'],['Sốt kéo dài sau dẫn lưu','Kiểm tra ống dẫn lưu, áp xe, kháng thuốc'],['Tái phát sau điều trị nội','Cắt túi mật trì hoãn']]),
10:H.tb(['Nội dung','Khi nào'],[['Lâm sàng, bạch cầu, CRP','24–48 giờ'],['Sau PTGBD','Lên kế hoạch cắt túi mật trì hoãn khi đủ điều kiện'],['Tái khám','1–2 tuần sau mổ/ra viện']])+H.h('Quay lại ngay khi')+H.ul(['Sốt, đau tăng, vàng da']),
13:''},
treeIntro:H.p('Sơ đồ phân độ và chọn chiến lược Tokyo 2018.'),
tree:{start:'q1',n:{
 q1:{short:'Chẩn đoán',q:'Đủ tiêu chuẩn xác định (A + B + C)?',y:'q2',n:'e_dx',u:'e_dx'},
 q2:{short:'Độ III',q:'Có suy ≥ 1 cơ quan (độ III)?',y:'e_g3',n:'q3'},
 q3:{short:'Độ II',q:'Có tiêu chí độ II (bạch cầu > 18, khối sờ được, > 72 giờ, viêm tại chỗ nặng)?',y:'e_g2',n:'e_g1'},
 e_dx:{dx:'Chưa xác định',next:'Siêu âm, CRP, bạch cầu; CT/HIDA khi cần',tx:'—',re:'—',esc:'—',sec:3},
 e_g3:{dx:'Viêm túi mật độ III',next:'Hồi sức; đánh giá yếu tố tiên lượng xấu',tx:'Kháng sinh phổ rộng; dẫn lưu túi mật (hoặc mổ sớm ở trung tâm có kinh nghiệm nếu đáp ứng nhanh)',re:'Mỗi 4–6 giờ',esc:'Hồi sức',sec:6,drugs:['ch_piptazo','ch_mero']},
 e_g2:{dx:'Viêm túi mật độ II',next:'Nguy cơ phẫu thuật (CCI, ASA)',tx:'Kháng sinh độ II; mổ sớm nếu đủ điều kiện, ngược lại dẫn lưu/mổ trì hoãn',re:'24–48 giờ',esc:'Không đáp ứng → dẫn lưu',sec:6,drugs:['ch_piptazo','ch_ceftri','ch_met']},
 e_g1:{dx:'Viêm túi mật độ I',next:'Nguy cơ phẫu thuật',tx:'Kháng sinh độ I + cắt túi mật nội soi sớm',re:'24 giờ',esc:'—',sec:6,drugs:['ch_cefaz','ch_ceftri']}}},
cases:[
 {title:'Viêm túi mật ở người 84 tuổi nhiều bệnh',steps:[
  {h:'Bệnh cảnh',t:'Nữ 84 tuổi, suy tim EF 30%, CKD G4. Đau hạ sườn phải 4 ngày, sốt, bạch cầu 21 G/L, siêu âm viêm túi mật do sỏi. HA ổn, không suy cơ quan.',ask:{q:'Phân độ và chiến lược?',o:[
   ['Độ II (bạch cầu > 18, > 72 giờ); nguy cơ phẫu thuật cao → kháng sinh + dẫn lưu túi mật qua da nếu không đáp ứng/không mổ được',true,'Tokyo 2018: chọn theo độ + nguy cơ phẫu thuật.'],
   ['Độ I; mổ mở ngay',false,'Sai phân độ, không đánh giá nguy cơ.']]}},
  {h:'Kháng sinh',t:'CrCl 22 mL/phút.',ask:{q:'Lưu ý?',o:[
   ['Piperacillin-tazobactam chỉnh theo CrCl (liều theo bảng thuốc)',true,'Thải qua thận.'],
   ['Dùng liều đầy đủ 4,5 g mỗi 6 giờ không chỉnh',false,'Nguy cơ độc thần kinh.']]}}]},
 {title:'Viêm túi mật độ I – thời gian kháng sinh',steps:[
  {h:'Bệnh cảnh',t:'Nam 45 tuổi, độ I, cắt túi mật nội soi ngày 2, không biến chứng.',ask:{q:'Kháng sinh sau mổ?',o:[
   ['Ngừng trong ≤ 24 giờ sau mổ',true,'Đã kiểm soát nguồn.'],
   ['Tiếp tục 7 ngày',false,'Không cần.']]}}]}],
pearls:['Phân độ Tokyo + nguy cơ phẫu thuật quyết định mổ hay dẫn lưu.','Độ I–II đã cắt túi mật: kháng sinh ≤ 24 giờ sau mổ.','Luôn tìm sỏi ống mật chủ khi men gan/bilirubin tăng.','Người cao tuổi: sốt có thể không có, Murphy kém tin cậy.','Không đáp ứng 24–48 giờ → dẫn lưu.'],
refs:[['tg18dx','Tiêu chuẩn chẩn đoán, phân độ'],['tg18mx','Lưu đồ xử trí'],['tg18','Kháng sinh; vẫn là bản Tokyo hiện hành khi kiểm tra 23/12/2026'],['idsa_amr26','Vi khuẩn đa kháng']],
pending:['Tỉ lệ kháng E. coli với ampicillin-sulbactam, quinolon tại Bệnh viện']
};
LEC.register('chole');
})();
