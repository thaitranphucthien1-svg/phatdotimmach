/* ===== BÀI GIẢNG: VIÊM DẠ DÀY CẤP VÀ MẠN (mã 'gastritis') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
Object.assign(LECD,{
 ga_panto:G('panto','viêm dạ dày cấp/khó tiêu – PPI liều chuẩn','Triệu chứng và tổn thương niêm mạc',{start:'40 mg uống 1 lần/ngày trước ăn sáng',dur:'Cấp 2–4 tuần; khó tiêu 4–8 tuần, sau đó ngừng/giảm về liều thấp nhất',src:['acg_dys17']}),
 ga_ome:G('ome','viêm dạ dày cấp/khó tiêu','Như pantoprazol',{start:'20 mg uống 1 lần/ngày trước ăn sáng',dur:'2–8 tuần',src:['acg_dys17']}),
 ga_antac:G('antac','giảm triệu chứng ngắn ngày','Đau thượng vị cấp',{ci:'Bệnh thận mạn nặng (tích lũy Al/Mg) – tránh dùng kéo dài',src:['acg_dys17']}),
 ga_amitri:G('amitri','khó tiêu chức năng không đáp ứng PPI (H. pylori âm tính)','Thuốc điều biến thần kinh liều thấp',{start:'10 mg buổi tối',maint:'Tăng dần đến 25–50 mg',dur:'Đánh giá sau 8–12 tuần',ci:'Rối loạn nhịp, glôcôm góc đóng, bí tiểu, người cao tuổi (kháng cholinergic)',src:['acg_dys17']}),
 ga_panto_sup:G('panto','dự phòng loét do stress ở hồi sức','Thở máy, rối loạn đông máu, sốc – ngừng khi hết nguy cơ',{start:'40 mg TM/uống 1 lần/ngày',dur:'Đến khi hết yếu tố nguy cơ; không kê tiếp khi chuyển khoa',src:['revise24']}),
 ga_b12:G('b12','viêm dạ dày tự miễn – thiếu vitamin B12','Thiếu B12 do viêm teo thân vị tự miễn',{start:'1 mg tiêm bắp × 3 lần/tuần × 2 tuần',maint:'1 mg mỗi 2–3 tháng',dur:'Suốt đời',src:['aga_gim20']}),
 ga_fes:G('fes','thiếu máu thiếu sắt do viêm teo/H. pylori','Thiếu sắt',{src:['aga_gim20']}),
 ga_thiamine:G('thiamine','viêm dạ dày do rượu – dự phòng thiếu B1','Người uống rượu nhiều',{start:'100 mg/ngày',src:['acg_dys17']})
});
LEC.gastritis={title:'Viêm dạ dày cấp và mạn',upd:'22/12/2026',
quick:{order:[['alarm','Dấu hiệu báo động','dang'],['now','Việc cần làm','caut'],['tx','Điều trị ban đầu','prio'],['target','Mục tiêu dài hạn','prio'],['mon','Theo dõi','mon'],['avoid','Sai lầm cần tránh','caut'],['call','Nội soi/chuyên khoa khi','mon']],
 alarm:['Nôn máu, phân đen','Sụt cân, thiếu máu, nuốt khó, nôn kéo dài','Khởi phát ở tuổi cao (ACG/CAG ≥ 60; nhiều đồng thuận châu Á ~40–45)','Tiền sử gia đình ung thư dạ dày'],
 now:['Rà soát NSAID, rượu, thuốc','Xét nghiệm H. pylori','Có báo động → nội soi + sinh thiết theo Sydney cập nhật'],
 tx:['PPI liều chuẩn: '+d('ga_panto','pantoprazol 40 mg')+'/'+d('ga_ome','omeprazol 20 mg')+' 1 lần/ngày, 2–8 tuần','H. pylori dương tính → diệt trừ (bài H. pylori)','Ngừng NSAID/rượu'],
 target:['Diệt H. pylori','Phân tầng nguy cơ ung thư (OLGA/OLGIM) khi viêm teo/dị sản','PPI liều thấp nhất, ngừng khi hết chỉ định'],
 mon:['Cấp: 2–4 tuần; khó tiêu: 4–8 tuần','Viêm teo/dị sản nguy cơ cao: nội soi ~ mỗi 3 năm','PPI kéo dài: Mg, B12 ở người cao tuổi'],
 avoid:['PPI kéo dài không chỉ định','Domperidon kéo dài (QT)','Kê PPI kéo dài "để chữa dị sản"','Bỏ sót thiếu B12/sắt ở viêm teo tự miễn'],
 call:['Dấu hiệu báo động','Không đáp ứng sau 8 tuần','Viêm teo/dị sản nguy cơ cao']},
s:{
1:H.h('Định nghĩa')+s('acg_dys17')+H.p('Viêm dạ dày là chẩn đoán mô bệnh học; "viêm dạ dày" trên lâm sàng thường là khó tiêu.')+H.tb(['Thể','Nguyên nhân','Đặc điểm'],[
  ['Cấp','NSAID, rượu, stress (hồi sức), nhiễm trùng','Trợt, xuất huyết niêm mạc'],
  ['Mạn do H. pylori','H. pylori','Viêm hang vị → viêm teo đa ổ → dị sản ruột → loạn sản'],
  ['Viêm teo tự miễn','Kháng thể kháng tế bào thành/yếu tố nội','Viêm teo thân vị, thiếu B12, sắt; u thần kinh nội tiết'],
  ['Hóa học/trào ngược mật','NSAID, sau phẫu thuật dạ dày','Viêm phản ứng'],
  ['Dạng đặc biệt','Crohn, tăng bạch cầu ái toan, CMV','Hiếm']]),
2:H.ol(['Báo động → nội soi sớm','Không báo động: test H. pylori và điều trị; PPI thử nếu âm tính','Rà thuốc (NSAID, aspirin), rượu','Không đáp ứng → nội soi, cân nhắc khó tiêu chức năng'])+H.tb(['Tình trạng','Hướng'],[['Không ổn định (xuất huyết)','Bài Xuất huyết tiêu hóa'],['Báo động','Nội soi sớm'],['Không báo động','Test H. pylori + điều trị']]),
3:s('maps2')+s('olga')+H.tb(['Xét nghiệm','Chỉ định','Giá trị','Ý nghĩa','Hướng xử trí'],[
  ['H. pylori (hơi thở/phân/sinh thiết)','Mọi viêm dạ dày mạn, khó tiêu','—','Nguyên nhân chính','Diệt trừ'],
  ['Nội soi + sinh thiết theo Sydney cập nhật (hang vị, góc bờ cong nhỏ, thân vị)','Báo động, tuổi cao, không đáp ứng','OLGA/OLGIM','Phân tầng nguy cơ ung thư','III–IV: giám sát'],
  ['Công thức máu, ferritin','Viêm teo, thiếu máu','—','Thiếu sắt','Bù sắt; tìm nguồn mất máu'],
  ['Vitamin B12','Viêm teo thân vị, thiếu máu hồng cầu to, triệu chứng thần kinh','—','Thiếu B12','Bù B12'],
  ['Kháng thể kháng yếu tố nội/tế bào thành, gastrin','Nghi viêm teo tự miễn','—','Tự miễn','Tầm soát TSH (bệnh tuyến giáp tự miễn)'],
  ['Mg máu','PPI kéo dài','—','Hạ Mg','Ngừng/giảm PPI']]),
4:H.h('Chẩn đoán phân biệt')+H.tb(['Bệnh','Phân biệt'],[['Loét dạ dày – tá tràng','Nội soi'],['Trào ngược','Ợ nóng, ợ trớ'],['Bệnh mật – tụy','Đau hạ sườn phải, lan lưng; siêu âm, lipase'],['Ung thư dạ dày','Sinh thiết'],['Hội chứng vành cấp','Điện tim, troponin'],['Khó tiêu chức năng','Nội soi bình thường – chẩn đoán loại trừ']]),
5:H.h('OLGA/OLGIM')+H.tb(['Giai đoạn','Nguy cơ ung thư','Hướng'],[['0–II','Thấp','Diệt H. pylori; không giám sát định kỳ'],['III–IV','Cao','Nội soi giám sát ~ mỗi 3 năm (MAPS II)']])+s('maps2')+s('aga_gim20')+H.p('Yếu tố tăng nguy cơ: dị sản ruột lan rộng/không hoàn toàn, tiền sử gia đình ung thư dạ dày, H. pylori kéo dài.'),
6:H.h('Viêm dạ dày cấp')+H.ul(['Ngừng tác nhân (NSAID, rượu)',d('ga_panto','PPI')+' 2–4 tuần; '+d('ga_antac','kháng acid')+' khi đau','Do rượu: '+d('ga_thiamine','thiamin')+', can thiệp cai rượu'])+H.h('Viêm dạ dày mạn/khó tiêu')+H.ul(['H. pylori dương tính → diệt trừ','Âm tính: PPI 4–8 tuần; không đáp ứng → '+d('ga_amitri','amitriptylin liều thấp')+s('acg_dys17'),'Ngừng/giảm PPI khi hết triệu chứng']),
7:H.tb(['Thể/bối cảnh','Xử trí'],[
  ['Do NSAID','Ngừng NSAID; PPI 4–8 tuần; paracetamol thay thế'],
  ['Viêm teo/dị sản ruột','Diệt H. pylori; giám sát theo OLGA/OLGIM; không có thuốc làm thoái triển dị sản – không kê PPI kéo dài chỉ vì dị sản'],
  ['Viêm teo tự miễn','Bù '+d('ga_b12','B12')+' và '+d('ga_fes','sắt')+'; TSH; giám sát u thần kinh nội tiết theo chuyên khoa'],
  ['Dự phòng loét do stress (hồi sức)',d('ga_panto_sup','PPI')+' khi thở máy/rối loạn đông máu/sốc; ngừng khi hết nguy cơ (REVISE)'+s('revise24')],
  ['Dùng aspirin/NSAID/chống huyết khối','PPI dự phòng; tiền sử loét: diệt H. pylori trước; clopidogrel → pantoprazol']])+
 H.h('Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[['Người cao tuổi','Ngưỡng nội soi thấp; PPI kéo dài: Mg, B12, gãy xương; tránh amitriptylin liều cao'],['Suy tim','Tránh NSAID'],['Bệnh thận mạn','Tránh kháng acid chứa Mg/Al kéo dài'],['Xơ gan','PPI kéo dài tăng nguy cơ SBP, bệnh não gan – chỉ dùng khi có chỉ định'],['ĐTĐ','Liệt dạ dày là chẩn đoán phân biệt'],['Có thai','Kháng acid, sucralfat, famotidin hoặc PPI khi cần; hoãn diệt H. pylori']]),
8:H.p('Chạm tên thuốc để mở bảng theo bối cảnh viêm dạ dày.')+H.tb(['Nhóm','Thuốc'],[['Ức chế acid',d('ga_panto')+' · '+d('ga_ome')+' · '+d('ga_antac')],['Khó tiêu chức năng',d('ga_amitri')],['Hồi sức',d('ga_panto_sup')],['Bù thiếu hụt',d('ga_b12')+' · '+d('ga_fes')+' · '+d('ga_thiamine')]]),
9:s('acg_dys17')+H.tb(['Tình huống','Hướng'],[['Không đáp ứng PPI 8 tuần','Nội soi (nếu chưa); khó tiêu chức năng → amitriptylin liều thấp; xét nghiệm lại H. pylori'],['Tái phát sau ngừng PPI','PPI khi cần, liều thấp nhất'],['H. pylori thất bại diệt trừ','Bài H. pylori']]),
10:H.tb(['Nội dung','Khi nào'],[['Cấp','2–4 tuần'],['Khó tiêu','4–8 tuần'],['OLGA/OLGIM III–IV','Nội soi ~ 3 năm'],['Kiểm tra diệt trừ H. pylori','≥ 4 tuần sau kháng sinh']]),
13:''},
treeIntro:H.p('Sơ đồ tiếp cận đau thượng vị/khó tiêu nghi viêm dạ dày.'),
tree:{start:'q1',n:{
 q1:{short:'Báo động',q:'Có dấu hiệu báo động hoặc xuất huyết?',y:'e_endo',n:'q2'},
 q2:{short:'NSAID/rượu',q:'Có NSAID/rượu là tác nhân rõ?',y:'e_acute',n:'q3'},
 q3:{short:'H. pylori',q:'H. pylori dương tính?',y:'e_hp',n:'e_fd',u:'e_test'},
 e_endo:{dx:'Cần nội soi sớm',next:'Nội soi + sinh thiết; xuất huyết → bài Xuất huyết tiêu hóa',tx:'PPI sau khi lấy mẫu',re:'Theo kết quả',esc:'Ác tính',sec:3},
 e_acute:{dx:'Viêm dạ dày cấp do tác nhân',next:'Ngừng tác nhân; test H. pylori',tx:'PPI 2–4 tuần',re:'2–4 tuần',esc:'Không đỡ → nội soi',sec:6,drugs:['ga_panto','ga_antac']},
 e_test:{dx:'Chưa xét nghiệm H. pylori',next:'Test hơi thở/phân',tx:'—',re:'—',esc:'—',sec:3},
 e_hp:{dx:'Viêm dạ dày mạn do H. pylori',next:'Diệt trừ; nội soi phân tầng nếu tuổi cao/tiền sử gia đình',tx:'Phác đồ bài H. pylori',re:'Kiểm tra diệt trừ',esc:'Viêm teo nguy cơ cao → giám sát',sec:7},
 e_fd:{dx:'Khó tiêu H. pylori âm tính',next:'PPI thử 4–8 tuần',tx:'PPI; không đáp ứng → amitriptylin liều thấp',re:'8 tuần',esc:'Báo động mới → nội soi',sec:6,drugs:['ga_panto','ga_amitri']}}},
cases:[
 {title:'Khó tiêu ở người 55 tuổi có mẹ ung thư dạ dày',steps:[
  {h:'Bệnh cảnh',t:'Nữ 55 tuổi, đầy bụng thượng vị 3 tháng, mẹ ung thư dạ dày. Không sụt cân.',ask:{q:'Bước tiếp theo?',o:[
   ['Nội soi + sinh thiết theo Sydney cập nhật (tiền sử gia đình là yếu tố báo động/nguy cơ)',true,'Phân tầng OLGA/OLGIM và tìm H. pylori.'],
   ['PPI thử 8 tuần, không nội soi',false,'Bỏ qua yếu tố nguy cơ ung thư.']]}},
  {h:'Kết quả',t:'H. pylori dương tính; OLGIM III.',ask:{q:'Kế hoạch?',o:[
   ['Diệt H. pylori + nội soi giám sát ~ mỗi 3 năm',true,'MAPS II.'],
   ['PPI kéo dài để chữa dị sản',false,'Không có thuốc làm thoái triển dị sản.']]}}]},
 {title:'Mệt, tê chân, thiếu máu hồng cầu to',steps:[
  {h:'Bệnh cảnh',t:'Nữ 48 tuổi, suy giáp Hashimoto, mệt, tê bì chân, Hb 9,8 g/dL, MCV 108 fL.',ask:{q:'Nghĩ đến?',o:[
   ['Viêm teo dạ dày tự miễn gây thiếu B12 → định lượng B12, kháng thể kháng yếu tố nội; nội soi',true,'Kết hợp bệnh tự miễn + thiếu máu hồng cầu to + thần kinh.'],
   ['Thiếu sắt – cho sắt uống',false,'MCV cao không phù hợp thiếu sắt đơn thuần.']]}},
  {h:'Điều trị',t:'',ask:{q:'Bù B12?',o:[
   ['Tiêm bắp 1 mg × 3 lần/tuần × 2 tuần, sau đó mỗi 2–3 tháng suốt đời',true,'Kém hấp thu do thiếu yếu tố nội.'],
   ['Uống B12 1 tháng',false,'Có triệu chứng thần kinh → tiêm, kéo dài suốt đời.']]}}]}],
pearls:['"Viêm dạ dày" là chẩn đoán mô bệnh học – lâm sàng thường là khó tiêu.','Diệt H. pylori là điều trị nguyên nhân quan trọng nhất.','Dị sản ruột: giám sát theo nguy cơ, không phải PPI.','Viêm teo tự miễn: nhớ B12, sắt, tuyến giáp.','Dự phòng loét do stress chỉ ở người nguy cơ – ngừng khi chuyển khoa.'],
refs:[['acg_dys17','Khó tiêu'],['maps2','Giám sát viêm teo/dị sản'],['aga_gim20','Dị sản ruột'],['olga','OLGA'],['revise24','Dự phòng loét do stress'],['acg_hp24','H. pylori'],['maas6','H. pylori']],
pending:['Ngưỡng tuổi nội soi tại Việt Nam (40–45 hay 60) – chờ thẩm định']
};
LEC.register('gastritis');
})();
