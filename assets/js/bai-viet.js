// Danh sách bài viết của mục Chủ doanh nghiệp (trang chu-doanh-nghiep.html và phần "Bài khác" cuối mỗi bài).
// THÊM BÀI MỚI: chép một dòng trong BAI, đặt lên ĐẦU danh sách. Bài đầu tiên tự thành bài nổi bật.
//   u: đường dẫn · m: mã chủ đề (xem CD) · t: tiêu đề · s: tóm tắt · ng: ngày đăng, hoặc ph: số phút đọc (bài giảng có sẵn)
//   anh: hình 1280 x 720 (nếu có) · chu: chữ lớn trên khối màu khi chưa có hình
const CD={thue:['Thuế','#1747d1'],'thanh-toan':['Thanh toán, ngân hàng','#0f766e'],'quan-tri':['Tài chính, quản trị','#0d2c86'],hkd:['Hộ kinh doanh','#b45309']};
const BAI=[
{u:'giao-dich-lien-ket.html',m:'thue',t:'Giao dịch liên kết: chủ doanh nghiệp cần biết gì?',s:'Giám đốc cho công ty mượn tiền, hai công ty của vợ chồng mua bán với nhau cũng có thể là giao dịch liên kết. Cách nhận diện, kê khai và tính mức khống chế lãi vay 30% theo Nghị định 255/2026.',ng:'26/12/2026',anh:'assets/img/bai-viet/giao-dich-lien-ket.webp'},
{u:'thanh-toan-khong-dung-tien-mat.html',m:'thanh-toan',t:'Thanh toán không dùng tiền mặt: thay đổi từ 01/3/2027',s:'Phân tích Văn bản hợp nhất 123/2026: tài khoản lâu không giao dịch, thanh toán quốc tế, việc doanh nghiệp cần chuẩn bị và bảng tự kiểm 12 mục.',ng:'26/12/2026',anh:'assets/img/bai-viet/thanh-toan-khong-dung-tien-mat.webp'},
{u:'index.html#bai-d1',m:'quan-tri',t:'5 con số chủ doanh nghiệp phải xem mỗi tháng',s:'Không cần thành kế toán; chỉ cần đọc đúng 5 chỉ số này để ra quyết định.',ph:12,anh:'assets/img/bai-viet/nam-con-so.webp'},
{u:'index.html#bai-d2',m:'thue',t:'Rủi ro thuế thường gặp và cách phòng',s:'Những lỗi khiến doanh nghiệp bị truy thu, phạt khi cơ quan thuế kiểm tra.',ph:15,anh:'assets/img/bai-viet/rui-ro-thue.webp'},
{u:'index.html#bai-c4',m:'thue',t:'Thuế TNDN: tạm nộp quý và quyết toán năm',s:'Thu nhập tính thuế, chi phí được trừ, thuế suất theo quy mô và mẫu 03/TNDN.',ph:25,anh:'assets/img/chuyen-muc/thue-tndn.webp'},
{u:'index.html#bai-c6',m:'hkd',t:'Thuế hộ kinh doanh sau khi bỏ thuế khoán',s:'Ngưỡng doanh thu 1 tỷ đồng không phải nộp thuế, tỷ lệ thuế theo ngành và nghĩa vụ kê khai từ 2026.',ph:20,anh:'assets/img/chuyen-muc/ho-kinh-doanh.webp'},
{u:'index.html#bai-a5',m:'quan-tri',t:'Đọc hiểu báo cáo tài chính',s:'Bảng cân đối kế toán, báo cáo kết quả kinh doanh, lưu chuyển tiền tệ và thuyết minh.',ph:20,anh:'assets/img/bai-viet/bao-cao-tai-chinh.webp'},
{u:'index.html#bai-c1',m:'thue',t:'Bức tranh thuế Việt Nam năm 2026',s:'Các sắc thuế doanh nghiệp và hộ kinh doanh thường gặp, ai nộp, nộp khi nào.',ph:12,anh:'assets/img/chuyen-muc/thue-gtgt.webp'}
];
(function(){
 const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const bia=b=>`<span class="tt-bia" style="background:${CD[b.m][1]}">${b.anh?`<img src="${b.anh}" width="1280" height="720" alt="" loading="lazy">`:`<b>${esc(b.chu||CD[b.m][0])}</b>`}</span>`;
 const tin=b=>`<span class="tt-m"><b style="color:${CD[b.m][1]}">${CD[b.m][0]}</b> · ${b.ng||`Bài giảng · ${b.ph} phút đọc`}</span>`;
 const the=(b,c,h)=>`<a class="${c}" href="${b.u}">${bia(b)}<span class="tt-nd">${tin(b)}<${h}>${esc(b.t)}</${h}><span class="tt-s">${esc(b.s)}</span></span></a>`;
 // Phần "Bài khác" ở cuối bài viết
 const k=$('tt-khac');
 if(k){const o=location.pathname.split('/').pop();k.innerHTML='<h2>Bài khác cho chủ doanh nghiệp</h2><div class="tt-luoi">'+BAI.filter(b=>b.u!==o).slice(0,3).map(b=>the(b,'tt-the','h3')).join('')+'</div>'}
 // Trang tổng hợp
 if(!$('tt-ds'))return;
 const bo=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
 function ve(){
  const m=CD[location.hash.slice(1)]?location.hash.slice(1):'',q=bo($('tt-q').value.trim());
  const xs=BAI.filter(b=>(!m||b.m===m)&&(!q||bo(b.t+' '+b.s+' '+CD[b.m][0]).includes(q))),nb=!m&&!q;
  $('tt-cd').innerHTML=[['','Tất cả'],...Object.entries(CD).map(([i,v])=>[i,v[0]])].map(([i,n])=>`<a href="#${i||'tat-ca'}"${i===m?' aria-current="true"':''}>${n} <small>${i?BAI.filter(b=>b.m===i).length:BAI.length}</small></a>`).join('');
  $('tt-nb').innerHTML=nb?the(xs[0],'tt-nb','h2'):'';
  $('tt-td').textContent=nb?'Bài mới và đáng đọc':m&&!q?CD[m][0]:`Tìm thấy ${xs.length} bài`;
  $('tt-ds').innerHTML=xs.slice(nb?1:0).map(b=>the(b,'tt-hang','h3')).join('')||'<p>Chưa có bài phù hợp. Thử từ khóa khác hoặc chọn “Tất cả”.</p>';
 }
 $('tt-q').addEventListener('input',ve);addEventListener('hashchange',ve);ve();
})();
