/* ===== v2.12.0 – Dịch truyền sốt xuất huyết Dengue NGƯỜI LỚN theo QĐ 3848/QĐ-BYT (08/12/2026) ===== */
Object.assign(CALCS,{
 dengfl:{name:'Dengue người lớn: cân nặng tính dịch và tốc độ truyền (QĐ 3848/QĐ-BYT)',src:'QĐ 3848/QĐ-BYT (08/12/2026) mục 3.2.2, 3.3.2, 3.4.2: BMI ≥ 25 dùng cân nặng hiệu chỉnh = lý tưởng + 0,4 × (thực − lý tưởng); lý tưởng nam = 50 + 0,91 × (cao − 152,4), nữ = 45,5 + 0,91 × (cao − 152,4).',
  f:[{k:'wt',l:'Cân nặng thực (kg)',t:'num',min:30,max:200},{k:'h',l:'Chiều cao (cm)',t:'num',min:130,max:210},{k:'age',l:'Tuổi',t:'num',min:16,max:110},SEL('sex','Giới',[['0','Nam'],['1','Nữ']]),SEL('st','Mức độ',[['w','Cảnh báo, có chỉ định truyền dịch'],['s','Sốc'],['ss','Sốc nặng (mạch, HA không đo được)']]),{k:'risk',l:'Suy tim, bệnh thận mạn hoặc có thai',t:'ck'}],req:['wt','h','sex','st','age'],
  run(v){const bmi=v.wt/Math.pow(v.h/100,2),ib=(v.sex===1||v.sex==='1'?45.5:50)+0.91*(v.h-152.4),adj=bmi>=25,w=adj?ib+0.4*(v.wt-ib):v.wt,r=x=>fmt(x*w,0)+' mL/giờ',W=[];
   const T={w:'Điện giải '+r(6)+' (6 mL/kg/giờ) × 1–2 giờ → '+r(3)+' × 2–4 giờ → cải thiện: '+r(1.5)+' × 6–18 giờ. Hct mỗi 2–4 giờ.',
    s:'Điện giải '+r(15)+' (15 mL/kg/giờ) × 1 giờ → đánh giá lại. Cải thiện: '+r(10)+' × 2 giờ → '+r(6)+' × 2 giờ → '+r(3)+' × 5–7 giờ → '+r(1.5)+' × 12 giờ. Không cải thiện, Hct không giảm > 20%: cao phân tử '+r(10)+' đến '+r(15)+' × 1 giờ.',
    ss:'Điện giải '+fmt(15*w,0)+' mL truyền nhanh trong 15 phút → đánh giá ngay. Chưa hồi phục: cao phân tử '+r(15)+' × 1 giờ.'};
   if(v.risk)W.push('Bệnh thận mạn giai đoạn 4–5: giảm thêm. Nếu đang sốc: gọi hồi sức ngay, không chờ tính liều.');
   if(v.age>=60)W.push('Từ 60 tuổi: theo dõi SpO₂, ran phổi, tĩnh mạch cổ mỗi 2–4 giờ trong giai đoạn nguy hiểm.');
   W.push('Tốc độ chỉ là điểm bắt đầu: đánh giá mạch, HA, chi, nước tiểu, Hct trước khi sang bước kế.');
   return{big:fmt(w,1)+' kg',lab:adj?'Cân nặng hiệu chỉnh (BMI '+fmt(bmi,1)+' ≥ 25)':'Dùng cân nặng thực (BMI '+fmt(bmi,1)+')',tone:v.st==='w'?'caut':'dang',txt:v.risk?'KHÔNG hiển thị tốc độ chuẩn vì có suy tim, bệnh thận mạn hoặc thai kỳ. Suy tim: liều thử khoảng '+fmt(5*w,0)+' mL (5 mL/kg), đánh giá lại sau 15–30 phút. Bệnh thận mạn: không quá '+fmt(5*w,0)+'–'+fmt(7*w,0)+' mL/giờ. Thai phụ: hội chẩn sản và hồi sức.':T[v.st],warn:W}}}
});
