// ketoan.net.vn – mã chạy chính của website (dữ liệu bài giảng, luyện tập, lịch thuế, tài khoản học viên…)
{
const AUD={moi:{n:'Người chưa biết gì',d:'Hiểu kế toán là gì, đọc được chứng từ, biết ghi Nợ – Có.'},sv:{n:'Sinh viên',d:'Nắm chắc nguyên lý, hạch toán nghiệp vụ, sẵn sàng đi thực tập.'},cdn:{n:'Chủ doanh nghiệp',d:'Đọc báo cáo, hiểu nghĩa vụ thuế, kiểm soát rủi ro.'},dl:{n:'Người đi làm',d:'Làm được tờ khai GTGT, TNCN, TNDN và quyết toán.'}};
const MODS={A:'Kế toán căn bản',B:'Kế toán doanh nghiệp thực hành',C:'Thuế và kê khai',D:'Dành cho chủ doanh nghiệp'};
const L=[
{id:'a1',m:'A',t:'Kế toán là gì và để làm gì?',min:10,a:['moi','sv','cdn'],s:'Vai trò của kế toán, ai cần thông tin kế toán, khác nhau giữa kế toán tài chính và kế toán thuế.',b:`
<p>Kế toán là việc <b>thu thập, ghi chép, xử lý và cung cấp thông tin</b> về tiền, tài sản và hoạt động của một đơn vị bằng con số. Mục tiêu cuối cùng là trả lời ba câu hỏi: doanh nghiệp đang <i>có gì</i>, đang <i>nợ ai</i>, và <i>lãi hay lỗ</i>.</p>
<h2>Ai dùng thông tin kế toán?</h2>
<ul><li><b>Chủ doanh nghiệp, giám đốc</b>: quyết định giá bán, cắt giảm chi phí, vay vốn.</li><li><b>Cơ quan thuế</b>: căn cứ để tính thuế GTGT, TNDN, TNCN.</li><li><b>Ngân hàng, nhà đầu tư</b>: xem báo cáo tài chính trước khi cho vay, góp vốn.</li></ul>
<h2>Kế toán tài chính và kế toán thuế</h2>
<p>Kế toán tài chính ghi nhận theo chuẩn mực và chế độ kế toán (ví dụ Thông tư 99/2025/TT-BTC). Kế toán thuế xác định số thuế theo luật thuế. Hai bên có thể chênh lệch: một khoản chi hợp lý về kế toán nhưng thiếu hóa đơn thì <b>không được trừ</b> khi tính thuế TNDN.</p>
<div class="note">Ghi nhớ: mọi con số kế toán phải có <b>chứng từ</b> chứng minh. Không có chứng từ thì không ghi sổ.</div>`,
q:[{q:'Một khoản chi có thật nhưng không có hóa đơn, chứng từ hợp lệ thì khi tính thuế TNDN:',o:['Vẫn được trừ bình thường','Không được tính vào chi phí được trừ','Được trừ 50%'],c:1}]},
{id:'a2',m:'A',t:'Phương trình kế toán: Tài sản = Nợ phải trả + Vốn chủ sở hữu',min:15,a:['moi','sv','cdn'],s:'Nền móng của mọi bút toán. Hiểu được bài này là hiểu vì sao sổ luôn cân.',b:`
<p>Mọi tài sản của doanh nghiệp đều đến từ hai nguồn: <b>đi vay/nợ người khác</b> hoặc <b>tiền của chủ</b>. Vì vậy luôn có:</p>
<div class="je">TÀI SẢN = NỢ PHẢI TRẢ + VỐN CHỦ SỞ HỮU</div>
<h2>Ví dụ theo từng nghiệp vụ</h2>
<div class="ex"><b>Công ty An Phát mới thành lập</b>
<ol><li>Chủ góp 500 triệu vào tài khoản ngân hàng → Tài sản +500, Vốn +500.</li><li>Vay ngân hàng 200 triệu → Tài sản +200, Nợ +200.</li><li>Mua hàng 100 triệu, chưa trả tiền → Tài sản (hàng) +100, Nợ +100.</li><li>Trả bớt 60 triệu tiền hàng → Tài sản −60, Nợ −60.</li></ol>
Cuối cùng: Tài sản 740 = Nợ 240 + Vốn 500. Phương trình luôn cân.</div>
<p>Lãi làm vốn chủ sở hữu tăng, lỗ làm vốn giảm. Đó là lý do doanh thu và chi phí cuối kỳ được kết chuyển vào lợi nhuận chưa phân phối (một phần của vốn chủ sở hữu).</p>`,
q:[{q:'Doanh nghiệp dùng tiền gửi ngân hàng trả nợ nhà cung cấp 50 triệu. Phương trình kế toán thay đổi thế nào?',o:['Tài sản giảm 50, Nợ phải trả giảm 50','Tài sản tăng 50, Vốn tăng 50','Không thay đổi gì'],c:0}]},
{id:'a3',m:'A',t:'Tài khoản kế toán và nguyên tắc ghi Nợ – Có',min:20,a:['moi','sv','dl'],s:'Hệ thống tài khoản loại 1 đến loại 9, quy tắc ghi kép và cách định khoản một nghiệp vụ.',b:`
<p>Mỗi đối tượng (tiền mặt, hàng hóa, phải trả người bán…) được theo dõi trên một <b>tài khoản</b> có số hiệu. Mỗi nghiệp vụ ghi vào ít nhất hai tài khoản: một bên Nợ, một bên Có, số tiền bằng nhau (<b>ghi kép</b>).</p>
<h2>Quy tắc dễ nhớ</h2>
<div class="scroll"><table><thead><tr><th>Nhóm tài khoản</th><th>Tăng ghi</th><th>Giảm ghi</th></tr></thead><tbody>
<tr><td>Tài sản (loại 1, 2), chi phí (loại 6, 8)</td><td>Nợ</td><td>Có</td></tr>
<tr><td>Nợ phải trả (loại 3), vốn (loại 4), doanh thu (loại 5, 7)</td><td>Có</td><td>Nợ</td></tr></tbody></table></div>
<h2>Bốn bước định khoản</h2>
<ol><li>Nghiệp vụ liên quan đến những đối tượng nào?</li><li>Mỗi đối tượng tăng hay giảm?</li><li>Tra tài khoản tương ứng.</li><li>Áp quy tắc trên để biết ghi Nợ hay Có.</li></ol>
<div class="ex"><b>Rút tiền gửi ngân hàng về nhập quỹ 20 triệu</b>Tiền mặt (tài sản) tăng, tiền gửi (tài sản) giảm:
<div class="je">Nợ 111 – Tiền mặt        20.000.000
    Có 112 – Tiền gửi NH    20.000.000</div></div>
<div class="note">Từ 01/01/2026 doanh nghiệp áp dụng hệ thống tài khoản theo Thông tư 99/2025/TT-BTC (hoặc Thông tư 133 với DN nhỏ và vừa). Số hiệu các tài khoản phổ biến như 111, 112, 131, 156, 331, 511, 642 vẫn giữ nguyên; hãy đối chiếu phụ lục danh mục tài khoản khi gặp tài khoản ít dùng.</div>`,
q:[{q:'Bán hàng thu tiền mặt. Tài khoản Doanh thu 511 được ghi bên nào?',o:['Bên Nợ','Bên Có','Không ghi'],c:1}]},
{id:'a4',m:'A',t:'Chứng từ, sổ sách và hình thức ghi sổ',min:15,a:['moi','sv','dl'],s:'Hóa đơn, phiếu thu, phiếu chi, sổ nhật ký chung, sổ cái và chu trình từ chứng từ đến báo cáo.',b:`
<h2>Chu trình kế toán</h2>
<ol><li><b>Chứng từ</b>: hóa đơn, phiếu thu, phiếu chi, giấy báo Nợ/Có ngân hàng, phiếu nhập/xuất kho, bảng lương.</li><li><b>Sổ nhật ký chung</b>: ghi mọi nghiệp vụ theo thứ tự thời gian.</li><li><b>Sổ cái và sổ chi tiết</b>: tập hợp theo từng tài khoản, từng khách hàng, từng mặt hàng.</li><li><b>Bảng cân đối số phát sinh</b>: kiểm tra tổng Nợ = tổng Có.</li><li><b>Báo cáo tài chính</b>.</li></ol>
<h2>Lưu trữ</h2>
<p>Chứng từ kế toán dùng ghi sổ và lập báo cáo tài chính phải lưu tối thiểu 10 năm; chứng từ dùng cho quản lý, điều hành thông thường lưu tối thiểu 5 năm. Hóa đơn điện tử được lưu dưới dạng dữ liệu điện tử.</p>
<div class="note">Mẹo thực tế: đánh số và kẹp chứng từ theo tháng, khớp với số thứ tự trên sổ nhật ký. Khi cơ quan thuế kiểm tra, bạn tìm được chứng từ gốc trong vài phút.</div>`,
q:[{q:'Sổ nào ghi tất cả nghiệp vụ theo thứ tự thời gian?',o:['Sổ cái','Sổ nhật ký chung','Sổ chi tiết công nợ'],c:1}]},
{id:'a5',m:'A',t:'Đọc hiểu báo cáo tài chính',min:20,a:['moi','sv','cdn'],s:'Bảng cân đối kế toán, báo cáo kết quả kinh doanh, lưu chuyển tiền tệ và thuyết minh.',b:`
<h2>Bốn báo cáo, bốn câu hỏi</h2>
<div class="scroll"><table class="stack"><thead><tr><th>Báo cáo</th><th>Trả lời câu hỏi</th><th>Nhìn vào đâu trước</th></tr></thead><tbody>
<tr><td>Báo cáo tình hình tài chính (bảng cân đối)</td><td>Tại một thời điểm, có gì và nợ ai?</td><td>Tiền, phải thu, hàng tồn kho, nợ ngắn hạn</td></tr>
<tr><td>Báo cáo kết quả hoạt động kinh doanh</td><td>Trong kỳ lãi hay lỗ?</td><td>Doanh thu thuần, lợi nhuận gộp, lợi nhuận trước thuế</td></tr>
<tr><td>Báo cáo lưu chuyển tiền tệ</td><td>Tiền vào ra từ đâu?</td><td>Lưu chuyển tiền thuần từ hoạt động kinh doanh</td></tr>
<tr><td>Thuyết minh</td><td>Số liệu được tính thế nào?</td><td>Chính sách kế toán, chi tiết các khoản lớn</td></tr></tbody></table></div>
<div class="ex"><b>Lãi mà vẫn thiếu tiền?</b>Doanh nghiệp bán 2 tỷ, lãi 200 triệu nhưng khách còn nợ 900 triệu và hàng tồn tăng 500 triệu. Lợi nhuận là số trên giấy; tiền đang nằm ở phải thu và hàng tồn. Vì thế phải đọc cả báo cáo lưu chuyển tiền tệ.</div>`,
q:[{q:'Muốn biết doanh nghiệp có thật sự tạo ra tiền từ kinh doanh hay không, xem báo cáo nào?',o:['Báo cáo lưu chuyển tiền tệ','Chỉ cần báo cáo kết quả kinh doanh','Thuyết minh chính sách kế toán'],c:0}]},
{id:'b1',m:'B',t:'Chọn chế độ kế toán: Thông tư 99, 133 hay chế độ siêu nhỏ',min:12,a:['sv','cdn','dl'],s:'Doanh nghiệp nào áp dụng chế độ nào từ năm 2026, và những gì cần làm khi chuyển đổi.',b:`
<ul><li><b>Thông tư 99/2025/TT-BTC</b>: chế độ kế toán doanh nghiệp, thay Thông tư 200/2014 từ 01/01/2026. Áp dụng cho DN mọi quy mô; DN nhỏ và vừa cũng được chọn.</li><li><b>Thông tư 133/2016/TT-BTC</b>: chế độ kế toán DN nhỏ và vừa, gọn hơn về tài khoản và báo cáo.</li><li><b>Thông tư 58/2026/TT-BTC</b>: chế độ kế toán DN siêu nhỏ, thay Thông tư 132/2018 từ 01/7/2026, sổ sách và báo cáo đơn giản nhất; vẫn được chọn chế độ của DN nhỏ và vừa.</li></ul>
<h2>Khi chuyển từ Thông tư 200 sang 99</h2>
<ol><li>Chuyển số dư cuối 31/12/2025 sang hệ thống tài khoản mới theo hướng dẫn chuyển đổi của Thông tư 99.</li><li>Cập nhật mẫu biểu báo cáo tài chính năm 2026.</li><li>Cập nhật phần mềm kế toán, quy chế tài chính nội bộ.</li><li>Thông báo chế độ áp dụng trong thuyết minh báo cáo tài chính.</li></ol>
<div class="note">Nguyên tắc: chọn chế độ nào thì áp dụng nhất quán trong năm tài chính; muốn đổi thì đổi từ đầu năm và thuyết minh rõ.</div>`,
q:[{q:'Thông tư 99/2025/TT-BTC thay thế văn bản nào?',o:['Thông tư 133/2016','Thông tư 200/2014','Luật Kế toán 2015'],c:1}]},
{id:'b2',m:'B',t:'Hạch toán mua hàng, bán hàng và công nợ',min:20,a:['sv','dl'],s:'Bút toán nhập kho, thuế GTGT đầu vào, ghi nhận doanh thu, giá vốn và theo dõi công nợ.',b:`
<div class="ex"><b>Mua 100 thùng hàng, đơn giá 500.000đ, thuế GTGT 10%, chưa trả tiền</b>
<div class="je">Nợ 156   50.000.000
Nợ 1331   5.000.000
    Có 331   55.000.000</div></div>
<div class="ex"><b>Bán 60 thùng giá 800.000đ/thùng, thuế GTGT 10%, khách chuyển khoản</b>
<div class="je">Nợ 112   52.800.000
    Có 511     48.000.000
    Có 33311    4.800.000

Nợ 632   30.000.000   (giá vốn 60 × 500.000)
    Có 156   30.000.000</div></div>
<h2>Điều kiện khấu trừ thuế GTGT đầu vào</h2>
<ul><li>Có hóa đơn GTGT hợp pháp.</li><li>Hàng hóa, dịch vụ mua vào từ 5 triệu đồng trở lên (đã gồm thuế) phải có chứng từ thanh toán không dùng tiền mặt.</li><li>Dùng cho hoạt động chịu thuế GTGT.</li></ul>
<div class="note">Đối chiếu công nợ 131, 331 với khách hàng và nhà cung cấp ít nhất mỗi quý. Sai lệch công nợ là lỗi hay gặp nhất khi kiểm tra quyết toán.</div>`,
q:[{q:'Mua hàng 30 triệu (đã gồm thuế), trả bằng tiền mặt. Thuế GTGT đầu vào:',o:['Được khấu trừ bình thường','Không đủ điều kiện khấu trừ vì từ 5 triệu trở lên phải thanh toán không dùng tiền mặt','Được khấu trừ một nửa'],c:1}]},
{id:'b3',m:'B',t:'Tiền lương, bảo hiểm và thuế TNCN khấu trừ',min:20,a:['sv','dl','cdn'],s:'Bảng lương, các khoản trích theo lương và bút toán hạch toán hàng tháng.',b:`
<h2>Tỷ lệ trích bảo hiểm</h2>
<div class="scroll"><table><thead><tr><th>Khoản</th><th>DN đóng</th><th>NLĐ đóng</th></tr></thead><tbody>
<tr><td>BHXH (gồm TNLĐ-BNN)</td><td>17,5%</td><td>8%</td></tr><tr><td>BHYT</td><td>3%</td><td>1,5%</td></tr><tr><td>BHTN</td><td>1%</td><td>1%</td></tr><tr><td><b>Cộng</b></td><td><b>21,5%</b></td><td><b>10,5%</b></td></tr><tr><td>Kinh phí công đoàn</td><td>2%</td><td>—</td></tr></tbody></table></div>
<div class="ex"><b>Lương nhân viên văn phòng 20 triệu, đóng BH trên 20 triệu, thuế TNCN khấu trừ 0đ</b>
<div class="je">Nợ 642   20.000.000
    Có 334   20.000.000       (lương phải trả)

Nợ 642    4.300.000         (21,5% DN đóng)
Nợ 334    2.100.000         (10,5% NLĐ đóng)
    Có 3383/3384/3386   6.400.000

Nợ 334   17.900.000
    Có 112   17.900.000       (trả lương)</div></div>
<p>Thuế TNCN khấu trừ (nếu có): <span class="je" style="display:inline;padding:2px 6px">Nợ 334 / Có 3335</span>. Dùng <a href="#ke-khai-tncn">công cụ tính thuế TNCN trong chuyên mục Thuế TNCN</a> để ra số thuế từng người.</p>`,
q:[{q:'Tổng tỷ lệ bảo hiểm người lao động đóng là:',o:['8%','10,5%','21,5%'],c:1}]},
{id:'b4',m:'B',t:'Tài sản cố định và khấu hao',min:15,a:['sv','dl'],s:'Tiêu chuẩn ghi nhận TSCĐ, phương pháp đường thẳng và bút toán khấu hao.',b:`
<p>Tài sản được ghi nhận là TSCĐ khi: chắc chắn mang lại lợi ích kinh tế, thời gian sử dụng trên 1 năm và nguyên giá từ <b>30 triệu đồng</b> trở lên. Dưới mức này hạch toán vào công cụ dụng cụ và phân bổ.</p>
<div class="ex"><b>Mua máy tính chủ 120 triệu (chưa thuế), dùng 4 năm</b>
Khấu hao năm = 120.000.000 / 4 = 30.000.000; mỗi tháng 2.500.000.
<div class="je">Nợ 211    120.000.000
Nợ 1332     12.000.000
    Có 112   132.000.000

Hằng tháng:
Nợ 642    2.500.000
    Có 214   2.500.000</div></div>
<div class="note">Khung thời gian trích khấu hao từng nhóm tài sản do Bộ Tài chính quy định. Trích nhanh hơn khung thì phần vượt không được tính vào chi phí được trừ khi tính thuế TNDN.</div>`,
q:[{q:'Một chiếc máy in 18 triệu, dùng 3 năm. Hạch toán đúng là:',o:['Ghi tăng TSCĐ 211','Ghi công cụ dụng cụ và phân bổ','Ghi thẳng vào giá vốn'],c:1}]},
{id:'b5',m:'B',t:'Khóa sổ cuối kỳ và lập báo cáo',min:15,a:['sv','dl'],s:'Danh sách việc cần làm trước khi khóa sổ tháng, quý, năm.',b:`
<ol><li>Đối chiếu số dư tiền gửi với sổ phụ ngân hàng; kiểm kê quỹ tiền mặt.</li><li>Đối chiếu công nợ phải thu, phải trả.</li><li>Kiểm kê hàng tồn kho, tính giá xuất kho.</li><li>Trích khấu hao, phân bổ chi phí trả trước.</li><li>Tính lương, trích bảo hiểm.</li><li>Khấu trừ thuế GTGT: <span class="je" style="display:inline;padding:2px 6px">Nợ 33311 / Có 133</span></li><li>Kết chuyển doanh thu, chi phí sang 911, xác định lãi lỗ.</li><li>Tạm tính thuế TNDN: <span class="je" style="display:inline;padding:2px 6px">Nợ 8211 / Có 3334</span></li><li>Kết chuyển lợi nhuận sau thuế sang 421.</li><li>Lập bảng cân đối số phát sinh, kiểm tra cân đối rồi lập báo cáo.</li></ol>
<div class="note">Không sửa số liệu kỳ đã khóa và đã nộp báo cáo. Sai sót phát hiện sau thì điều chỉnh theo quy định và khai bổ sung tờ khai thuế nếu ảnh hưởng số thuế.</div>`,
q:[{q:'Bút toán khấu trừ thuế GTGT cuối kỳ là:',o:['Nợ 133 / Có 33311','Nợ 33311 / Có 133','Nợ 911 / Có 133'],c:1}]},
{id:'c1',m:'C',t:'Bức tranh thuế Việt Nam năm 2026',min:12,a:['moi','sv','cdn','dl'],s:'Các sắc thuế doanh nghiệp và hộ kinh doanh thường gặp, ai nộp, nộp khi nào.',b:`
<div class="scroll"><table class="stack"><thead><tr><th>Sắc thuế</th><th>Đánh vào</th><th>Mức phổ biến</th></tr></thead><tbody>
<tr><td>Thuế GTGT</td><td>Giá trị tăng thêm của hàng hóa, dịch vụ</td><td>0%, 5%, 10%; nhóm được giảm: 8% đến hết 31/12/2026 (NQ 204/2025/QH15), sau đó theo thuế suất hiện hành</td></tr>
<tr><td>Thuế TNDN</td><td>Lợi nhuận của doanh nghiệp</td><td>15% / 17% / 20% theo doanh thu năm trước</td></tr>
<tr><td>Thuế TNCN</td><td>Thu nhập của cá nhân</td><td>Lương: lũy tiến 5 bậc 5%–35%</td></tr>
<tr><td>Thuế tiêu thụ đặc biệt</td><td>Hàng hóa, dịch vụ đặc thù (rượu bia, thuốc lá, ô tô…)</td><td>Theo biểu riêng</td></tr>
<tr><td>Thuế xuất nhập khẩu, thuế nhà thầu</td><td>Hàng qua biên giới, nhà thầu nước ngoài</td><td>Theo biểu và tỷ lệ riêng</td></tr></tbody></table></div>
<p>Lệ phí môn bài chấm dứt thu từ 01/01/2026 theo Nghị quyết 198/2025/QH15. Từ 01/7/2026 việc khai, nộp thuế thực hiện theo Luật Quản lý thuế 108/2025/QH15, Nghị định 252/2026/NĐ-CP và Thông tư 89/2026/TT-BTC.</p>
<div class="note">Mức giảm thuế GTGT còn 8% theo Nghị quyết 204/2025/QH15 áp dụng đến hết 31/12/2026. Sau ngày này áp dụng theo thuế suất hiện hành tại thời điểm lập hóa đơn. Doanh nghiệp có tổng doanh thu năm từ 1 tỷ đồng trở xuống được miễn thuế TNDN từ 2026 (Nghị định 141/2026/NĐ-CP).</div>`,
q:[{q:'Doanh nghiệp có doanh thu năm trước 2,5 tỷ đồng (không thuộc diện loại trừ) áp dụng thuế suất TNDN:',o:['20%','17%','15%'],c:2}]},
{id:'c2',m:'C',t:'Thuế GTGT: tính và kê khai tờ khai 01/GTGT',min:25,a:['dl','sv'],s:'Phương pháp khấu trừ, các chỉ tiêu chính trên tờ khai và ví dụ một kỳ quý.',b:`
<div class="je">Thuế GTGT phải nộp = Thuế đầu ra − Thuế đầu vào được khấu trừ</div>
<h2>Chỉ tiêu cần chú ý trên 01/GTGT</h2>
<ul><li><b>[22]</b> Thuế còn được khấu trừ kỳ trước chuyển sang.</li><li><b>[23], [24], [25]</b> Hàng mua vào: giá trị, thuế, thuế được khấu trừ.</li><li><b>[26]–[33]</b> Hàng bán ra theo từng mức thuế suất.</li><li><b>[40]</b> Thuế phải nộp; <b>[43]</b> thuế còn được khấu trừ chuyển kỳ sau.</li></ul>
<div class="ex"><b>Quý 1: bán ra 1,2 tỷ thuế 10%; mua vào hợp lệ 800 triệu thuế 10%; kỳ trước còn 12 triệu</b>
Đầu ra 120 triệu − đầu vào 80 triệu − kỳ trước 12 triệu = <b>28 triệu</b> phải nộp, ghi chỉ tiêu [40]. Hạn nộp: ngày cuối cùng của tháng đầu quý sau (quý 1/2027: 30/04 trùng nghỉ lễ, lùi sang ngày làm việc tiếp theo).</div><p>Khai theo tháng là nguyên tắc; doanh nghiệp có doanh thu năm trước từ 50 tỷ đồng trở xuống được chọn khai theo quý (Điều 19 Thông tư 89/2026/TT-BTC).</p>
<h2>Các bước nộp</h2>
<ol><li>Lập tờ khai trên HTKK hoặc phần mềm kế toán, xuất file XML (hướng dẫn từng chỉ tiêu ở mục <a href="#ke-khai">Kê khai thuế</a>).</li><li>Đăng nhập thuedientu.gdt.gov.vn bằng chữ ký số, nộp tờ khai.</li><li>Kiểm tra thông báo chấp nhận tờ khai qua email.</li><li>Nộp tiền thuế, ghi đúng mã chương, tiểu mục.</li></ol>`,
q:[{q:'Thuế đầu ra 50 triệu, đầu vào được khấu trừ 65 triệu. Kết quả trên tờ khai:',o:['Nộp 15 triệu','Chỉ tiêu [43] còn được khấu trừ 15 triệu chuyển kỳ sau','Phải nộp 50 triệu'],c:1}]},
{id:'c3',m:'C',t:'Thuế TNCN từ tiền lương: tính, khấu trừ, quyết toán',min:25,a:['dl','sv','moi'],s:'Giảm trừ gia cảnh mới, biểu 5 bậc, ví dụ tính tay và nghĩa vụ quyết toán năm.',b:`
<div class="je">Thu nhập tính thuế = Tổng thu nhập − Thu nhập miễn thuế − Bảo hiểm bắt buộc − Giảm trừ gia cảnh</div>
<p>Từ kỳ tính thuế 2026: giảm trừ bản thân <b>15,5 triệu/tháng</b>, mỗi người phụ thuộc <b>6,2 triệu/tháng</b>.</p>
<div class="ex"><b>Lương 35 triệu, đóng BH trên 20 triệu, 1 người phụ thuộc</b>
Bảo hiểm 10,5% × 20 triệu = 2,1 triệu.<br>Thu nhập tính thuế = 35 − 2,1 − 15,5 − 6,2 = 11,2 triệu.<br>Thuế = 10 × 5% + 1,2 × 10% = 0,5 + 0,12 = <b>620.000đ/tháng</b>.</div>
<h2>Lao động thời vụ, không ký hợp đồng hoặc hợp đồng dưới 3 tháng</h2>
<p>Trả từ 2 triệu đồng/lần trở lên thì khấu trừ 10% trên tổng thu nhập, trừ khi cá nhân làm cam kết 08/CK-TNCN đủ điều kiện.</p>
<h2>Quyết toán</h2>
<ul><li>Từ 01/7/2026, tổ chức trả lương khai số thuế đã khấu trừ theo quý trên mẫu 05/KK-TNCN (Điều 22 Thông tư 89/2026/TT-BTC).</li><li>Tổ chức trả thu nhập quyết toán thay hoặc quyết toán trên mẫu 05/QTT-TNCN.</li><li>Cá nhân có nhiều nguồn thu nhập, phải nộp thêm hoặc muốn hoàn thì tự quyết toán (02/QTT-TNCN).</li></ul>`,
q:[{q:'Năm 2026, mức giảm trừ cho mỗi người phụ thuộc là:',o:['4,4 triệu/tháng','6,2 triệu/tháng','11 triệu/tháng'],c:1}]},
{id:'c4',m:'C',t:'Thuế TNDN: tạm nộp quý và quyết toán năm',min:25,a:['dl','cdn','sv'],s:'Thu nhập tính thuế, chi phí được trừ, thuế suất theo quy mô và mẫu 03/TNDN.',b:`
<div class="je">Thuế TNDN = (Doanh thu − Chi phí được trừ + Thu nhập khác − Lỗ được chuyển) × Thuế suất</div>
<h2>Thuế suất theo Luật 67/2025/QH15</h2>
<ul><li><b>Miễn thuế</b>: doanh nghiệp có tổng doanh thu năm từ 1 tỷ đồng trở xuống (Nghị định 141/2026/NĐ-CP, từ 01/01/2026), trừ trường hợp loại trừ.</li><li><b>15%</b>: tổng doanh thu năm trước liền kề không quá 3 tỷ đồng.</li><li><b>17%</b>: trên 3 tỷ đến 50 tỷ đồng.</li><li><b>20%</b>: còn lại. Mức 15%, 17% không áp dụng cho một số DN có quan hệ liên kết không đáp ứng điều kiện.</li></ul>
<h2>Chi phí được trừ</h2>
<p>Khoản chi thực tế phục vụ kinh doanh, có hóa đơn chứng từ hợp pháp, chi từ 5 triệu trở lên có chứng từ thanh toán không dùng tiền mặt. Các khoản như phạt vi phạm hành chính, chi không có chứng từ, khấu hao vượt khung… không được trừ.</p>
<div class="ex"><b>Doanh thu năm trước 2,8 tỷ; năm nay lợi nhuận kế toán 400 triệu, có 30 triệu tiền phạt chậm nộp</b>
Thu nhập tính thuế = 400 + 30 = 430 triệu → thuế 15% = <b>64,5 triệu</b>.</div>
<p>Tạm nộp hằng quý chậm nhất ngày cuối cùng của tháng đầu quý sau (Điều 24 Nghị định 252/2026/NĐ-CP), tổng 4 quý không thấp hơn 80% số thuế quyết toán; thiếu quá mức này phải nộp tiền chậm nộp phần chênh lệch. Quyết toán năm trên mẫu 03/TNDN kèm báo cáo tài chính, xem cách lập ở mục <a href="#ke-khai">Kê khai thuế</a>.</p>`,
q:[{q:'Tiền phạt vi phạm hành chính về thuế khi quyết toán TNDN:',o:['Được tính vào chi phí được trừ','Không được trừ, phải cộng lại vào thu nhập tính thuế','Được trừ nếu có biên lai'],c:1}]},
{id:'c5',m:'C',t:'Hóa đơn điện tử: lập, điều chỉnh, thay thế',min:15,a:['dl','cdn'],s:'Thời điểm lập hóa đơn, xử lý khi sai sót và những lỗi dễ bị phạt.',b:`
<h2>Thời điểm lập hóa đơn</h2>
<ul><li>Bán hàng: thời điểm chuyển giao quyền sở hữu hoặc quyền sử dụng, không phân biệt đã thu tiền hay chưa.</li><li>Cung cấp dịch vụ: thời điểm hoàn thành dịch vụ; thu tiền trước thì lập khi thu tiền.</li></ul>
<h2>Khi hóa đơn sai</h2>
<ul><li>Sai tên, địa chỉ người mua nhưng đúng mã số thuế: thông báo cho người mua, không phải lập lại.</li><li>Sai mã số thuế, số tiền, thuế suất, hàng hóa: lập hóa đơn điều chỉnh hoặc hóa đơn thay thế, ghi rõ thông tin hóa đơn bị sai.</li><li>Hóa đơn đã lập chưa gửi người mua: hủy và lập lại theo quy trình phần mềm.</li></ul>
<div class="note">Lập hóa đơn sai thời điểm là lỗi bị phạt phổ biến nhất. Cài lịch nhắc xuất hóa đơn ngay khi giao hàng hoặc nghiệm thu dịch vụ.</div>`,
q:[{q:'Hóa đơn ghi sai thuế suất so với quy định hiện hành, đã gửi cho khách. Xử lý:',o:['Bỏ qua','Lập hóa đơn điều chỉnh hoặc thay thế','Chỉ cần gọi điện báo khách'],c:1}]},
{id:'c6',m:'C',t:'Thuế hộ kinh doanh sau khi bỏ thuế khoán',min:20,a:['cdn','moi','dl'],s:'Ngưỡng doanh thu 1 tỷ đồng không phải nộp thuế, tỷ lệ thuế theo ngành và nghĩa vụ kê khai từ 2026.',b:`
<p>Từ <b>01/01/2026</b> hộ, cá nhân kinh doanh không còn nộp thuế khoán, không còn lệ phí môn bài; tự khai, tự tính, tự nộp theo doanh thu thực tế (Nghị quyết 198/2025/QH15, Nghị định 68/2026/NĐ-CP).</p>
<h2>Theo mức doanh thu năm</h2>
<ul><li><b>Từ 1 tỷ đồng trở xuống</b>: không phải nộp thuế GTGT và thuế TNCN (Nghị định 141/2026/NĐ-CP sửa đổi Nghị định 68/2026/NĐ-CP, áp dụng từ 01/01/2026). Vẫn ghi chép, thông báo doanh thu theo hướng dẫn.</li><li><b>Trên 1 tỷ đồng</b>: kê khai thuế GTGT và TNCN theo phương pháp áp dụng cho nhóm doanh thu của mình; bắt buộc dùng hóa đơn điện tử có mã hoặc khởi tạo từ máy tính tiền.</li></ul>
<p>Hộ đã kê khai, nộp thuế đầu năm 2026 theo ngưỡng cũ 500 triệu mà doanh thu cả năm không vượt 1 tỷ thì được bù trừ hoặc hoàn lại số đã nộp.</p>
<h2>Tỷ lệ % trên doanh thu theo ngành (tham khảo)</h2>
<div class="scroll"><table><thead><tr><th>Ngành</th><th>GTGT</th><th>TNCN</th></tr></thead><tbody>
<tr><td>Phân phối, cung cấp hàng hóa</td><td>1%</td><td>0,5%</td></tr><tr><td>Dịch vụ, xây dựng không bao thầu nguyên vật liệu</td><td>5%</td><td>2%</td></tr><tr><td>Sản xuất, vận tải, dịch vụ gắn với hàng hóa</td><td>3%</td><td>1,5%</td></tr><tr><td>Hoạt động kinh doanh khác</td><td>2%</td><td>1%</td></tr></tbody></table></div>
<div class="note">Cách xác định doanh thu tính thuế TNCN và lựa chọn tính theo thu nhập phụ thuộc nhóm doanh thu, theo Nghị định 68/2026/NĐ-CP đã được sửa đổi bởi Nghị định 141/2026/NĐ-CP. Xem hướng dẫn khai ở mục <a href="#ke-khai">Kê khai thuế</a>.</div>`,
q:[{q:'Hộ bán tạp hóa có doanh thu năm 2026 là 850 triệu đồng:',o:['Phải nộp thuế khoán như cũ','Không phải nộp thuế GTGT và TNCN','Nộp lệ phí môn bài 1 triệu'],c:1}]},
{id:'d1',m:'D',t:'5 con số chủ doanh nghiệp phải xem mỗi tháng',min:12,a:['cdn'],s:'Không cần thành kế toán; chỉ cần đọc đúng 5 chỉ số này để ra quyết định.',b:`
<ol><li><b>Tiền cuối kỳ và số tháng chi phí cố định nó trả được.</b> Dưới 2 tháng là báo động.</li><li><b>Biên lợi nhuận gộp</b> = (Doanh thu − Giá vốn) / Doanh thu. Giảm liên tục nghĩa là giá bán không theo kịp giá mua.</li><li><b>Số ngày thu tiền</b> = Phải thu / Doanh thu bình quân ngày. Tăng là khách đang chiếm vốn của bạn.</li><li><b>Số ngày tồn kho</b> = Hàng tồn / Giá vốn bình quân ngày.</li><li><b>Thuế phải nộp sắp tới</b>: GTGT, TNCN khấu trừ, tạm nộp TNDN. Để riêng một tài khoản, không tiêu vào tiền thuế.</li></ol>
<div class="ex"><b>Ví dụ</b>Doanh thu tháng 900 triệu, giá vốn 630 triệu → biên gộp 30%. Phải thu 540 triệu → khoảng 18 ngày doanh thu đang nằm ở khách hàng.</div>`,
q:[{q:'Doanh thu 1 tỷ, giá vốn 750 triệu. Biên lợi nhuận gộp là:',o:['25%','75%','33%'],c:0}]},
{id:'d2',m:'D',t:'Rủi ro thuế thường gặp và cách phòng',min:15,a:['cdn','dl'],s:'Những lỗi khiến doanh nghiệp bị truy thu, phạt khi cơ quan thuế kiểm tra.',b:`
<ul><li><b>Mua hóa đơn, nhận hóa đơn từ DN bỏ trốn</b>: bị loại thuế đầu vào và chi phí, có thể bị xử lý hình sự. Tra cứu tình trạng mã số thuế nhà cung cấp trước khi giao dịch lớn.</li><li><b>Thanh toán tiền mặt hóa đơn từ 5 triệu</b>: mất quyền khấu trừ thuế GTGT và chi phí TNDN.</li><li><b>Xuất hóa đơn chậm</b>: phạt hành chính và bị ấn định doanh thu.</li><li><b>Chi phí lương không có hợp đồng, bảng chấm công</b>: bị loại chi phí.</li><li><b>Chủ DN rút tiền công ty dùng việc riêng</b>: có thể bị coi là thu nhập chịu thuế hoặc chi không được trừ.</li><li><b>Nộp tờ khai, nộp tiền trễ</b>: phạt chậm nộp tờ khai và tiền chậm nộp 0,03%/ngày.</li></ul>
<div class="note">Một buổi rà soát hồ sơ trước kỳ quyết toán thường rẻ hơn nhiều so với số tiền truy thu sau thanh tra. <a href="#lien-he">Đăng ký rà soát</a>.</div>`,
q:[{q:'Tiền chậm nộp thuế được tính theo mức:',o:['0,03%/ngày trên số tiền chậm nộp','1%/tháng','Cố định 2 triệu/lần'],c:0}]},
];
const PATH={moi:['a1','a2','a3','a4','a5','c1','c3','c6'],sv:['a1','a2','a3','a4','b1','b2','b3','b4','b5','a5','c1','c2','c3','c4'],cdn:['a1','a5','d1','c1','b1','c4','c5','c6','d2','b3'],dl:['a3','b2','b3','c1','c2','c3','c4','c5','b5','d2']};
const GOV={"255/2026/NĐ-CP": "https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-255-2026-nd-cp-469992/66899.htm", "132/2020/NĐ-CP": "https://vanban.chinhphu.vn/?pageid=27160&docid=201522", "20/2025/NĐ-CP": "https://vanban.chinhphu.vn/?pageid=27160&docid=212716", "340/2025/NĐ-CP": "https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-340-2025-nd-cp-468081.htm", "436/2026/NĐ-CP": "https://vanban.chinhphu.vn/?pageid=27160&docid=220546", "123/2026/VBHN-NĐ-NHNN": "https://congbao.chinhphu.vn/van-ban/van-ban-hop-nhat-so-123-2026-vbhn-nd-nhnn-472225.htm", "88/2015/QH13": "https://vanban.chinhphu.vn/?pageid=27160&docid=183198", "99/2025/TT-BTC": "https://congbao.chinhphu.vn/cong-bao/cong-bao-so-1565-1566-ngay-16-11-2025-46530.htm", "133/2016/TT-BTC": "https://vanban.chinhphu.vn/?pageid=27160&docid=186679", "108/2025/QH15": "https://vanban.chinhphu.vn/?pageid=27160&docid=216541", "252/2026/NĐ-CP": "https://vanban.chinhphu.vn/?pageid=27160&docid=218690", "89/2026/TT-BTC": "https://vanban.chinhphu.vn/?pageid=27160&docid=218974", "90/2026/TT-BTC": "https://vanban.chinhphu.vn/?pageid=27160&docid=218839", "38/2019/QH14": "https://vanban.chinhphu.vn/?pageid=27160&docid=197312", "48/2024/QH15": "https://vanban.chinhphu.vn/?pageid=27160&docid=212476", "149/2025/QH15": "https://vanban.chinhphu.vn/?pageid=27160&docid=216588", "181/2025/NĐ-CP": "https://vanban.chinhphu.vn/?pageid=27160&docid=214336", "204/2025/QH15": "https://vanban.chinhphu.vn/?pageid=27160&docid=214209", "67/2025/QH15": "https://vanban.chinhphu.vn/?pageid=27160&docid=214607", "320/2025/NĐ-CP": "https://congbao.chinhphu.vn/cong-bao/cong-bao-so-1737-1738-ngay-28-12-2025-46840.htm", "09/2026/QH16": "https://vanban.chinhphu.vn/?pageid=27160&docid=218095", "109/2025/QH15": "https://vanban.chinhphu.vn/?pageid=27160&docid=216495", "110/2025/UBTVQH15": "https://vanban.chinhphu.vn/?pageid=27160&docid=215927", "198/2025/QH15": "https://vanban.chinhphu.vn/?pageid=27160&docid=213695", "68/2026/NĐ-CP": "https://vanban.chinhphu.vn/?pageid=27160&docid=217111", "141/2026/NĐ-CP": "https://vanban.chinhphu.vn/?pageid=27160&docid=217960", "123/2020/NĐ-CP": "https://vanban.chinhphu.vn/?pageid=27160&docid=201365", "70/2025/NĐ-CP": "https://vanban.chinhphu.vn/?pageid=27160&docid=213179", "52/2024/NĐ-CP": "https://vanban.chinhphu.vn/?pageid=27160&docid=210262", "58/2026/TT-BTC": "https://congbao.chinhphu.vn/van-ban/thong-tu-so-58-2026-tt-btc-469663.htm", "71/2024/TT-BTC": "https://congbao.chinhphu.vn/van-ban/thong-tu-so-71-2024-tt-btc-42903/52105.htm", "149/2001/QĐ-BTC": "https://vanban.chinhphu.vn/?pageid=27160&docid=10302", "165/2002/QĐ-BTC": "https://vanban.chinhphu.vn/?pageid=27160&docid=11581", "234/2003/QĐ-BTC": "https://thuvienphapluat.vn/van-ban/Ke-toan-Kiem-toan/Quyet-dinh-234-2003-QD-BTC-cong-bo-sau-06-Chuan-muc-ke-toan-Viet-Nam-dot-3-53084.aspx", "12/2005/QĐ-BTC": "https://luatvietnam.vn/tai-chinh/quyet-dinh-12-2005-qd-btc-bo-tai-chinh-16972-d1.html", "100/2005/QĐ-BTC": "https://thuvienphapluat.vn/van-ban/Ke-toan-Kiem-toan/Quyet-dinh-100-2005-QD-BTC-bon-04-chuan-muc-ke-toan-Viet-Nam-dot-5-8555.aspx"};
const VB=q=>GOV[q]||('https://vbpl.vn/tw/Pages/vbpq-timkiem.aspx?Keyword='+encodeURIComponent(q));
const LAWG=[
{id:'ke-toan',n:'Kế toán',c:'#34466e',new:['Từ 01/01/2026 doanh nghiệp áp dụng chế độ kế toán theo Thông tư 99/2025/TT-BTC thay Thông tư 200/2014/TT-BTC.','Từ 01/7/2026 doanh nghiệp siêu nhỏ áp dụng Thông tư 58/2026/TT-BTC thay Thông tư 132/2018/TT-BTC, cho năm tài chính bắt đầu từ hoặc sau ngày này.','Hợp tác xã, liên hiệp hợp tác xã áp dụng Thông tư 71/2024/TT-BTC cho năm tài chính bắt đầu từ hoặc sau 01/01/2025.'],
 docs:[
 {no:'88/2015/QH13',n:'Luật Kế toán',hl:'01/01/2017',st:'on',stt:'Còn hiệu lực, đã được sửa đổi, bổ sung',p:'Chứng từ, sổ kế toán, báo cáo tài chính, kiểm tra và lưu trữ tài liệu kế toán, kinh doanh dịch vụ kế toán.'},
 {no:'99/2025/TT-BTC',n:'Thông tư hướng dẫn chế độ kế toán doanh nghiệp',hl:'01/01/2026',st:'on',stt:'Còn hiệu lực',p:'Hệ thống tài khoản, chứng từ, sổ và mẫu báo cáo tài chính; thay Thông tư 200/2014/TT-BTC.'},
 {no:'133/2016/TT-BTC',n:'Thông tư hướng dẫn chế độ kế toán doanh nghiệp nhỏ và vừa',hl:'01/01/2017',st:'tmp',stt:'Đối chiếu văn bản thay thế trước khi áp dụng',p:'Chế độ kế toán rút gọn cho doanh nghiệp nhỏ và vừa.'},
 {no:'58/2026/TT-BTC',n:'Thông tư hướng dẫn chế độ kế toán cho doanh nghiệp siêu nhỏ',hl:'01/07/2026',st:'on',stt:'Còn hiệu lực, thay Thông tư 132/2018/TT-BTC',p:'Sổ kế toán chia theo cách nộp thuế GTGT, TNDN (Điều 5 đến Điều 8); không bắt buộc có kế toán trưởng, được bố trí người thân hoặc thuê dịch vụ làm kế toán (Điều 3); được chọn chế độ của doanh nghiệp nhỏ và vừa (Điều 4). Hộ kinh doanh có thể chọn áp dụng (Điều 2).'},
 {no:'71/2024/TT-BTC',n:'Thông tư hướng dẫn chế độ kế toán hợp tác xã, liên hiệp hợp tác xã',hl:'07/10/2024',st:'on',stt:'Còn hiệu lực, thay Thông tư 24/2017/TT-BTC',p:'Tài khoản kế toán, chứng từ, sổ kế toán và báo cáo tài chính của hợp tác xã. Áp dụng cho năm tài chính bắt đầu từ hoặc sau 01/01/2025.'}]},
{id:'chuan-muc',n:'Chuẩn mực kế toán Việt Nam',c:'#7b3fd1',new:['Có 26 chuẩn mực kế toán Việt Nam (VAS), ban hành thành 5 đợt từ năm 2001 đến năm 2005.','Chuẩn mực nêu nguyên tắc ghi nhận và trình bày. Cách dùng tài khoản, sổ và mẫu báo cáo xem ở chế độ kế toán doanh nghiệp đang áp dụng.','Bộ Tài chính đang xây dựng bộ chuẩn mực báo cáo tài chính Việt Nam mới (VFRS); 26 chuẩn mực này vẫn dùng đến khi có văn bản thay thế.'],
 docs:[
 {no:'149/2001/QĐ-BTC',n:'Ban hành 04 chuẩn mực kế toán Việt Nam (đợt 1)',bh:'31/12/2001',st:'on',stt:'Đang áp dụng',p:'',cm:[["02", "Hàng tồn kho"], ["03", "Tài sản cố định hữu hình"], ["04", "Tài sản cố định vô hình"], ["14", "Doanh thu và thu nhập khác"]]},
 {no:'165/2002/QĐ-BTC',n:'Ban hành 06 chuẩn mực kế toán Việt Nam (đợt 2)',bh:'31/12/2002',st:'on',stt:'Đang áp dụng',p:'',cm:[["01", "Chuẩn mực chung"], ["06", "Thuê tài sản"], ["10", "Ảnh hưởng của việc thay đổi tỷ giá hối đoái"], ["15", "Hợp đồng xây dựng"], ["16", "Chi phí đi vay"], ["24", "Báo cáo lưu chuyển tiền tệ"]]},
 {no:'234/2003/QĐ-BTC',n:'Ban hành 06 chuẩn mực kế toán Việt Nam (đợt 3)',bh:'30/12/2003',st:'on',stt:'Đang áp dụng',p:'',cm:[["05", "Bất động sản đầu tư"], ["07", "Kế toán các khoản đầu tư vào công ty liên kết"], ["08", "Thông tin tài chính về những khoản vốn góp liên doanh"], ["21", "Trình bày báo cáo tài chính"], ["25", "Báo cáo tài chính hợp nhất và kế toán khoản đầu tư vào công ty con"], ["26", "Thông tin về các bên liên quan"]]},
 {no:'12/2005/QĐ-BTC',n:'Ban hành 06 chuẩn mực kế toán Việt Nam (đợt 4)',bh:'15/02/2005',st:'on',stt:'Đang áp dụng',p:'',cm:[["17", "Thuế thu nhập doanh nghiệp"], ["22", "Trình bày bổ sung báo cáo tài chính của các ngân hàng và tổ chức tài chính tương tự"], ["23", "Các sự kiện phát sinh sau ngày kết thúc kỳ kế toán năm"], ["27", "Báo cáo tài chính giữa niên độ"], ["28", "Báo cáo bộ phận"], ["29", "Thay đổi chính sách kế toán, ước tính kế toán và các sai sót"]]},
 {no:'100/2005/QĐ-BTC',n:'Ban hành 04 chuẩn mực kế toán Việt Nam (đợt 5)',bh:'28/12/2005',st:'on',stt:'Đang áp dụng',p:'',cm:[["11", "Hợp nhất kinh doanh"], ["18", "Các khoản dự phòng, tài sản và nợ tiềm tàng"], ["19", "Hợp đồng bảo hiểm"], ["30", "Lãi trên cổ phiếu"]]}]},
{id:'quan-ly-thue',n:'Quản lý thuế – khai, nộp thuế',c:'#0d2c86',new:['Luật Quản lý thuế 108/2025/QH15 có hiệu lực từ 01/7/2026, thay Luật 38/2019/QH14.','Từ kỳ tính thuế tháng 7/2026, tờ khai dùng mẫu theo Thông tư 89/2026/TT-BTC thay Thông tư 80/2021/TT-BTC.','Tạm nộp thuế TNDN quý chậm nhất ngày cuối cùng của tháng đầu quý sau; 4 quý không thấp hơn 80% số quyết toán.'],
 docs:[
 {no:'108/2025/QH15',n:'Luật Quản lý thuế',hl:'01/07/2026',st:'on',stt:'Còn hiệu lực; Điều 13 và hóa đơn điện tử của hộ kinh doanh áp dụng từ 01/01/2026',p:'Đăng ký thuế, khai thuế, nộp thuế, hoàn, miễn, giảm thuế, quản lý rủi ro. Được sửa đổi một số điều bởi Luật 15/2026/QH16 (áp dụng từ 01/3/2027).'},
 {no:'252/2026/NĐ-CP',n:'Nghị định quy định chi tiết Luật Quản lý thuế',hl:'01/07/2026',st:'on',stt:'Còn hiệu lực',p:'Kỳ tính thuế, thời hạn nộp hồ sơ khai thuế (Điều 10), tạm nộp thuế TNDN (Điều 24), ngày hết hạn trùng ngày nghỉ; thay Nghị định 126/2020/NĐ-CP.'},
 {no:'89/2026/TT-BTC',n:'Thông tư hướng dẫn Luật Quản lý thuế và Nghị định 252/2026/NĐ-CP',hl:'01/07/2026',st:'on',stt:'Còn hiệu lực',p:'Danh mục và mẫu hồ sơ khai thuế (Phụ lục I), khai thuế GTGT theo tháng hoặc quý (Điều 19), khai thuế TNCN khấu trừ theo quý (Điều 22), khai bổ sung 01/KHBS; thay Thông tư 80/2021/TT-BTC.'},
 {no:'90/2026/TT-BTC',n:'Thông tư về đăng ký thuế',hl:'01/07/2026',st:'on',stt:'Còn hiệu lực',p:'Mẫu tờ khai đăng ký thuế, đăng ký người phụ thuộc, mã số thuế.'},
 {no:'38/2019/QH14',n:'Luật Quản lý thuế (cũ)',hl:'01/07/2020',st:'off',stt:'Hết hiệu lực từ 01/7/2026',p:'Chỉ dùng khi xử lý hồ sơ của kỳ trước 01/7/2026.'}]},
{id:'gtgt',n:'Thuế giá trị gia tăng',c:'#1747d1',new:['Mức giảm thuế GTGT còn 8% theo Nghị quyết 204/2025/QH15 áp dụng đến hết 31/12/2026. Sau ngày này áp dụng theo thuế suất hiện hành.','Doanh nghiệp có doanh thu năm trước từ 50 tỷ đồng trở xuống được chọn khai thuế GTGT theo quý.'],
 docs:[
 {no:'48/2024/QH15',n:'Luật Thuế giá trị gia tăng',hl:'01/07/2025',st:'on',stt:'Còn hiệu lực, đã được sửa đổi, bổ sung',p:'Đối tượng chịu thuế, thuế suất 0%, 5%, 10%, điều kiện khấu trừ, hoàn thuế.'},
 {no:'149/2025/QH15',n:'Luật sửa đổi, bổ sung một số điều của Luật Thuế giá trị gia tăng',hl:'01/01/2026',st:'on',stt:'Còn hiệu lực',p:'Nâng ngưỡng doanh thu không chịu thuế của hộ, cá nhân kinh doanh; bãi bỏ một điều kiện hoàn thuế GTGT.'},
 {no:'181/2025/NĐ-CP',n:'Nghị định hướng dẫn Luật Thuế giá trị gia tăng',hl:'01/07/2025',st:'on',stt:'Còn hiệu lực',p:'Hướng dẫn chi tiết thuế suất, khấu trừ (chứng từ thanh toán không dùng tiền mặt), hoàn thuế.'},
 {no:'204/2025/QH15',n:'Nghị quyết về giảm thuế giá trị gia tăng',hl:'01/07/2025 – 31/12/2026',st:'off',stt:'Hết hiệu lực sau 31/12/2026',p:'Giảm 2% thuế suất (còn 8%) cho nhóm hàng hóa, dịch vụ chịu thuế 10%, trừ một số nhóm loại trừ.'}]},
{id:'tndn',n:'Thuế thu nhập doanh nghiệp',c:'#e5383b',new:['Thuế suất 15% (doanh thu năm trước đến 3 tỷ), 17% (trên 3 đến 50 tỷ), 20% (còn lại).','Doanh nghiệp có tổng doanh thu năm từ 1 tỷ đồng trở xuống được miễn thuế TNDN từ 01/01/2026 (Nghị định 141/2026/NĐ-CP), trừ trường hợp loại trừ.'],
 docs:[
 {no:'67/2025/QH15',n:'Luật Thuế thu nhập doanh nghiệp',hl:'01/10/2025 (áp dụng từ kỳ tính thuế 2025)',st:'on',stt:'Còn hiệu lực, đã được sửa đổi, bổ sung',p:'Thu nhập chịu thuế, chi phí được trừ, thuế suất 15%, 17%, 20%, ưu đãi thuế.'},
 {no:'320/2025/NĐ-CP',n:'Nghị định hướng dẫn Luật Thuế thu nhập doanh nghiệp',hl:'15/12/2025',st:'on',stt:'Còn hiệu lực, đã được sửa đổi bởi NĐ 141/2026/NĐ-CP',p:'Chi tiết chi phí được trừ, thu nhập miễn thuế, cách xác định doanh thu để áp dụng thuế suất.'},
 {no:'09/2026/QH16',n:'Luật sửa đổi Luật Thuế TNCN, GTGT, TNDN và TTĐB',hl:'24/04/2026 (phần TNCN, GTGT, TNDN áp dụng từ 01/01/2026)',st:'on',stt:'Còn hiệu lực',p:'Giao Chính phủ quy định ngưỡng doanh thu không phải nộp thuế; điều chỉnh một số quy định thuế tiêu thụ đặc biệt.'}]},
{id:'gdlk',n:'Giao dịch liên kết',c:'#f26b1d',bai:['giao-dich-lien-ket.html','Đọc bài: Giao dịch liên kết, chủ doanh nghiệp cần biết gì?'],new:['Nghị định 255/2026/NĐ-CP thay Nghị định 132/2020 và 20/2025 từ 01/7/2026, áp dụng từ kỳ tính thuế TNDN năm 2026.','Công ty vay, mượn từ 10% vốn góp của chủ sở hữu với người điều hành, kiểm soát hoặc người thân của họ là có quan hệ liên kết, kể cả mượn không lãi (Điều 5 khoản 2 điểm l).','Chi phí lãi vay thuần được trừ tối đa 30% của tổng lợi nhuận thuần, lãi vay thuần và khấu hao; phần vượt chuyển sang kỳ sau, không quá 5 năm (Điều 16 khoản 3).','Doanh thu dưới 50 tỷ đồng và tổng giao dịch liên kết dưới 30 tỷ đồng trong kỳ được miễn lập hồ sơ xác định giá nhưng vẫn phải khai Phụ lục I (Điều 20 khoản 2).'],
 docs:[
 {no:'255/2026/NĐ-CP',n:'Nghị định quy định về quản lý thuế đối với các giao dịch liên kết của những doanh nghiệp có quan hệ liên kết',hl:'01/07/2026 (áp dụng từ kỳ tính thuế TNDN năm 2026)',st:'on',stt:'Còn hiệu lực',p:'Các bên có quan hệ liên kết (Điều 5), chi phí được trừ và khống chế lãi vay (Điều 16), kê khai và hồ sơ (Điều 18), trường hợp miễn (Điều 20).'},
 {no:'20/2025/NĐ-CP',n:'Nghị định sửa đổi, bổ sung Nghị định 132/2020/NĐ-CP',hl:'27/03/2025',st:'off',stt:'Hết hiệu lực từ 01/7/2026',p:'Trường hợp đang được chuyển tiếp theo Điều 3 vẫn được áp dụng cho thời gian còn lại.'},
 {no:'132/2020/NĐ-CP',n:'Nghị định quy định về quản lý thuế đối với doanh nghiệp có giao dịch liên kết',hl:'20/12/2020',st:'off',stt:'Hết hiệu lực từ 01/7/2026',p:'Dùng khi xử lý hồ sơ của kỳ tính thuế 2025 trở về trước.'}]},
{id:'tncn',n:'Thuế thu nhập cá nhân',c:'#c2185b',new:['Giảm trừ bản thân 15,5 triệu/tháng, người phụ thuộc 6,2 triệu/tháng từ kỳ tính thuế 2026.','Biểu thuế lũy tiến 5 bậc: 5%, 10%, 20%, 30%, 35%.','Từ 01/7/2026 tổ chức trả lương khai thuế TNCN đã khấu trừ theo quý (05/KK-TNCN).'],
 docs:[
 {no:'109/2025/QH15',n:'Luật Thuế thu nhập cá nhân',hl:'01/07/2026 (thu nhập từ kinh doanh, tiền lương của cá nhân cư trú áp dụng từ kỳ tính thuế 2026)',st:'on',stt:'Còn hiệu lực, đã được sửa đổi bởi Luật 09/2026/QH16',p:'Người nộp thuế, cá nhân cư trú, thu nhập chịu thuế, miễn thuế, biểu thuế lũy tiến 5 bậc.'},
 {no:'110/2025/UBTVQH15',n:'Nghị quyết điều chỉnh mức giảm trừ gia cảnh',hl:'01/01/2026 (áp dụng từ kỳ tính thuế 2026)',st:'on',stt:'Còn hiệu lực',p:'Giảm trừ bản thân 15,5 triệu đồng/tháng, mỗi người phụ thuộc 6,2 triệu đồng/tháng.'}]},
{id:'hkd',n:'Hộ kinh doanh, cá nhân kinh doanh',c:'#0f9d8a',new:['Từ 01/01/2026 bỏ thuế khoán, chấm dứt thu lệ phí môn bài; hộ, cá nhân kinh doanh tự khai, tự nộp.','Doanh thu năm từ 1 tỷ đồng trở xuống không phải nộp thuế GTGT và thuế TNCN (Nghị định 141/2026/NĐ-CP, áp dụng từ 01/01/2026).','Hộ, cá nhân kinh doanh có doanh thu trên 1 tỷ đồng phải dùng hóa đơn điện tử có mã hoặc khởi tạo từ máy tính tiền.'],
 docs:[
 {no:'198/2025/QH15',n:'Nghị quyết về cơ chế, chính sách đặc biệt phát triển kinh tế tư nhân',hl:'17/05/2025',st:'on',stt:'Còn hiệu lực',p:'Bỏ phương pháp khoán thuế và chấm dứt thu lệ phí môn bài từ 01/01/2026.'},
 {no:'68/2026/NĐ-CP',n:'Nghị định về chính sách thuế và quản lý thuế đối với hộ, cá nhân kinh doanh',hl:'05/03/2026',st:'on',stt:'Còn hiệu lực, đã được sửa đổi bởi NĐ 141/2026/NĐ-CP',p:'Doanh thu tính thuế, tỷ lệ thuế, kỳ khai, sổ sách và hóa đơn của hộ, cá nhân kinh doanh.'},
 {no:'141/2026/NĐ-CP',n:'Nghị định sửa đổi Nghị định 68/2026/NĐ-CP và Nghị định 320/2025/NĐ-CP',hl:'01/01/2026',st:'on',stt:'Còn hiệu lực',p:'Nâng ngưỡng không phải nộp thuế từ 500 triệu lên 1 tỷ đồng/năm; miễn thuế TNDN cho doanh nghiệp doanh thu năm đến 1 tỷ đồng.'}]},
{id:'thanh-toan',n:'Thanh toán không dùng tiền mặt',c:'#785008',new:['Từ 01/3/2027 cấm cả hành vi chấp nhận phương tiện thanh toán không hợp pháp.','Từ 01/3/2027 tài khoản không giao dịch từ 3 năm có thể bị đóng nếu hồ sơ hết hạn hoặc chưa đối chiếu sinh trắc học.'],
 docs:[
 {no:'52/2024/NĐ-CP',n:'Nghị định về thanh toán không dùng tiền mặt',hl:'01/07/2024',st:'on',stt:'Còn hiệu lực, được sửa đổi từ 01/3/2027',p:'Mở, sử dụng, phong tỏa, đóng tài khoản thanh toán; hành vi bị cấm; dịch vụ thanh toán và trung gian thanh toán.'},
 {no:'436/2026/NĐ-CP',n:'Nghị định sửa đổi, bổ sung Nghị định 52/2024/NĐ-CP',hl:'01/03/2027',st:'tmp',stt:'Đã ban hành, chưa có hiệu lực',p:'Đóng tài khoản lâu không giao dịch, phương tiện thanh toán không hợp pháp, thanh toán của khách nước ngoài tại Việt Nam.'},
 {no:'123/2026/VBHN-NĐ-NHNN',n:'Văn bản hợp nhất Nghị định quy định về thanh toán không dùng tiền mặt',hl:'Phần sửa đổi từ 01/03/2027',st:'on',stt:'Văn bản hợp nhất, ký ngày 18/12/2026',p:'Hợp nhất Nghị định 52/2024/NĐ-CP và Nghị định 436/2026/NĐ-CP. Ngân hàng Nhà nước ban hành, đăng Công báo số 652-VBHN ngày 22/12/2026.'},
 {no:'340/2025/NĐ-CP',n:'Nghị định xử phạt vi phạm hành chính trong lĩnh vực tiền tệ và ngân hàng',hl:'09/02/2026',st:'on',stt:'Còn hiệu lực',p:'Điều 30: mức phạt về hoạt động thanh toán, gồm thuê, mượn tài khoản và phương tiện thanh toán không hợp pháp.'}]},
{id:'hoa-don',n:'Hóa đơn, chứng từ',c:'#f26b1d',new:['Lập hóa đơn đúng thời điểm, xử lý sai sót bằng hóa đơn điều chỉnh hoặc thay thế.'],
 docs:[
 {no:'123/2020/NĐ-CP',n:'Nghị định quy định về hóa đơn, chứng từ',hl:'01/07/2022',st:'on',stt:'Còn hiệu lực, đã được sửa đổi bởi NĐ 70/2025/NĐ-CP',p:'Loại hóa đơn, thời điểm lập, nội dung hóa đơn, xử lý hóa đơn sai sót, chứng từ khấu trừ thuế TNCN.'},
 {no:'70/2025/NĐ-CP',n:'Nghị định sửa đổi, bổ sung Nghị định 123/2020/NĐ-CP',hl:'01/06/2025',st:'on',stt:'Còn hiệu lực',p:'Bổ sung hóa đơn thương mại điện tử, sửa đổi quy định về hóa đơn khởi tạo từ máy tính tiền và xử lý sai sót.'}]}];
L.push(
{id:'e1',m:'A',t:'Bài tập định khoản có lời giải: 8 nghiệp vụ một tháng',min:25,a:['sv','moi','dl'],s:'Tự định khoản trước, bấm xem lời giải sau. Bộ bài sát thực tế doanh nghiệp thương mại nhỏ.',b:`
<p>Công ty TNHH Minh Long (ví dụ minh họa) kinh doanh thương mại, kê khai thuế GTGT theo phương pháp khấu trừ, hạch toán hàng tồn kho theo kê khai thường xuyên. Trong tháng 3 có các nghiệp vụ sau. Hãy tự định khoản trước khi mở lời giải.</p>
<ol>
<li>Chủ sở hữu góp vốn 300 triệu đồng bằng chuyển khoản.<details class="ans"><summary>Xem lời giải</summary><div class="je">Nợ 112    300.000.000
    Có 4111   300.000.000</div></details></li>
<li>Mua hàng hóa nhập kho giá chưa thuế 40 triệu, thuế GTGT 10%, chưa trả tiền người bán.<details class="ans"><summary>Xem lời giải</summary><div class="je">Nợ 156     40.000.000
Nợ 1331     4.000.000
    Có 331    44.000.000</div></details></li>
<li>Chuyển khoản trả hết nợ cho người bán ở nghiệp vụ 2.<details class="ans"><summary>Xem lời giải</summary><div class="je">Nợ 331     44.000.000
    Có 112    44.000.000</div>Thanh toán qua ngân hàng nên thuế đầu vào 4 triệu đủ điều kiện khấu trừ.</details></li>
<li>Xuất bán 60% lô hàng trên, giá bán chưa thuế 36 triệu, thuế GTGT 10%, khách chưa thanh toán.<details class="ans"><summary>Xem lời giải</summary><div class="je">Nợ 131     39.600.000
    Có 511    36.000.000
    Có 33311   3.600.000

Nợ 632     24.000.000   (60% × 40 triệu)
    Có 156    24.000.000</div></details></li>
<li>Mua máy tính xách tay dùng cho văn phòng, giá chưa thuế 32 triệu, thuế 10%, chuyển khoản.<details class="ans"><summary>Xem lời giải</summary><div class="je">Nợ 211     32.000.000
Nợ 1332     3.200.000
    Có 112    35.200.000</div>Nguyên giá từ 30 triệu, dùng trên 1 năm nên ghi nhận là TSCĐ.</details></li>
<li>Tiền điện văn phòng 2,2 triệu đã gồm thuế GTGT 10%, chuyển khoản.<details class="ans"><summary>Xem lời giải</summary><div class="je">Nợ 642      2.000.000
Nợ 1331       200.000
    Có 112     2.200.000</div></details></li>
<li>Tính lương phải trả nhân viên văn phòng 15 triệu.<details class="ans"><summary>Xem lời giải</summary><div class="je">Nợ 642     15.000.000
    Có 334    15.000.000</div></details></li>
<li>Khách hàng ở nghiệp vụ 4 chuyển khoản trả đủ tiền.<details class="ans"><summary>Xem lời giải</summary><div class="je">Nợ 112     39.600.000
    Có 131    39.600.000</div></details></li>
</ol>
<div class="ex"><b>Câu hỏi mở rộng</b>Cuối tháng, thuế GTGT phải nộp là bao nhiêu? <details class="ans"><summary>Xem đáp án</summary>Đầu ra 3,6 triệu − đầu vào (4 + 3,2 + 0,2) = 7,4 triệu → không phải nộp, còn 3,8 triệu được khấu trừ chuyển kỳ sau.</details></div>`,
q:[{q:'Ở nghiệp vụ 4, giá vốn hàng bán được ghi nhận là:',o:['36.000.000','24.000.000','39.600.000'],c:1}]},
{id:'e2',m:'A',t:'Viết CV và trả lời phỏng vấn vị trí kế toán',min:15,a:['sv','moi'],s:'Bố cục CV kế toán, kỹ năng nên ghi, và các câu hỏi phỏng vấn hay gặp kèm gợi ý trả lời.',b:`
<h2>CV kế toán gọn trong 1 trang</h2>
<ol><li><b>Mục tiêu</b>: 1–2 câu, nêu vị trí và loại hình doanh nghiệp muốn làm.</li><li><b>Học vấn</b>: chuyên ngành, điểm trung bình nếu tốt, khóa học ngắn hạn liên quan.</li><li><b>Kinh nghiệm, thực tập</b>: ghi việc cụ thể bằng động từ: lập phiếu thu chi, đối chiếu công nợ, nhập chứng từ trên MISA.</li><li><b>Kỹ năng</b>: Excel (SUMIFS, VLOOKUP, Pivot), phần mềm kế toán, HTKK, hóa đơn điện tử.</li><li><b>Chứng chỉ</b>: tin học, ngoại ngữ, chứng chỉ kế toán nếu có.</li></ol>
<h2>Câu hỏi phỏng vấn hay gặp</h2>
<details class="ans"><summary>Thuế GTGT đầu vào được khấu trừ cần điều kiện gì?</summary>Có hóa đơn hợp pháp; hàng mua từ 5 triệu trở lên có chứng từ thanh toán không dùng tiền mặt; dùng cho hoạt động chịu thuế.</details>
<details class="ans"><summary>Cuối kỳ cần làm những bút toán nào?</summary>Khấu trừ thuế GTGT, trích khấu hao, phân bổ chi phí, kết chuyển doanh thu chi phí sang 911, tạm tính thuế TNDN, kết chuyển lãi lỗ sang 421.</details>
<details class="ans"><summary>Hạn nộp tờ khai thuế GTGT theo quý là khi nào?</summary>Ngày cuối cùng của tháng đầu tiên của quý tiếp theo.</details>
<details class="ans"><summary>Bạn xử lý thế nào khi số dư tiền gửi trên sổ lệch sổ phụ ngân hàng?</summary>Đối chiếu từng giao dịch, tìm khoản chưa ghi sổ hoặc ghi sai (phí ngân hàng, lãi tiền gửi, nhầm số tiền), điều chỉnh có chứng từ, không tự ý cân số.</details>
<div class="note">Mang theo một bộ bài tập đã tự làm (ví dụ bài tập định khoản trên trang này) để chứng minh khả năng thực hành.</div>`,q:[]},
{id:'e3',m:'A',t:'Bố cục báo cáo thực tập kế toán',min:12,a:['sv'],s:'Ba chương chuẩn, nên chọn đề tài nào, cách xin số liệu và những lỗi khiến báo cáo bị trả lại.',b:`
<h2>Bố cục ba chương</h2>
<ol><li><b>Chương 1 – Tổng quan doanh nghiệp</b>: lịch sử, ngành nghề, bộ máy quản lý, bộ máy kế toán, chế độ kế toán áp dụng (Thông tư 99 hay 133), hình thức ghi sổ, phần mềm.</li><li><b>Chương 2 – Thực trạng phần hành</b>: quy trình chứng từ, tài khoản sử dụng, ví dụ nghiệp vụ có số liệu, trích sổ sách.</li><li><b>Chương 3 – Nhận xét và kiến nghị</b>: ưu điểm, tồn tại, đề xuất cụ thể, khả thi.</li></ol>
<h2>Chọn đề tài dễ có số liệu</h2>
<ul><li>Kế toán vốn bằng tiền</li><li>Kế toán bán hàng và xác định kết quả kinh doanh</li><li>Kế toán tiền lương và các khoản trích theo lương</li><li>Kế toán thuế GTGT</li></ul>
<div class="note">Lưu ý từ năm 2026: doanh nghiệp đã chuyển từ Thông tư 200 sang Thông tư 99. Đừng chép báo cáo cũ còn ghi Thông tư 200 cho số liệu năm 2026.</div>`,q:[]},
{id:'f1',m:'C',t:'Đăng ký người phụ thuộc để giảm trừ gia cảnh',min:12,a:['dl','moi'],s:'Ai được đăng ký, mức giảm trừ 6,2 triệu/tháng, mẫu tờ khai và nộp qua đâu.',b:`
<p>Từ kỳ tính thuế 2026, mỗi người phụ thuộc được giảm trừ <b>6,2 triệu đồng/tháng</b>. Một người phụ thuộc chỉ được tính giảm trừ cho một người nộp thuế.</p>
<h2>Ai có thể là người phụ thuộc</h2>
<ul><li>Con dưới 18 tuổi; con từ 18 tuổi trở lên bị khuyết tật không có khả năng lao động; con đang học đại học, cao đẳng, trung cấp, nghề không có thu nhập hoặc thu nhập bình quân tháng không vượt mức quy định.</li><li>Vợ hoặc chồng, cha mẹ, cha mẹ vợ/chồng, và một số người thân khác mà người nộp thuế trực tiếp nuôi dưỡng, ngoài độ tuổi lao động hoặc không có khả năng lao động, thu nhập không vượt mức quy định.</li></ul>
<h2>Thủ tục</h2>
<ol><li>Người lao động khai mẫu đăng ký người phụ thuộc theo Thông tư 90/2026/TT-BTC về đăng ký thuế và nộp cho đơn vị trả lương.</li><li>Đơn vị tổng hợp, nộp cơ quan thuế để cấp mã số người phụ thuộc (hoặc dùng số định danh cá nhân).</li><li>Cá nhân tự quyết toán có thể đăng ký trực tiếp với cơ quan thuế.</li></ol>
<div class="note">Đăng ký muộn trong năm vẫn được giảm trừ từ tháng phát sinh nghĩa vụ nuôi dưỡng khi quyết toán. Kiểm tra mức thu nhập tối đa của người phụ thuộc theo văn bản hiện hành.</div>`,
q:[{q:'Một người con có thể được tính giảm trừ cho:',o:['Cả bố và mẹ cùng lúc','Chỉ một người nộp thuế','Tối đa ba người'],c:1}]}
);
PATH.sv.push('e1','e3','e2');PATH.moi.splice(4,0,'e1');PATH.dl.splice(6,0,'f1');
const LB={c2:'01/GTGT',c4:'03/TNDN',c3:'TNCN',c1:'THUẾ 2026',b3:'LƯƠNG',d1:'5 CHỈ SỐ',d2:'RỦI RO',e1:'BÀI TẬP',e2:'CV',e3:'THỰC TẬP',a5:'BCTC',b4:'TSCĐ',a2:'TS = NV',f1:'NPT',a1:'KẾ TOÁN',a4:'SỔ SÁCH',b2:'MUA BÁN',b5:'KHÓA SỔ',b1:'TT 99',a3:'NỢ / CÓ',c5:'HĐĐT',c6:'HKD'};
L.forEach(x=>{if(LB[x.id])x.lb=LB[x.id]});
const CATS=[
{id:'thue-gtgt',n:'Thuế GTGT',d:'Khấu trừ, kê khai tờ khai 01/GTGT, thuế suất và các mốc 2026.',lb:'GTGT',c:'#1747d1',img:'thue-gtgt',ids:['c2','c1']},
{id:'thue-tncn',n:'Thuế TNCN',d:'Tính thuế từ tiền lương, giảm trừ gia cảnh, người phụ thuộc, quyết toán.',lb:'TNCN',c:'#e5383b',img:'thue-tncn',ids:['c3','f1']},
{id:'thue-tndn',n:'Thuế TNDN',d:'Thuế suất theo quy mô, chi phí được trừ, tạm nộp và quyết toán.',lb:'TNDN',c:'#0d2c86',img:'thue-tndn',ids:['c4']},
{id:'hoa-don',n:'Hóa đơn điện tử',d:'Thời điểm lập, điều chỉnh, thay thế và lỗi hay bị phạt.',lb:'HĐĐT',c:'#f26b1d',img:'hoa-don',ids:['c5']},
{id:'ho-kinh-doanh',n:'Hộ kinh doanh',d:'Thuế hộ kinh doanh sau khi bỏ thuế khoán từ 2026.',lb:'HKD',c:'#0f9d8a',img:'ho-kinh-doanh',ids:['c6']},
{id:'tt99',n:'Chế độ Thông tư 99',d:'Chọn chế độ kế toán, hệ thống tài khoản, khóa sổ cuối kỳ.',lb:'TT 99',c:'#ffd21f',fg:'#121826',img:'tt99',ids:['b1','a3','b5']},
{id:'ke-toan-tong-hop',n:'Kế toán tổng hợp',d:'Từ phương trình kế toán, chứng từ, sổ sách đến báo cáo tài chính.',lb:'NỢ / CÓ',c:'#34466e',img:'ke-toan-tong-hop',ids:['a1','a2','a4','b2','b4','a5']},
{id:'luong-bao-hiem',n:'Lương – bảo hiểm',d:'Bảng lương, tỷ lệ trích bảo hiểm, hạch toán và khấu trừ thuế.',lb:'LƯƠNG',c:'#c2185b',img:'luong-bao-hiem',ids:['b3']},
{id:'chu-doanh-nghiep',n:'Chủ doanh nghiệp',d:'Đọc số liệu để ra quyết định và phòng rủi ro thuế.',lb:'QUẢN TRỊ',c:'#121826',img:'chu-doanh-nghiep',ids:['d1','d2']},
{id:'sinh-vien',n:'Góc sinh viên',d:'Bài tập có lời giải, CV, phỏng vấn, báo cáo thực tập.',lb:'SV',c:'#00a3a3',img:'sinh-vien',ids:['e1','e2','e3']}];
const HB=[{n:'Hướng dẫn kê khai thuế',id:'thue-gtgt',ids:['c2','c3','c4','c6']},{n:'Kế toán tổng hợp – Thông tư 99',id:'ke-toan-tong-hop',ids:['a3','b2','b4','b1']},{n:'Hóa đơn, lương và bảo hiểm',id:'hoa-don',ids:['c5','b3','f1','b5']},{n:'Dành cho chủ doanh nghiệp',id:'chu-doanh-nghiep',ids:['d1','d2','a5','c1']}];
const NEWS=[
{k:'1 tỷ đồng',t:'Hộ, cá nhân kinh doanh doanh thu năm đến 1 tỷ không phải nộp thuế GTGT, TNCN; doanh nghiệp doanh thu năm đến 1 tỷ được miễn thuế TNDN (NĐ 141/2026/NĐ-CP).',l:'c6'},
{k:'GTGT 8%',t:'Mức giảm thuế GTGT còn 8% áp dụng đến hết 31/12/2026, sau đó theo thuế suất hiện hành.',l:'c1'},
{k:'Từ 01/3/2027',t:'Tài khoản 3 năm không giao dịch có thể bị đóng; cấm chấp nhận phương tiện thanh toán không hợp pháp (NĐ 436/2026/NĐ-CP).',l:''},
{k:'TT 89/2026',t:'Mẫu tờ khai mới thay Thông tư 80/2021 cho kỳ tính thuế từ 01/7/2026; cập nhật HTKK trước khi lập.',l:''},
{k:'TNCN theo quý',t:'Từ 01/7/2026 tổ chức trả lương khai thuế TNCN đã khấu trừ theo quý (05/KK-TNCN).',l:'c3'},
{k:'15,5 triệu',t:'Giảm trừ bản thân mỗi tháng; người phụ thuộc 6,2 triệu (NQ 110/2025/UBTVQH15), từ kỳ tính thuế 2026.',l:'c3'},
{k:'15 · 17 · 20%',t:'Thuế suất TNDN theo doanh thu năm trước: đến 3 tỷ, trên 3 đến 50 tỷ, trên 50 tỷ (Luật 67/2025/QH15).',l:'c4'},
{k:'Luật QLT 2025',t:'Luật Quản lý thuế 108/2025/QH15 và Nghị định 252/2026/NĐ-CP có hiệu lực từ 01/7/2026.',l:''},
{k:'TT 99',t:'Chế độ kế toán doanh nghiệp 99/2025/TT-BTC thay Thông tư 200 từ 01/01/2026.',l:'b1'}];
const COURSES=[
{n:'Kèm kế toán từ con số 0',lv:'Người mới · Sinh viên',c:'#1747d1',f:'Kèm 1-1 · Online',s:'Đi từ chứng từ đến báo cáo tài chính, làm trọn bộ sổ sách một tháng của doanh nghiệp thương mại.',fit:'Chưa biết gì hoặc học ở trường nhưng chưa làm thực tế, chuẩn bị đi làm, đi thực tập.',out:'Tự hạch toán, lên sổ và lập báo cáo tài chính cho doanh nghiệp nhỏ.',items:['a1','a3','a4','b2','b3','b4','b5','a5','e1']},
{n:'Kèm kế toán tổng hợp thực tế',lv:'Người đi làm · Kế toán viên',c:'#7b3fd1',f:'Kèm 1-1 · Online',s:'Làm vững phần hành kho, giá vốn, lương, tài sản cố định, chi phí trả trước, khóa sổ và lập báo cáo tài chính.',fit:'Đã làm kế toán phần hành hoặc kế toán thuế, muốn lên kế toán tổng hợp hoặc tự đứng sổ cho doanh nghiệp.',out:'Tự làm trọn sổ sách một năm, đối chiếu khớp số liệu và lập báo cáo tài chính.',items:['b1','b2','b3','b4','b5','e1','a5']},
{n:'Kèm kê khai thuế và quyết toán',lv:'Người đi làm',c:'#e5383b',f:'Kèm 1-1 · Online',s:'Lập và nộp tờ khai định kỳ, quyết toán cuối năm, xử lý hóa đơn sai sót trên hồ sơ của chính bạn.',fit:'Đang làm kế toán, mới nhận việc kê khai thuế hoặc sắp tới mùa quyết toán.',out:'Tự lập, nộp 01/GTGT, 05/KK-TNCN, 03/TNDN, 05/QTT-TNCN và khai bổ sung khi sai.',items:['c1','c2','c3','f1','c4','c5','Thực hành nộp tờ khai trên HTKK và thuedientu']},
{n:'Kèm chủ doanh nghiệp, hộ kinh doanh',lv:'Chủ DN · Hộ kinh doanh',c:'#0f9d8a',f:'Kèm 1-1 · Online',s:'Hiểu nghĩa vụ thuế, đọc báo cáo, kiểm soát kế toán và tự kê khai thuế hộ kinh doanh sau khi bỏ thuế khoán.',fit:'Chủ doanh nghiệp nhỏ muốn tự kiểm soát số liệu, hộ kinh doanh chuyển sang tự kê khai.',out:'Đọc được báo cáo, biết rủi ro thuế, tự kê khai thuế hộ kinh doanh.',items:['d1','a5','c1','c6','c5','d2']},
{n:'Kèm phần mềm MISA và Excel',lv:'Người đi làm · Sinh viên',c:'#0d2c86',f:'Kèm 1-1 · Online',s:'Khai báo, nhập liệu, tính lương, khấu hao, khóa sổ và xuất tờ khai trên phần mềm hoặc trên Excel.',fit:'Công ty dùng MISA hoặc làm sổ Excel, cần thao tác nhanh và đúng.',out:'Tự vận hành phần mềm từ số dư đầu kỳ đến báo cáo cuối năm.',items:['b1','Khai báo danh mục, số dư đầu kỳ','Nhập chứng từ mua bán, kho, quỹ, ngân hàng','Tính lương, khấu hao trên phần mềm','Sổ Nhật ký chung, bảng cân đối số phát sinh trên Excel','Khóa sổ, xuất tờ khai và báo cáo tài chính']}];
const SVC=[
{n:'Tư vấn thuế – kế toán',lb:'TV',c:'#1747d1',who:'Doanh nghiệp, hộ kinh doanh, cá nhân',p:'Giải đáp tình huống cụ thể theo văn bản hiện hành, trực tiếp hoặc qua điện thoại, Zalo.',li:['Chọn chế độ kế toán, phương pháp tính thuế','Chính sách thuế mới 2026 – 2027','Tư vấn trước khi ký hợp đồng, chi trả lương, thưởng']},
{n:'Kế toán thuế trọn gói',lb:'KT',c:'#0d2c86',who:'Doanh nghiệp nhỏ và vừa',p:'Hạch toán, lập và nộp tờ khai định kỳ, quản lý hóa đơn, theo dõi công nợ và lương.',li:['Tờ khai GTGT, TNCN tháng hoặc quý','Tạm nộp thuế TNDN, báo cáo số thuế phải nộp','Sổ sách theo Thông tư 99/2025/TT-BTC']},
{n:'Quyết toán thuế, báo cáo tài chính',lb:'QT',c:'#e5383b',who:'Doanh nghiệp, tổ chức trả lương',p:'Lập báo cáo tài chính năm, quyết toán TNDN (03/TNDN) và TNCN (05/QTT-TNCN).',li:['Rà soát chi phí được trừ, điều chỉnh trước quyết toán','Đối chiếu số đã tạm nộp, tránh tiền chậm nộp','Nộp đúng hạn cuối tháng thứ 3 sau năm']},
{n:'Kê khai thuế hộ kinh doanh',lb:'HKD',c:'#0f9d8a',who:'Hộ, cá nhân kinh doanh',p:'Hỗ trợ chuyển từ thuế khoán sang tự kê khai, xác định ngưỡng doanh thu và nghĩa vụ thuế.',li:['Đăng ký, sử dụng hóa đơn điện tử, máy tính tiền','Ghi sổ doanh thu, khai thuế theo kỳ','Thông báo doanh thu khi dưới ngưỡng chịu thuế']},
{n:'Dọn dẹp, làm lại sổ sách',lb:'SỔ',c:'#f26b1d',who:'Doanh nghiệp có sổ sách tồn đọng',p:'Rà soát và hoàn thiện sổ sách các năm trước, xử lý chênh lệch giữa sổ kế toán và tờ khai.',li:['Đối chiếu hóa đơn, tờ khai, sao kê ngân hàng','Khai bổ sung tờ khai sai sót (01/KHBS)','Chuẩn bị hồ sơ trước kiểm tra, quyết toán']},
{n:'Giải trình, công văn gửi cơ quan thuế',lb:'CV',c:'#c2185b',who:'Doanh nghiệp, hộ kinh doanh',p:'Soạn công văn giải trình, đề nghị gia hạn, hỏi chính sách, hoàn thuế và làm việc với cơ quan thuế.',li:['Giải trình hóa đơn, số liệu theo yêu cầu','Hồ sơ hoàn thuế GTGT, hoàn TNCN','Đề nghị miễn, giảm, gia hạn nộp thuế']},
{n:'Thủ tục thuế, đăng ký',lb:'ĐK',c:'#34466e',who:'Doanh nghiệp mới, cá nhân',p:'Thủ tục đăng ký thuế ban đầu, thay đổi thông tin, đăng ký người phụ thuộc và quyết toán cá nhân.',li:['Đăng ký chữ ký số, nộp thuế điện tử','Đăng ký người phụ thuộc, quyết toán TNCN cá nhân','Tạm ngừng, chấm dứt hiệu lực mã số thuế']},
{n:'Phần mềm MISA',lb:'MISA',c:'#121826',who:'Doanh nghiệp dùng MISA',p:'Cung cấp và hỗ trợ phần mềm kế toán MISA: cài đặt, khai báo ban đầu, hướng dẫn sử dụng.',li:['Khai báo danh mục, số dư đầu kỳ','Chuyển dữ liệu, cập nhật theo chế độ mới','Hỗ trợ xử lý lỗi khi lập tờ khai, báo cáo']}];
function services(){$('#svc').innerHTML=SVC.map(x=>`<div class="sc"><div class="ic" style="background:${x.c}">${esc(x.lb)}</div><h3>${esc(x.n)}</h3><span class="who">${esc(x.who)}</span><p>${esc(x.p)}</p><ul>${x.li.map(i=>`<li>${esc(i)}</li>`).join('')}</ul><a class="btn pri" href="#lien-he" data-c="${esc(x.n)}">Nhận báo giá</a></div>`).join('')}
const FAQ=[{q:'Chưa học kế toán bao giờ có theo được không?',a:'Được. Chương trình bắt đầu từ kế toán căn bản: tài sản, nguồn vốn, Nợ – Có, chứng từ; sau đó mới đến sổ sách, báo cáo tài chính và thuế. Khi học kèm, buổi đầu kiểm tra đầu vào để chọn điểm xuất phát phù hợp.'},{q:'Học kèm 1-1 diễn ra như thế nào?',a:'Học online, chia sẻ màn hình. Người kèm và bạn cùng làm trên chứng từ, phần mềm HTKK, MISA hoặc Excel. Lịch học thống nhất theo thời gian của bạn.'},{q:'Chỉ cần học thuế, không học kế toán được không?',a:'Được nếu bạn đã vững kế toán. Nếu chưa, nên học kế toán trước vì số liệu trên tờ khai lấy từ sổ sách; sai từ khâu hạch toán thì tờ khai cũng sai.'},{q:'Có được học trên hồ sơ của công ty mình không?',a:'Được, và đó là cách học nhanh nhất. Nếu chưa có, bạn học trên bộ hồ sơ mẫu của doanh nghiệp thương mại, dịch vụ.'},{q:'Học phí bao nhiêu?',a:'Học phí tính theo chương trình và số buổi, báo cụ thể sau buổi tư vấn và kiểm tra đầu vào. Bài giảng trên web luôn miễn phí.'},{q:'Cần chuẩn bị gì trước khi học?',a:'Máy tính có Excel, đã cài HTKK bản mới nhất (tải tại gdt.gov.vn). Nếu học MISA, cần phần mềm hoặc bản dùng thử.'},{q:'Học xong có được hỗ trợ tiếp không?',a:'Trong thời gian học, bạn hỏi đáp qua Zalo. Sau khóa, khi gặp tình huống khó có thể đăng ký buổi kèm giải quyết việc đang vướng.'}];
const TOP=['c3','c2','c4','c6','e1'];

const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let done={};try{done=JSON.parse(localStorage.getItem('ktnv-done')||'{}')}catch(e){}
const saveDoneLocal=()=>{try{localStorage.setItem('ktnv-done',JSON.stringify(done))}catch(e){}};
const saveDone=()=>{saveDoneLocal();syncSoon()};
// ---- Nội dung do chủ web sửa trong trang quản trị (content.php) ----
const SITE=(typeof window.SITE==='object'&&window.SITE)||{};
// Hình chương trình kèm (assets/img/chuong-trinh/<tên>.webp), khớp theo tên chương trình; không có thì chỉ hiện khối màu
const CIMG={'Kèm kế toán từ con số 0':'ke-toan-tu-so-0','Kèm kế toán tổng hợp thực tế':'ke-toan-tong-hop','Kèm kê khai thuế và quyết toán':'ke-khai-thue','Kèm chủ doanh nghiệp, hộ kinh doanh':'chu-doanh-nghiep','Kèm phần mềm MISA và Excel':'misa-excel'};
const rep=(a,b)=>{if(Array.isArray(b))a.splice(0,a.length,...b)};
rep(NEWS,SITE.news);rep(COURSES,SITE.courses);rep(SVC,SITE.services);rep(FAQ,SITE.faq);
if(Array.isArray(SITE.lessons)&&SITE.lessons.length){
 rep(L,SITE.lessons);
 CATS.forEach(c=>c.ids=[]);L.forEach(x=>{(CATS.find(c=>c.id===x.cat)||CATS[CATS.length-1]).ids.push(x.id)});
 const ids=new Set(L.map(x=>x.id));
 Object.keys(PATH).forEach(k=>{PATH[k]=PATH[k].filter(i=>ids.has(i));L.forEach(x=>{if((x.a||[]).includes(k)&&!PATH[k].includes(x.id))PATH[k].push(x.id)});if(!PATH[k].length)PATH[k]=[L[0].id]});
}
{const ids=new Set(L.map(x=>x.id));COURSES.forEach(c=>c.items=(c.items||[]).filter(i=>ids.has(i)));rep(TOP,TOP.filter(i=>ids.has(i)));NEWS.forEach(n=>{if(n.l&&!ids.has(n.l))n.l=''});}
const byId=Object.fromEntries(L.map(x=>[x.id,x]));
const audNames=a=>a.map(k=>AUD[k].n).join(', ');
let curPath='moi';try{curPath=localStorage.getItem('ktnv-path')||'moi'}catch(e){}
const catOf=id=>CATS.find(c=>c.ids.includes(id))||CATS[0];

function thumb(x,big){
 const c=catOf(x.id),lb=x.lb||c.lb,fg=c.fg||'#fff';
 // Chuyên mục đã có hình thiết kế (assets/img/chuyen-muc/<img>.webp) thì dùng hình, chưa có thì vẽ khối chữ bên dưới
 if(c.img)return `<span class="thi"><img src="assets/img/chuyen-muc/${c.img}.webp" width="1280" height="720" alt="" loading="lazy">${big?`<b style="background:${c.c};color:${fg}">${esc(lb)}</b>`:''}</span>`;
 return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="200" fill="${c.c}"/>
 <circle cx="290" cy="-10" r="90" fill="${fg}" opacity=".08"/><circle cx="20" cy="210" r="70" fill="${fg}" opacity=".07"/>
 <rect x="196" y="40" width="96" height="124" rx="8" fill="${fg}" opacity=".16"/><g stroke="${fg}" stroke-width="5" opacity=".5" stroke-linecap="round"><path d="M212 70h64M212 92h64M212 114h44M212 136h56"/></g>
 <text x="24" y="${lb.length>6?112:122}" font-family="Be Vietnam Pro,sans-serif" font-weight="800" font-size="${lb.length>7?36:lb.length>5?44:56}" fill="${fg}">${esc(lb)}</text>
 <text x="24" y="160" font-family="Be Vietnam Pro,sans-serif" font-weight="600" font-size="15" fill="${fg}" opacity=".85">${esc(c.n)}</text></svg>`;
}
const featCard=x=>`<a class="feat" href="#bai-${x.id}"><div class="th">${thumb(x,1)}</div><h3>${esc(x.t)}</h3><p>${esc(x.s)}</p><div class="meta"><span>${x.min} phút đọc</span>${done[x.id]?'<b>✓ Đã học</b>':''}</div></a>`;
const smCard=x=>`<a href="#bai-${x.id}"><div class="th">${thumb(x)}</div><div><b>${esc(x.t)}</b><span>${x.min} phút${done[x.id]?' · ✓ đã học':''}</span></div></a>`;
const nw=n=>`<div class="nw"><strong>${n.k}</strong><p>${n.t}${n.l?` <a href="#bai-${n.l}" style="color:var(--b);font-weight:600">Học bài này</a>`:` <a href="#van-ban-luat" style="color:var(--b);font-weight:600">Xem văn bản</a>`}</p></div>`;
const coCard=c=>`<a class="co" href="#hoc-kem"><div class="tp" style="background:${c.c}"><small>${c.lv}</small><b>${c.n}</b></div><div class="bd"><span>${c.out}</span><i>Xem chương trình →</i></div></a>`;

function home(){
 $('#stats').innerHTML=`<div><b>1 : 1</b><span>một người kèm một người học</span></div><div><b>${L.length}</b><span>bài giảng kế toán, thuế miễn phí</span></div><div><b>${TK.length}</b><span>tờ khai hướng dẫn trên HTKK</span></div><div><b>${genYear(2027).length}</b><span>mốc nộp thuế 2027 đã tính sẵn</span></div>`;
 $('#news-home').innerHTML=NEWS.slice(0,6).map(nw).join('');
 const PC={moi:['#1747d1','Bắt đầu từ con số 0'],sv:['#00a3a3','Vững nguyên lý, sẵn sàng thực tập'],cdn:['#121826','Đọc số, kiểm soát thuế'],dl:['#e5383b','Làm thạo tờ khai, quyết toán']};
 $('#aud-home').innerHTML=Object.entries(AUD).map(([k,v])=>{const ids=PATH[k],n=ids.filter(i=>done[i]).length,mins=ids.reduce((t,i)=>t+byId[i].min,0);return `<a class="pc" href="#khoa-hoc" data-p="${k}"><div class="tp" style="background:${PC[k][0]}"><svg width="120" height="120" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#fff"/></svg><b>${v.n}</b></div><div class="bd"><p>${PC[k][1]}. ${v.d}</p><div class="mt"><span>${ids.length} bài</span><span>~${Math.round(mins/60*10)/10} giờ</span><span>Miễn phí</span></div><div class="pb"><i style="width:${Math.round(n/ids.length*100)}%"></i></div><span class="go">${n?`Học tiếp (${n}/${ids.length}) →`:'Bắt đầu học →'}</span></div></a>`}).join('');
 $('#blocks').innerHTML=(SITE.featured||['a3','b2','e1','b4','b5','c2','c3','c4']).filter(i=>byId[i]).map(i=>featCard(byId[i])).join('');
 $('#faq-home').innerHTML=FAQ.map(f=>`<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
 const d=nextDeadlines()[0];$('#nd').innerHTML=`<div class="n">${d.days}<small>ngày nữa</small></div><div><b style="font-size:18px">Hạn gần nhất: ${dm(d.d)}</b><br>${esc(d.n)} · ${esc(d.p)}</div><a class="btn" href="#lich-thue">Lịch nộp thuế 2027</a>`;
 $('#svc-home').innerHTML=SVC.slice(0,4).map(x=>`<div class="sc"><div class="ic" style="background:${x.c}">${esc(x.lb)}</div><h3>${esc(x.n)}</h3><p>${esc(x.p)}</p><a class="btn" href="#dich-vu">Xem chi tiết</a></div>`).join('');
 quiz(0);
}
const QZ=[
{q:'Bạn đang ở đâu với kế toán?',o:[['Chưa học, chưa làm bao giờ','moi'],['Đang học ở trường','sv'],['Đang đi làm kế toán','dl'],['Tôi là chủ doanh nghiệp, hộ kinh doanh','cdn']]},
{q:'Bán hàng thu tiền qua ngân hàng. Doanh thu ghi vào bên nào của tài khoản nào?',o:[['Có TK 511',1],['Nợ TK 511',0],['Có TK 112',0]]},
{q:'Hạn nộp tờ khai thuế GTGT theo quý là ngày nào?',o:[['Ngày 20 tháng sau',0],['Ngày cuối cùng của tháng đầu quý sau',1],['Ngày 31/3 năm sau',0]]}];
let qa=[];
function quiz(step){
 const c=$('#qcard');if(!c)return;if(step===0)qa=[];
 if(step<QZ.length){const x=QZ[step];c.innerHTML=`<div class="qbar"><i style="width:${step/QZ.length*100}%"></i></div><span class="mut" style="font-size:14px">Câu ${step+1}/${QZ.length}</span><h3>${esc(x.q)}</h3><div class="qo">${x.o.map((o,j)=>`<button type="button" data-qz="${step}:${j}">${esc(o[0])}</button>`).join('')}</div>`;return}
 const p=qa[0],sc=(qa[1]||0)+(qa[2]||0),lv=['nên bắt đầu từ nền tảng','đã có nền, cần luyện thêm thực hành','khá vững, tập trung vào tờ khai và quyết toán'][sc];
 const K={moi:'Kèm kế toán từ con số 0',sv:'Kèm kế toán từ con số 0',dl:sc<2?'Kèm kế toán tổng hợp thực tế':'Kèm kê khai thuế và quyết toán',cdn:'Kèm chủ doanh nghiệp, hộ kinh doanh'}[p];
 c.innerHTML=`<div class="qbar"><i style="width:100%"></i></div><div class="qres"><span class="mut" style="font-size:14px">Kết quả của bạn</span><h3>Bạn trả lời đúng ${sc}/2 câu – <b>${lv}</b>.</h3><p>Gợi ý: khóa học miễn phí <b>${esc(AUD[p].n)}</b> (${PATH[p].length} bài) và chương trình <b>${esc(K)}</b>.</p><p class="mut" style="font-size:14px">Đáp án: câu 2 – Có TK 511 (doanh thu tăng ghi Có); câu 3 – ngày cuối cùng của tháng đầu quý sau.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn pri" href="#khoa-hoc" data-p="${p}">Vào khóa học gợi ý</a><a class="btn red" href="#lien-he" data-c="${esc(K)}">Đăng ký kèm 1-1</a><button type="button" data-qz="reset">Làm lại</button></div></div>`;
}
function cm(id){
 const c=CATS.find(x=>x.id===id);if(!c){location.hash='home';return}
 $('#cm-t').textContent=c.n;$('#cm-d').textContent=c.d;
 $('#cm-list').innerHTML=c.ids.map(i=>byId[i]).filter(Boolean).map(featCard).join('');
 // Công cụ tính thuế TNCN chỉ hiện ở chuyên mục Thuế TNCN
 $('#ke-khai-tncn').hidden=id!=='thue-tncn';if(id==='thue-tncn')calc();
}
function search(q){
 $('#ke-khai-tncn').hidden=true;
 q=q.trim().toLowerCase();$('#cm-t').textContent='Kết quả tìm: '+q;
 const xs=L.filter(x=>(x.t+' '+x.s+' '+x.b).toLowerCase().includes(q));
 $('#cm-d').textContent=xs.length+' bài phù hợp';$('#cm-list').innerHTML=xs.map(featCard).join('')||'<p class="mut">Không có bài phù hợp. Thử từ khóa khác hoặc gửi câu hỏi ở trang Đăng ký học.</p>';
 document.querySelectorAll('.view').forEach(s=>s.hidden=s.id!=='v-cm');window.scrollTo(0,0);
}
function path(){
 $('#ptabs').innerHTML=Object.entries(AUD).map(([k,v])=>`<button role="tab" aria-selected="${k===curPath}" data-p="${k}">${v.n}</button>`).join('');
 const ids=PATH[curPath],n=ids.filter(i=>done[i]).length,pc=Math.round(n/ids.length*100);
 $('#pbody').innerHTML=`<h2>${AUD[curPath].n}</h2><p class="mut">${AUD[curPath].d}</p><div class="tag">Đã xong ${n}/${ids.length} bài · ${pc}%</div><div class="bar"><i style="width:${pc}%"></i></div><ol class="steps">${ids.map(i=>{const x=byId[i];return `<li class="${done[i]?'done':''}"><div><a class="t" href="#bai-${i}">${esc(x.t)}</a><div class="tag">${catOf(i).n} · ${x.min} phút</div></div><a class="btn go${done[i]?'':' pri'}" href="#bai-${i}">${done[i]?'Xem lại':'Học ngay'}</a></li>`}).join('')}</ol>`;
}
function courses(){
 $('#cdet').innerHTML=COURSES.map(c=>`<div class="cd"><div class="tp" style="background:${c.c}">${CIMG[c.n]?`<img src="assets/img/chuong-trinh/${CIMG[c.n]}.webp" width="1280" height="720" alt="" loading="lazy">`:''}<small style="font-weight:600;opacity:.9">${c.lv}</small><b>${c.n}</b><span class="pill" style="background:#fff;color:${c.c};align-self:start">${c.f}</span></div><div class="bd"><p>${c.s}</p><div class="fo"><div><b>Phù hợp nếu bạn</b><p>${c.fit}</p></div><div><b>Học xong bạn làm được</b><p>${c.out}</p></div></div><b>Nội dung kèm</b><ol>${c.items.map(i=>`<li>${byId[i]?`<a href="#bai-${i}" style="color:var(--b)">${esc(byId[i].t)}</a>`:esc(i)}</li>`).join('')}</ol><div class="row"><a class="btn pri" href="#lien-he" data-c="${esc(c.n)}">Đăng ký kèm chương trình này</a><span class="mut" style="font-size:14px">Học phí và số buổi báo sau buổi tư vấn</span></div></div></div>`).join('')+`<div class="cd"><div class="tp" style="background:#ffd21f;color:#121826"><small style="font-weight:600">Theo tình huống</small><b>Kèm giải quyết việc đang vướng</b><span class="pill" style="background:#121826;color:#fff;align-self:start">Kèm 1-1 · Online</span></div><div class="bd"><p>Bạn đang kẹt một việc cụ thể: quyết toán cuối năm, khai bổ sung, hóa đơn sai, công nợ không khớp, chuyển sổ sang Thông tư 99. Buổi kèm tập trung xử lý đúng việc đó trên hồ sơ của bạn và giải thích để lần sau tự làm.</p><div class="row"><a class="btn pri" href="#lien-he" data-c="Kèm giải quyết việc đang vướng">Mô tả việc cần xử lý</a></div></div></div>`;
}
function lesson(id){
 const x=byId[id];if(!x){location.hash='home';return}
 const c=catOf(id),inPath=PATH[curPath].includes(id),ids=inPath?PATH[curPath]:c.ids,i=ids.indexOf(id),pv=ids[i-1],nx=ids[i+1];
 const rel=c.ids.filter(j=>j!==id).slice(0,3);
 $('#lesson').innerHTML=`<div class="crumb"><a href="#home">Trang chủ</a> / <a href="#cm-${c.id}">${c.n}</a></div><h1 style="font-size:clamp(28px,4vw,40px)">${esc(x.t)}</h1><div class="meta"><span>${x.min} phút đọc</span><span>Dành cho: ${audNames(x.a)}</span></div><div class="hero-th">${thumb(x,1)}</div>${x.b}
 ${x.q&&x.q.length?`<div class="quiz"><h3>Kiểm tra nhanh</h3>${x.q.map((qq,k)=>`<fieldset style="border:0;padding:0;margin:0 0 12px"><legend style="font-weight:600;margin-bottom:6px">${esc(qq.q)}</legend>${qq.o.map((o,j)=>`<label><input type="radio" name="q${k}" value="${j}">${esc(o)}</label>`).join('')}<div class="fb" id="fb${k}"></div></fieldset>`).join('')}<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="pri" id="chk">Kiểm tra đáp án</button><button id="mk">${done[id]?'Bỏ đánh dấu hoàn thành':'Đánh dấu đã học xong'}</button></div></div>`:`<div style="margin-top:28px"><button id="mk" class="pri">${done[id]?'Bỏ đánh dấu hoàn thành':'Đánh dấu đã đọc xong'}</button></div>`}
 <div class="nav2">${pv?`<a class="btn" href="#bai-${pv}">← Bài trước</a>`:'<span></span>'}${nx?`<a class="btn yel" href="#bai-${nx}">Bài tiếp: ${esc(byId[nx].t)} →</a>`:`<a class="btn yel" href="#khoa-hoc">Về lộ trình</a>`}</div>`;
 $('#lside').innerHTML=`<div class="box"><h3>${inPath?'Lộ trình: '+AUD[curPath].n:c.n}</h3><ol>${ids.map(j=>`<li><a href="#bai-${j}" class="${j===id?'cur':''}">${done[j]?'✓ ':''}${esc(byId[j].t)}</a></li>`).join('')}</ol></div>${rel.length?`<div class="box sm"><h3>Bài cùng chuyên mục</h3>${rel.map(j=>smCard(byId[j])).join('')}</div>`:''}<div class="box call"><h3>Đọc xong vẫn chưa tự làm được?</h3><span>Học kèm 1-1 trên hồ sơ của bạn</span><a class="ph" href="tel:0901455988">0901 455 988</a><a class="btn" href="#lien-he">Đăng ký kèm 1-1</a></div>`;
 const chk=$('#chk');if(chk)chk.onclick=()=>{let all=true;x.q.forEach((qq,k)=>{const s=document.querySelector(`input[name=q${k}]:checked`),f=$('#fb'+k);if(!s){f.className='fb no';f.textContent='Bạn chưa chọn đáp án.';all=false;return}const ok=+s.value===qq.c;all=all&&ok;f.className='fb '+(ok?'ok':'no');f.textContent=ok?'Chính xác!':'Chưa đúng. Đáp án: '+qq.o[qq.c]});if(all&&!done[id]){done[id]=1;saveDone();$('#mk').textContent='Bỏ đánh dấu hoàn thành'}};
 $('#mk').onclick=()=>{if(done[id])delete done[id];else done[id]=1;saveDone();lesson(id)};
}
const TK=[
{id:'gtgt',n:'01/GTGT',t:'Tờ khai thuế GTGT (phương pháp khấu trừ)',who:'Doanh nghiệp, tổ chức khai thuế GTGT theo phương pháp khấu trừ.',ky:'Tháng; được chọn quý nếu doanh thu năm trước từ 50 tỷ đồng trở xuống.',han:'Tháng: ngày 20 tháng sau. Quý: ngày cuối cùng của tháng đầu quý sau.',menu:'Thuế Giá trị gia tăng › Tờ khai GTGT khấu trừ (01/GTGT)',
 steps:['Chọn kỳ tháng hoặc quý đúng với đăng ký; chọn “Tờ khai lần đầu”.','Tích phụ lục nếu có: 01-2/GTGT khi điều chỉnh tăng, giảm thuế của kỳ trước; 01-6/GTGT, 01-7/GTGT khi phải phân bổ thuế cho địa bàn khác tỉnh.','Không có hoạt động mua bán trong kỳ: tích chỉ tiêu [21] “Không phát sinh hoạt động mua, bán”.','Chỉ tiêu [22] tự lấy số thuế còn được khấu trừ kỳ trước nếu kỳ trước lập trên cùng máy; nếu không thì nhập đúng số [43] của tờ khai kỳ trước.','Nhập tổng giá trị và tiền thuế hàng hóa, dịch vụ mua vào đủ điều kiện khấu trừ ([23], [24], [25]).','Nhập doanh thu và tiền thuế bán ra theo từng mức thuế suất ([26] đến [33]); nhóm được giảm thuế ghi 8% hoặc theo thuế suất hiện hành tại ngày lập hóa đơn.','Bấm Ghi, đối chiếu [40] (phải nộp) hoặc [43] (chuyển kỳ sau) với sổ kế toán TK 133, 3331 rồi kết xuất XML.'],
 rows:[['[21]','Không phát sinh hoạt động mua, bán trong kỳ'],['[22]','Thuế GTGT còn được khấu trừ kỳ trước chuyển sang'],['[23], [23a]','Giá trị hàng hóa, dịch vụ mua vào; [23a]: trong đó hàng hóa nhập khẩu'],['[24], [25]','Thuế GTGT mua vào; thuế GTGT được khấu trừ kỳ này'],['[26]','Hàng hóa, dịch vụ bán ra không chịu thuế'],['[29] – [33]','Doanh thu và thuế bán ra theo thuế suất 0%, 5%, 10%'],['[32a], [32b], [34a]','Chỉ tiêu sửa đổi, bổ sung trên mẫu Thông tư 89/2026'],['[40]','Thuế GTGT còn phải nộp trong kỳ'],['[43]','Thuế GTGT còn được khấu trừ chuyển kỳ sau']],
 note:'Doanh nghiệp đang khai quý nếu doanh thu năm trước vượt 50 tỷ thì chuyển sang khai tháng từ tháng đầu của quý tiếp theo. Số chỉ tiêu đúng theo mẫu đang hiển thị trên HTKK; luôn đối chiếu khi phần mềm cập nhật.'},
{id:'tncn',n:'05/KK-TNCN',t:'Tờ khai khấu trừ thuế TNCN từ tiền lương, tiền công',who:'Tổ chức, cá nhân trả tiền lương, tiền công có khấu trừ thuế TNCN.',ky:'Quý (áp dụng từ 01/7/2026 theo Điều 22 Thông tư 89/2026/TT-BTC).',han:'Ngày cuối cùng của tháng đầu quý sau.',menu:'Thuế Thu nhập cá nhân › Tờ khai khấu trừ thuế TNCN (05/KK-TNCN)',
 steps:['Chọn kỳ quý; chọn “Tờ khai lần đầu”.','Tổng hợp từ bảng lương ba tháng trong quý: số lao động, thu nhập chịu thuế, số người bị khấu trừ, số thuế đã khấu trừ.','Tách riêng cá nhân cư trú có hợp đồng từ 3 tháng (biểu lũy tiến) và cá nhân không cư trú hoặc không ký hợp đồng, hợp đồng dưới 3 tháng (thuế suất toàn phần).','Đối chiếu số thuế đã khấu trừ với số dư Có TK 3335 trong quý.','Ghi, kiểm tra lỗi, kết xuất XML và nộp; nộp tiền thuế cùng hạn.'],
 rows:[['Nhóm 1','Tổng số người lao động và số cá nhân cư trú có hợp đồng lao động'],['Nhóm 2','Tổng thu nhập chịu thuế trả cho cá nhân, trong đó thu nhập thuộc diện khấu trừ'],['Nhóm 3','Số cá nhân bị khấu trừ thuế và thu nhập tính thuế'],['Nhóm 4','Tổng số thuế TNCN đã khấu trừ (cư trú, không cư trú)']],
 note:'Mẫu theo Thông tư 89/2026 bỏ một số chỉ tiêu cũ, thêm chỉ tiêu mới và đánh số lại, nên không dùng lại file tờ khai cũ. Dùng công cụ tính thuế ở cuối trang để ra số thuế từng người.'},
{id:'qtt',n:'05/QTT-TNCN',t:'Tờ khai quyết toán thuế TNCN của tổ chức trả thu nhập',who:'Tổ chức trả tiền lương, tiền công (kể cả không phát sinh khấu trừ); quyết toán thay cho cá nhân có ủy quyền.',ky:'Năm.',han:'Ngày cuối cùng của tháng thứ 3 sau năm. Năm 2026: chậm nhất 31/03/2027.',menu:'Thuế Thu nhập cá nhân › Quyết toán thuế TNCN (05/QTT-TNCN)',
 steps:['Chọn năm quyết toán, “Tờ khai lần đầu”; tích các phụ lục 05-1, 05-2, 05-3 cần dùng.','05-1/BK-QTT-TNCN: từng cá nhân cư trú có hợp đồng từ 3 tháng, tính theo biểu lũy tiến và giảm trừ gia cảnh cả năm.','05-2/BK-QTT-TNCN: cá nhân cư trú không ký hợp đồng hoặc hợp đồng dưới 3 tháng và cá nhân không cư trú.','05-3/BK-QTT-TNCN: người phụ thuộc đã đăng ký giảm trừ, thời gian tính giảm trừ.','Tờ khai chính tự tổng hợp; đối chiếu tổng thuế đã khấu trừ với các tờ khai 05/KK-TNCN trong năm, xử lý số nộp thừa, nộp thiếu.'],
 rows:[['Phần I','Nghĩa vụ khấu trừ thuế của tổ chức trả thu nhập'],['Phần II','Nghĩa vụ quyết toán thay cho cá nhân'],['PL 05-1','Cá nhân cư trú có hợp đồng từ 3 tháng'],['PL 05-2','Cá nhân không hợp đồng, hợp đồng dưới 3 tháng, không cư trú'],['PL 05-3','Người phụ thuộc giảm trừ gia cảnh']],
 note:'Năm 2026 tính giảm trừ 15,5 triệu bản thân và 6,2 triệu mỗi người phụ thuộc cho cả 12 tháng. Mẫu mới tách phụ lục 05-1 thành nhiều bảng; nhập theo đúng bảng trên HTKK.'},
{id:'cn',n:'02/QTT-TNCN',t:'Tờ khai quyết toán thuế TNCN của cá nhân',who:'Cá nhân có tiền lương, tiền công tự quyết toán (có thu nhập nhiều nơi, phải nộp thêm hoặc đề nghị hoàn).',ky:'Năm.',han:'Ngày cuối cùng của tháng thứ 4 sau năm. Năm 2026: 30/04/2027 trùng nghỉ lễ, lùi sang 04/05/2027 (theo lịch nghỉ bù dự kiến).',menu:'Thuế Thu nhập cá nhân › Quyết toán thuế TNCN (02/QTT-TNCN); hoặc khai trực tiếp trên canhan.gdt.gov.vn',
 steps:['Lấy chứng từ khấu trừ thuế từ từng nơi trả thu nhập.','Chọn năm quyết toán; khai thu nhập, số thuế đã khấu trừ theo từng nơi trả trên phụ lục 02-1/BK-QTT-TNCN.','Khai người phụ thuộc đã đăng ký trên phụ lục giảm trừ.','Xác định số phải nộp thêm hoặc đề nghị hoàn, ghi tài khoản ngân hàng nhận hoàn.','Nộp qua cổng cá nhân của Cục Thuế, giữ thông báo tiếp nhận.'],
 rows:[['Thu nhập chịu thuế','Tổng thu nhập từ tiền lương, tiền công cả năm'],['Giảm trừ','Bản thân, người phụ thuộc, bảo hiểm bắt buộc, từ thiện, nhân đạo'],['Thuế đã khấu trừ','Số trên chứng từ khấu trừ của các nơi trả'],['Kết quả','Số thuế nộp thêm hoặc đề nghị hoàn, bù trừ']],
 note:'Cá nhân đã ủy quyền cho tổ chức quyết toán thay thì không tự quyết toán phần đó.'},
{id:'tndn',n:'03/TNDN',t:'Tờ khai quyết toán thuế TNDN',who:'Doanh nghiệp, tổ chức có hoạt động sản xuất, kinh doanh chịu thuế TNDN.',ky:'Năm; trong năm chỉ tạm nộp tiền theo quý, không nộp tờ khai quý.',han:'Ngày cuối cùng của tháng thứ 3 sau năm tài chính, nộp kèm báo cáo tài chính. Năm 2026: chậm nhất 31/03/2027.',menu:'Thuế Thu nhập doanh nghiệp › Quyết toán thuế TNDN (03/TNDN)',
 steps:['Chọn năm quyết toán; tích phụ lục kết quả kinh doanh 03-1A/TNDN (sản xuất, thương mại, dịch vụ), phụ lục chuyển lỗ 03-2/TNDN, phụ lục ưu đãi 03-3/TNDN nếu có.','Nhập phụ lục kết quả kinh doanh khớp báo cáo kết quả hoạt động kinh doanh.','Mục B: cộng các khoản chi không được trừ (phạt, chi không chứng từ, khấu hao vượt khung…), trừ các khoản điều chỉnh giảm.','Mục C: thu nhập tính thuế, lỗ chuyển sang, thuế suất 15%, 17% hoặc 20% theo doanh thu năm trước; doanh nghiệp doanh thu năm đến 1 tỷ đồng đối chiếu điều kiện miễn thuế.','Đối chiếu số đã tạm nộp 4 quý; nếu dưới 80% số quyết toán thì tính tiền chậm nộp phần thiếu.','Ghi, kết xuất, nộp tờ khai cùng bộ báo cáo tài chính năm.'],
 rows:[['A','Kết quả kinh doanh ghi nhận theo báo cáo tài chính (lợi nhuận kế toán trước thuế)'],['B','Điều chỉnh tăng, giảm thu nhập chịu thuế; mẫu Thông tư 89 bổ sung chỉ tiêu B12a'],['C','Thu nhập tính thuế, lỗ chuyển, thuế suất, thuế TNDN phát sinh; bổ sung C7a'],['D','Thuế TNDN phải nộp, số đã tạm nộp, số còn phải nộp; bổ sung D2a, D2b']],
 note:'Tạm nộp quý chậm nhất ngày cuối cùng của tháng đầu quý sau. Tổng 4 quý không thấp hơn 80% số thuế quyết toán.'},
{id:'hkd',n:'Hộ kinh doanh',t:'Khai thuế hộ, cá nhân kinh doanh',who:'Hộ, cá nhân kinh doanh có doanh thu năm trên 1 tỷ đồng (từ 1 tỷ trở xuống không phải nộp thuế GTGT, TNCN).',ky:'Cùng kỳ khai thuế GTGT hoặc cùng thời hạn thông báo doanh thu thực tế (Nghị định 68/2026/NĐ-CP).',han:'Theo kỳ khai thuế GTGT áp dụng cho hộ: tháng hoặc quý.',menu:'Mẫu tờ khai dành cho hộ, cá nhân kinh doanh tại Phụ lục I Thông tư 89/2026/TT-BTC (thay mẫu 01/TKN-CNKD)',
 steps:['Ghi sổ doanh thu theo từng nhóm ngành: phân phối hàng hóa; dịch vụ; sản xuất, vận tải; hoạt động khác.','Xác định doanh thu cả năm để biết có vượt ngưỡng 1 tỷ đồng hay không.','Khai doanh thu từng ngành, tính thuế GTGT theo tỷ lệ % trên doanh thu, thuế TNCN theo phương pháp áp dụng cho nhóm doanh thu của mình.','Nộp tờ khai qua thuedientu.gdt.gov.vn hoặc ứng dụng của cơ quan thuế, nộp tiền cùng hạn.'],
 rows:[['Phân phối hàng hóa','GTGT 1% · TNCN 0,5% (tham khảo)'],['Dịch vụ','GTGT 5% · TNCN 2% (tham khảo)'],['Sản xuất, vận tải','GTGT 3% · TNCN 1,5% (tham khảo)'],['Hoạt động khác','GTGT 2% · TNCN 1% (tham khảo)']],
 note:'Hộ, cá nhân kinh doanh có doanh thu trên 1 tỷ đồng phải dùng hóa đơn điện tử có mã hoặc khởi tạo từ máy tính tiền. Đối chiếu tỷ lệ và phương pháp tính với Nghị định 68/2026/NĐ-CP đã được sửa đổi bởi Nghị định 141/2026/NĐ-CP.'},
{id:'khbs',n:'01/KHBS',t:'Khai bổ sung hồ sơ khai thuế',who:'Người nộp thuế phát hiện hồ sơ đã nộp có sai, sót.',ky:'Khai bổ sung cho đúng kỳ tính thuế có sai sót.',han:'Khai khi phát hiện sai sót, trước khi cơ quan thuế công bố quyết định kiểm tra, thanh tra.',menu:'Chọn tờ khai của kỳ sai › “Tờ khai bổ sung”, nhập lần bổ sung; HTKK tự tạo bảng 01/KHBS',
 steps:['Mở đúng mẫu tờ khai của kỳ có sai sót, chọn “Tờ khai bổ sung” và lần bổ sung.','Nhập lại toàn bộ số liệu đúng (không chỉ phần chênh lệch).','HTKK tự lập Tờ khai bổ sung 01/KHBS; lập thêm Bản giải trình 01-1/KHBS nếu được yêu cầu.','Nếu tăng số thuế phải nộp: tự tính và nộp tiền chậm nộp 0,03%/ngày trên số thuế tăng.','Kết xuất và nộp như tờ khai thường.'],
 rows:[['01/KHBS','Tờ khai bổ sung'],['01-1/KHBS','Bản giải trình khai bổ sung'],['Tiền chậm nộp','Tính từ ngày tiếp theo ngày hết hạn nộp thuế của kỳ sai đến ngày nộp']],
 note:'Riêng thuế GTGT, nhiều trường hợp điều chỉnh có thể kê khai vào kỳ phát hiện qua phụ lục 01-2/GTGT; đối chiếu hướng dẫn tại Thông tư 89/2026/TT-BTC.'}];
let tkc='gtgt';
function kekhai(){
 $('#tkt').innerHTML=TK.map(x=>`<button role="tab" aria-selected="${x.id===tkc}" data-tk="${x.id}">${esc(x.n)}</button>`).join('');
 const x=TK.find(y=>y.id===tkc);
 $('#tkbody').innerHTML=`<div class="tk"><div><h2>${esc(x.n)} – ${esc(x.t)}</h2><p class="mut">Đường dẫn trên HTKK: ${esc(x.menu)}</p><h3>Các bước lập</h3><ol class="st2">${x.steps.map(t=>`<li>${esc(t)}</li>`).join('')}</ol><h3>Chỉ tiêu cần chú ý</h3><div class="scroll"><table><tbody>${x.rows.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table></div><div class="note">${esc(x.note)}</div>${['tncn','qtt','cn'].includes(x.id)?'<p><a href="#ke-khai-tncn" style="color:var(--b);font-weight:600">Mở công cụ tính thuế TNCN từ tiền lương →</a></p>':''}</div><div class="facts"><div><small>Ai phải nộp</small><b>${esc(x.who)}</b></div><div><small>Kỳ khai</small><b>${esc(x.ky)}</b></div><div><small>Hạn nộp</small><b>${esc(x.han)}</b></div><div><small>Cần người kèm?</small><b><a href="#lien-he" style="color:var(--b)">Học kèm 1-1 trên tờ khai của bạn</a></b></div></div></div>`;
}
const BR=[[10,.05],[30,.10],[60,.20],[100,.30],[Infinity,.35]];
const num=v=>+String(v).replace(/[^\d]/g,'')||0,fmt=n=>Math.round(n).toLocaleString('vi-VN');
function pit(ti){let t=0,lo=0,parts=[];for(const[hi,r]of BR){const cap=hi*1e6,seg=Math.max(0,Math.min(ti,cap)-lo);parts.push(seg*r);t+=seg*r;lo=cap;if(ti<=cap)break}return{t,parts}}
function calc(){
 const g=num($('#c-g').value),b=num($('#c-b').value),d=Math.max(0,+$('#c-d').value||0),m=num($('#c-m').value);
 const ins=b*.105,ded=15.5e6+d*6.2e6,ti=Math.max(0,g-m-ins-ded),{t,parts}=pit(ti),net=g-ins-t,mx=Math.max(...parts,1),lbl=['Bậc 1 · 5%','Bậc 2 · 10%','Bậc 3 · 20%','Bậc 4 · 30%','Bậc 5 · 35%'];
 $('#c-out').innerHTML=`<div class="mut">Thuế TNCN mỗi tháng</div><div class="big">${fmt(t)} đ</div><div class="scroll" style="margin-top:16px"><table><tbody><tr><td>Tổng thu nhập</td><td style="text-align:right">${fmt(g)}</td></tr><tr><td>Thu nhập miễn thuế</td><td style="text-align:right">−${fmt(m)}</td></tr><tr><td>Bảo hiểm NLĐ đóng (10,5%)</td><td style="text-align:right">−${fmt(ins)}</td></tr><tr><td>Giảm trừ gia cảnh (${d} NPT)</td><td style="text-align:right">−${fmt(ded)}</td></tr><tr><td><b>Thu nhập tính thuế</b></td><td style="text-align:right"><b>${fmt(ti)}</b></td></tr><tr><td><b>Thực nhận (net)</b></td><td style="text-align:right"><b>${fmt(net)}</b></td></tr></tbody></table></div><div class="brk">${t?parts.map((p,i)=>`<div><span>${lbl[i]}</span><span class="b"><i style="width:${p/mx*100}%"></i></span><em>${fmt(p)}</em></div>`).join(''):'<p class="mut">Thu nhập tính thuế bằng 0 – chưa phải nộp thuế.</p>'}</div>`;
 $('#c-out').dataset.txt=`Thu nhập ${fmt(g)}đ; BH ${fmt(ins)}đ; giảm trừ ${fmt(ded)}đ; TN tính thuế ${fmt(ti)}đ; thuế TNCN ${fmt(t)}đ/tháng; thực nhận ${fmt(net)}đ.`;
}
$('#c-tbl').innerHTML=BR.map(([hi,r],i)=>{const lo=i?BR[i-1][0]:0;return `<tr><td>${i+1}</td><td>${hi===Infinity?'Trên '+lo+' triệu':(lo?'Trên '+lo+' đến ':'Đến ')+hi+' triệu'}</td><td>${Math.round(r*100)}%</td><td>${i===0?'TNTT × 5%':`${fmt(pit(lo*1e6).t)} + (TNTT − ${lo} tr) × ${Math.round(r*100)}%`}</td></tr>`}).join('');
const WD=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
const HOL={'2027-01-01':'Tết Dương lịch','2027-02-04':'Nghỉ Tết Nguyên đán','2027-02-05':'Nghỉ Tết Nguyên đán','2027-02-06':'Nghỉ Tết Nguyên đán','2027-02-07':'Nghỉ Tết Nguyên đán','2027-02-08':'Nghỉ Tết Nguyên đán','2027-02-09':'Nghỉ Tết Nguyên đán','2027-02-10':'Nghỉ Tết Nguyên đán','2027-04-16':'Giỗ Tổ Hùng Vương','2027-04-30':'Ngày Chiến thắng 30/4','2027-05-01':'Quốc tế Lao động','2027-05-03':'Nghỉ bù 1/5 (dự kiến)','2027-09-02':'Quốc khánh','2027-09-03':'Nghỉ Quốc khánh','2027-11-24':'Ngày Văn hóa Việt Nam (dự kiến)'};
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dm=d=>`${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`;
function adj(d0){const d=new Date(d0);let why='';while(d.getDay()===0||d.getDay()===6||HOL[ymd(d)]){if(!why)why=HOL[ymd(d)]||(d.getDay()===0?'Chủ nhật':'Thứ Bảy');d.setDate(d.getDate()+1)}return{d,why}}
function genYear(y){
 const out=[],push=(raw,ty,n,p)=>{const a=adj(raw);out.push({ty,n,p,raw,d:a.d,why:a.why})};
 for(let m=0;m<12;m++){const k=new Date(y,m-1,1);push(new Date(y,m,20),'thang','Tờ khai thuế GTGT tháng (01/GTGT) và nộp thuế',`Kỳ tháng ${k.getMonth()+1}/${k.getFullYear()}`)}
 for(const m of [0,3,6,9]){const q=new Date(y,m-3,1),lab=`Quý ${Math.floor(q.getMonth()/3)+1}/${q.getFullYear()}`;push(new Date(y,m+1,0),'quy','Tờ khai GTGT quý (01/GTGT), khấu trừ TNCN quý (05/KK-TNCN), tạm nộp thuế TNDN',lab)}
 push(new Date(y,3,0),'nam','Quyết toán TNDN (03/TNDN), quyết toán TNCN (05/QTT-TNCN), báo cáo tài chính năm',`Năm ${y-1}`);
 push(new Date(y,4,0),'nam','Cá nhân tự quyết toán TNCN (02/QTT-TNCN)',`Năm ${y-1}`);
 return out.sort((a,b)=>a.d-b.d);
}
const today0=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
function nextDeadlines(){const t0=today0();return[...genYear(t0.getFullYear()),...genYear(t0.getFullYear()+1)].filter(o=>o.d>=t0).map(o=>({...o,days:Math.round((o.d-t0)/864e5)}))}
let lf='';
function deadlines(){
 $('#dl').innerHTML=nextDeadlines().slice(0,4).map(o=>`<div><div class="mut">${esc(o.p)}</div><div class="d">${o.d.getDate()}/${o.d.getMonth()+1}<small> /${o.d.getFullYear()}</small></div><b>${esc(o.n)}</b><div class="mut">${o.days?'Còn '+o.days+' ngày':'Hôm nay'}</div></div>`).join('');
 const F=[['','Tất cả'],['thang','Hằng tháng'],['quy','Hằng quý'],['nam','Quyết toán năm']];
 $('#lf').innerHTML=F.map(([k,v])=>`<button aria-pressed="${k===lf}" data-lf="${k}">${v}</button>`).join('');
 const t0=today0(),all=genYear(2027),nx=all.find(o=>o.d>=t0),xs=all.filter(o=>!lf||o.ty===lf);
 const byM={};xs.forEach(o=>{const k=o.d.getMonth()+'-'+o.d.getFullYear();(byM[k]=byM[k]||[]).push(o)});
 $('#cal').innerHTML=Object.values(byM).map(g=>`<div class="mon"><h3>Tháng ${g[0].d.getMonth()+1}/${g[0].d.getFullYear()}</h3>${g.map(o=>`<div class="dlr${o.d<t0?' past':''}${o===nx?' next':''}"><div class="dd">${dm(o.d).slice(0,5)}<small>${WD[o.d.getDay()]}</small></div><div><b>${esc(o.n)}</b><span class="k">${esc(o.p)}</span>${o.why?`<br><span class="mv">Hạn gốc ${dm(o.raw)} trùng ${esc(o.why)}, lùi sang ${dm(o.d)}</span>`:''}</div></div>`).join('')}</div>`).join('');
 $('#hol').innerHTML=Object.entries(HOL).map(([d,n])=>`<span>${d.slice(8)}/${d.slice(5,7)} · ${esc(n)}</span>`).join('');
}
const EXTC={pdf:'#e5383b',doc:'#1747d1',docx:'#1747d1',xls:'#137a3f',xlsx:'#137a3f',csv:'#137a3f',ppt:'#f26b1d',pptx:'#f26b1d',zip:'#5a6275',rar:'#5a6275'};
const SAMPLE=[{id:'',title:'Tờ khai thuế GTGT 01/GTGT (mẫu Thông tư 89/2026)',catName:'Biểu mẫu thuế GTGT',cat:'gtgt',desc:'Mẫu tờ khai kèm giải thích các chỉ tiêu, dùng cho kỳ tính thuế từ 01/7/2026.',ext:'xlsx',size:'86 KB',date:'2026-12-10',downloads:0,pinned:true},{id:'',title:'Tờ khai quyết toán thuế TNCN 05/QTT-TNCN',catName:'Biểu mẫu thuế TNCN',cat:'tncn',desc:'Tờ khai và các phụ lục 05-1, 05-2, 05-3 cho quyết toán năm 2026.',ext:'xlsx',size:'120 KB',date:'2026-12-08',downloads:0},{id:'',title:'Sổ Nhật ký chung và Sổ cái trên Excel',catName:'Mẫu sổ Excel',cat:'excel',desc:'File Excel tự lên sổ cái và bảng cân đối số phát sinh.',ext:'xlsx',size:'240 KB',date:'2026-12-05',downloads:0}];
// Biểu mẫu có sẵn trong web (thư mục assets/mau), hiện cùng các biểu mẫu chủ web đăng ở trang quản trị
const MAU=[
 {url:'assets/mau/BCTC-nam-TT99.xlsx',title:'Bộ báo cáo tài chính năm B01, B02, B03-DN (Thông tư 99)',catName:'Báo cáo tài chính',cat:'bctc',desc:'Excel có sẵn công thức: tình hình tài chính, kết quả kinh doanh, lưu chuyển tiền tệ trực tiếp và gián tiếp, kèm dòng kiểm tra khớp số.',ext:'xlsx',size:'30 KB',date:'2026-12-29',pinned:true},
 {url:'assets/mau/Thuyet-minh-B09-DN-TT99.docx',title:'Bản thuyết minh báo cáo tài chính năm B09-DN (Thông tư 99)',catName:'Báo cáo tài chính',cat:'bctc',desc:'Word, đầy đủ các phần và bảng của mẫu, điền trực tiếp.',ext:'docx',size:'88 KB',date:'2026-12-29'},
 {url:'assets/mau/BCTC-giua-nien-do-TT99.xlsx',title:'Báo cáo tài chính giữa niên độ dạng đầy đủ và tóm lược (Thông tư 99)',catName:'Báo cáo tài chính',cat:'bctc',desc:'Excel có sẵn công thức: B01a, B02a, B03a và B01b, B02b, B03b-DN.',ext:'xlsx',size:'37 KB',date:'2026-12-29'},
 {url:'assets/mau/Thuyet-minh-B09a-DN-TT99.docx',title:'Bản thuyết minh báo cáo tài chính chọn lọc B09a-DN (Thông tư 99)',catName:'Báo cáo tài chính',cat:'bctc',desc:'Word, dùng cho báo cáo tài chính giữa niên độ.',ext:'docx',size:'32 KB',date:'2026-12-29'},
 {url:'assets/mau/BCTC-khong-lien-tuc-TT99.xlsx',title:'Báo cáo tài chính khi không hoạt động liên tục B01, B02, B03-DNKLT (Thông tư 99)',catName:'Báo cáo tài chính',cat:'bctc',desc:'Excel có sẵn công thức, dùng khi doanh nghiệp chuẩn bị giải thể, phá sản, chấm dứt hoạt động.',ext:'xlsx',size:'27 KB',date:'2026-12-29'},
 {url:'assets/mau/Thuyet-minh-B09-DNKLT-TT99.docx',title:'Bản thuyết minh khi không hoạt động liên tục B09-DNKLT (Thông tư 99)',catName:'Báo cáo tài chính',cat:'bctc',desc:'Word, đi kèm bộ báo cáo của doanh nghiệp không hoạt động liên tục.',ext:'docx',size:'82 KB',date:'2026-12-29'}];
let FILES=null,FSAMPLE=false;
async function loadFiles(){
 if(FILES)return FILES;
 try{const r=await fetch('api.php',{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json();FILES=[...MAU,...j.docs];if(!$('#fc2').dataset.ok){$('#fc2').innerHTML+=[{id:'bctc',name:'Báo cáo tài chính'},...j.cats].map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');$('#fc2').dataset.ok=1}}
 catch(e){FILES=[...MAU,...SAMPLE];FSAMPLE=true;if(!$('#fc2').dataset.ok){$('#fc2').innerHTML+=[...new Set(FILES.map(d=>d.cat))].map(c=>`<option value="${c}">${esc(FILES.find(d=>d.cat===c).catName)}</option>`).join('');$('#fc2').dataset.ok=1}}
 return FILES;
}
const dmy=s=>{const[y,m,d]=String(s).split('-');return `${d}/${m}/${y}`};
const fileCard=d=>`<div class="fi"><div class="ic" style="background:${EXTC[d.ext]||'#34466e'}">${esc(String(d.ext).toUpperCase())}</div><div><b>${esc(d.title)}</b>${d.desc?`<p>${esc(d.desc)}</p>`:''}<div class="mt">${d.pinned?'<span class="pin">Nổi bật</span>':''}<span>${esc(d.catName)}</span><span>${esc(d.size)}</span><span>${dmy(d.date)}</span>${d.url?`<a class="btn pri dlb" href="${esc(d.url)}" download>Tải về</a>`:`<span>${Number(d.downloads)||0} lượt tải</span>`}${d.id?`<a class="btn pri dlb" href="download.php?id=${encodeURIComponent(d.id)}">Tải về</a>`:''}</div></div></div>`;
async function files(){
 const xs=await loadFiles(),q=$('#fq2').value.trim().toLowerCase(),c=$('#fc2').value;
 $('#fnote').textContent=FSAMPLE?'Biểu mẫu không có nút Tải về là ví dụ: kho biểu mẫu thật hiện ra khi website chạy trên hosting và chủ web đăng tại trang quản trị.':'';
 const ys=xs.filter(d=>(!c||d.cat===c)&&(!q||(d.title+' '+d.desc+' '+d.catName).toLowerCase().includes(q)));
 $('#files').innerHTML=ys.map(fileCard).join('')||'<p class="mut">Chưa có biểu mẫu phù hợp.</p>';
}
async function newdocs(){const xs=await loadFiles();$('#newdocs').innerHTML=[...xs].sort((a,b)=>String(b.date).localeCompare(a.date)).slice(0,4).map(d=>`<a href="#bieu-mau"><div class="th" style="aspect-ratio:auto;height:64px;display:grid;place-items:center;color:#fff;font-weight:800;background:${EXTC[d.ext]||'#34466e'}">${esc(String(d.ext).toUpperCase())}</div><div><b>${esc(d.title)}</b><span>${esc(d.catName)}${FSAMPLE&&!d.url?' · ví dụ':''}</span></div></a>`).join('')||'<p class="mut">Sắp cập nhật.</p>'}
let lg='';
function laws(){
 $('#lawtabs').innerHTML=[['','Tất cả'],...LAWG.map(g=>[g.id,g.n])].map(([k,v])=>`<button aria-pressed="${k===lg}" data-lg="${k}">${esc(v)}</button>`).join('');
 $('#laws').innerHTML=LAWG.filter(g=>!lg||g.id===lg).map(g=>`<div class="lg"><h2><i style="background:${g.c}"></i>${esc(g.n)}</h2>${g.new.length?`<div class="new"><b>Điểm cần nắm</b><ul style="margin:6px 0 0;padding-left:1.2em">${g.new.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${g.bai?`<p style="margin:10px 0 0"><a href="${g.bai[0]}" style="color:var(--b);font-weight:600">${esc(g.bai[1])} →</a></p>`:''}</div>`:''}${g.docs.map(d=>`<div class="law"><div class="no"><a href="${VB(d.no)}" target="_blank" rel="noopener">${esc(d.no)}</a><small>${d.bh?"Ban hành: "+esc(d.bh):"Hiệu lực: "+esc(d.hl)}</small><small>${GOV[d.no]?"Mở trên "+(GOV[d.no].includes("congbao")?"Công báo Chính phủ":GOV[d.no].includes("chinhphu.vn")?"chinhphu.vn":new URL(GOV[d.no]).hostname)+" ↗":"Tra trên vbpl.vn ↗"}</small><span class="st ${d.st}">${esc(d.stt)}</span></div><div><b>${esc(d.n)}</b>${d.p?`<p>${esc(d.p)}</p>`:""}${d.cm?`<ul class="cmuc">${d.cm.map(x=>`<li><b>Số ${x[0]}</b> ${esc(x[1])}</li>`).join("")}</ul>`:""}</div></div>`).join('')}</div>`).join('');
}
$('#cats').innerHTML=CATS.filter(c=>!['tt99','chu-doanh-nghiep'].includes(c.id)).map(c=>`<a href="#cm-${c.id}" data-cm="${c.id}">${c.n}</a>`).join('');
$('#q-a').innerHTML=Object.values(AUD).map(v=>`<option>${v.n}</option>`).join('');
$('#q-c').innerHTML='<optgroup label="Học kèm 1-1">'+COURSES.map(c=>`<option>${c.n}</option>`).join('')+'<option>Kèm giải quyết việc đang vướng</option></optgroup><optgroup label="Dịch vụ">'+SVC.map(c=>`<option>${c.n}</option>`).join('')+'<option>Tư vấn dịch vụ kế toán – thuế</option></optgroup><option>Chưa biết chọn, cần tư vấn</option>';
function route(){
 if(location.hash==='#trac-nghiem'){nh='kt';pm='tn';history.replaceState(null,'','#luyen')}
 const ALIAS={'tu-dien':'van-ban-luat','lo-trinh':'khoa-hoc','hoc-kem':'khoa-hoc','luat-moi':'van-ban-luat','cong-cu':'cm-thue-tncn','tai-lieu':'bieu-mau','ke-khai-tncn':'cm-thue-tncn'};
 const h0=(location.hash||'#home').slice(1),h=ALIAS[h0]||h0;let v=h.startsWith('bai-')?'bai':h.startsWith('cm-')?'cm':h;
 if(h==='cm-chu-doanh-nghiep'){location.replace('chu-doanh-nghiep.html');return}
 if(!document.getElementById('v-'+v))v='home';
 document.querySelectorAll('.view').forEach(s=>s.hidden=s.id!=='v-'+v);
 document.querySelectorAll('nav.main a,.sticky a').forEach(a=>a.classList.toggle('on',a.dataset.r===v||a.dataset.r===h));
 document.querySelectorAll('.cats a').forEach(a=>a.classList.toggle('on',v==='cm'&&a.dataset.cm===h.slice(3)||v==='bai'&&byId[h.slice(4)]&&a.dataset.cm===catOf(h.slice(4)).id));
 $('#nav').classList.remove('open');$('#mnu').setAttribute('aria-expanded','false');
 ({home,luyen:practice,toi:me,'khoa-hoc':()=>{path();courses()},'dich-vu':services,'ke-khai':kekhai,'lich-thue':deadlines,'van-ban-luat':laws,'bieu-mau':files}[v]||(()=>{}))();
 if(v==='bai')lesson(h.slice(4));if(v==='cm')cm(h.slice(3));
 if(['ke-khai-tncn','cong-cu','hoc-kem'].includes(h0))setTimeout(()=>$('#'+(h0==='cong-cu'?'ke-khai-tncn':h0)).scrollIntoView(),0);else window.scrollTo(0,0);
}
document.addEventListener('ics',icsFile);
document.addEventListener('click',e=>{
 const p=e.target.closest('[data-p]');if(p){curPath=p.dataset.p;try{localStorage.setItem('ktnv-path',curPath)}catch(_){};if(p.tagName==='BUTTON')path()}
 const pmb=e.target.closest('[data-pm]');if(pmb){pm=pmb.dataset.pm;S=null;TS=null;practice()}
 const nhb=e.target.closest('[data-nh]');if(nhb){nh=nhb.dataset.nh;S=null;TS=null;practice()}
 const g=e.target.closest('[data-lg]');if(g){lg=g.dataset.lg;laws()}
 const f=e.target.closest('[data-lf]');if(f){lf=f.dataset.lf;deadlines()}
 const t=e.target.closest('[data-tk]');if(t){tkc=t.dataset.tk;kekhai()}
 const z=e.target.closest('[data-qz]');if(z){if(z.dataset.qz==='reset')quiz(0);else{const[st,j]=z.dataset.qz.split(':').map(Number);qa[st]=QZ[st].o[j][1];quiz(st+1)}}
 const c=e.target.closest('[data-c]');if(c)setTimeout(()=>{$('#q-c').value=c.dataset.c},0);
});
$('#hsf').addEventListener('submit',e=>{e.preventDefault();const q=$('#hsq').value;if(q.trim())search(q)});
$('#mnu').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#mnu').setAttribute('aria-expanded',o)};
$('#fq2').oninput=files;$('#fc2').onchange=files;
['#c-g','#c-b','#c-d','#c-m'].forEach(s=>$(s).addEventListener('input',calc));
['#c-g','#c-b','#c-m'].forEach(s=>$(s).addEventListener('blur',e=>{e.target.value=fmt(num(e.target.value))}));
$('#c-run').onclick=calc;
$('#c-copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#c-out').dataset.txt||'');$('#c-copy').textContent='Đã sao chép'}catch(e){$('#c-copy').textContent='Không sao chép được'}setTimeout(()=>$('#c-copy').textContent='Sao chép kết quả',1800)};
$('#fq').addEventListener('submit',e=>{e.preventDefault();$('#q-r').textContent=`Cảm ơn ${$('#q-n').value.trim()}. Trang chưa nối máy chủ nhận đăng ký nên thông tin chưa được gửi đi. Vui lòng gọi hoặc nhắn Zalo 0901 455 988 trong giờ làm việc.`});
// ================= APP HỌC: luyện tập, tờ khai, tài khoản, nhắc hạn =================
const ACC=[
['111','Tiền mặt','ts'],['112','Tiền gửi không kỳ hạn','ts'],['131','Phải thu của khách hàng','ts'],['133','Thuế GTGT được khấu trừ','ts'],['141','Tạm ứng','ts'],
['152','Nguyên liệu, vật liệu','ts'],['153','Công cụ, dụng cụ','ts'],['155','Sản phẩm','ts'],['156','Hàng hóa','ts'],['211','Tài sản cố định hữu hình','ts'],
['214','Hao mòn tài sản cố định','ts'],['242','Chi phí chờ phân bổ','ts'],
['331','Phải trả cho người bán','no'],['3331','Thuế GTGT phải nộp','no'],['3334','Thuế thu nhập doanh nghiệp','no'],['3335','Thuế thu nhập cá nhân','no'],
['334','Phải trả người lao động','no'],['338','Phải trả, phải nộp khác (bảo hiểm…)','no'],['341','Vay và nợ thuê tài chính','no'],
['411','Vốn đầu tư của chủ sở hữu','vo'],['421','Lợi nhuận sau thuế chưa phân phối','vo'],
['511','Doanh thu bán hàng và cung cấp dịch vụ','dt'],['515','Doanh thu hoạt động tài chính','dt'],['711','Thu nhập khác','dt'],
['632','Giá vốn hàng bán','cp'],['635','Chi phí tài chính','cp'],['641','Chi phí bán hàng','cp'],['642','Chi phí quản lý doanh nghiệp','cp'],['811','Chi phí khác','cp'],['821','Chi phí thuế thu nhập doanh nghiệp','cp'],
['911','Xác định kết quả kinh doanh','kq']];
const ACCG={ts:'Tài sản',no:'Nợ phải trả',vo:'Vốn chủ sở hữu',dt:'Doanh thu, thu nhập',cp:'Chi phí',kq:'Xác định kết quả'};
const accN=c=>(ACC.find(a=>a[0]===c)||[c,c])[1];
// [mã, nghiệp vụ, Nợ, Có, giải thích]
const DK=[
['d01','Rút tiền gửi ngân hàng về nhập quỹ tiền mặt 50.000.000 đ.',['111'],['112'],'Tiền mặt tăng ghi Nợ 111, tiền gửi giảm ghi Có 112.'],
['d02','Nộp 30.000.000 đ tiền mặt vào tài khoản ngân hàng của công ty.',['112'],['111'],'Tiền gửi tăng (Nợ 112), tiền mặt giảm (Có 111).'],
['d03','Chủ sở hữu góp vốn 500.000.000 đ bằng chuyển khoản.',['112'],['411'],'Tài sản (tiền gửi) tăng, vốn chủ sở hữu tăng ghi Có 411.'],
['d04','Mua hàng hóa nhập kho, chưa trả tiền người bán. Giá chưa thuế 100.000.000 đ, thuế GTGT 10%.',['156','133'],['331'],'Nợ 156: 100 tr; Nợ 133: 10 tr; Có 331: 110 tr.'],
['d05','Chuyển khoản trả nợ người bán 110.000.000 đ.',['331'],['112'],'Nợ phải trả giảm ghi Nợ 331, tiền gửi giảm ghi Có 112.'],
['d06','Bán hàng thu bằng chuyển khoản. Giá bán chưa thuế 80.000.000 đ, thuế GTGT 10%. (Chỉ ghi bút toán doanh thu)',['112'],['511','3331'],'Nợ 112: 88 tr; Có 511: 80 tr; Có 3331: 8 tr.'],
['d07','Xuất kho hàng hóa để giao cho khách, giá vốn 60.000.000 đ.',['632'],['156'],'Ghi nhận giá vốn Nợ 632, hàng hóa giảm Có 156.'],
['d08','Bán hàng chưa thu tiền khách, tổng thanh toán 55.000.000 đ gồm thuế GTGT 10%.',['131'],['511','3331'],'Nợ 131: 55 tr; Có 511: 50 tr; Có 3331: 5 tr.'],
['d09','Khách hàng chuyển khoản trả nợ tiền hàng 55.000.000 đ.',['112'],['131'],'Tiền gửi tăng, khoản phải thu giảm ghi Có 131.'],
['d10','Mua công cụ dụng cụ nhập kho, trả bằng tiền mặt. Giá chưa thuế 6.000.000 đ, thuế GTGT 10%.',['153','133'],['111'],'Nợ 153: 6 tr; Nợ 133: 0,6 tr; Có 111: 6,6 tr.'],
['d11','Mua máy móc (tài sản cố định) đưa ngay vào sử dụng, chuyển khoản. Giá chưa thuế 200.000.000 đ, thuế GTGT 10%.',['211','133'],['112'],'Nợ 211: 200 tr; Nợ 133: 20 tr; Có 112: 220 tr.'],
['d12','Trích khấu hao tài sản cố định dùng ở bộ phận quản lý doanh nghiệp 4.000.000 đ.',['642'],['214'],'Chi phí quản lý tăng (Nợ 642), hao mòn lũy kế tăng (Có 214).'],
['d13','Trích khấu hao tài sản cố định dùng cho bộ phận bán hàng 2.500.000 đ.',['641'],['214'],'Chi phí bán hàng Nợ 641, hao mòn Có 214.'],
['d14','Tính tiền lương phải trả cho nhân viên quản lý tháng này 60.000.000 đ.',['642'],['334'],'Chi phí quản lý Nợ 642, phải trả người lao động Có 334.'],
['d15','Tính tiền lương phải trả nhân viên bán hàng 40.000.000 đ.',['641'],['334'],'Chi phí bán hàng Nợ 641, phải trả người lao động Có 334.'],
['d16','Trích bảo hiểm bắt buộc phần doanh nghiệp đóng, tính vào chi phí quản lý doanh nghiệp.',['642'],['338'],'Phần doanh nghiệp đóng là chi phí (Nợ 642), phải nộp cơ quan bảo hiểm (Có 338).'],
['d17','Khấu trừ vào lương phần bảo hiểm bắt buộc người lao động phải đóng (10,5%).',['334'],['338'],'Giảm khoản phải trả người lao động (Nợ 334), tăng khoản phải nộp bảo hiểm (Có 338).'],
['d18','Khấu trừ thuế thu nhập cá nhân từ tiền lương của nhân viên.',['334'],['3335'],'Nợ 334, Có 3335: doanh nghiệp giữ lại để nộp thay người lao động.'],
['d19','Chuyển khoản trả lương cho nhân viên.',['334'],['112'],'Nợ phải trả người lao động giảm, tiền gửi giảm.'],
['d20','Chuyển khoản nộp tiền bảo hiểm bắt buộc cho cơ quan bảo hiểm.',['338'],['112'],'Nợ 338 (giảm khoản phải nộp), Có 112.'],
['d21','Chuyển khoản nộp số thuế TNCN đã khấu trừ của nhân viên.',['3335'],['112'],'Nợ 3335, Có 112.'],
['d22','Chi tiền mặt tạm ứng cho nhân viên đi công tác 5.000.000 đ.',['141'],['111'],'Tạm ứng là khoản phải thu nhân viên (Nợ 141), tiền mặt giảm (Có 111).'],
['d23','Nhân viên quản lý thanh toán tạm ứng công tác phí 5.000.000 đ, chứng từ không có thuế GTGT.',['642'],['141'],'Chi phí quản lý Nợ 642, xóa khoản tạm ứng Có 141.'],
['d24','Chuyển khoản trả tiền điện văn phòng. Giá chưa thuế 3.000.000 đ, thuế GTGT 10%.',['642','133'],['112'],'Nợ 642: 3 tr; Nợ 133: 0,3 tr; Có 112: 3,3 tr.'],
['d25','Chuyển khoản trả trước tiền thuê văn phòng 12 tháng cho chủ nhà là cá nhân, 120.000.000 đ.',['242'],['112'],'Khoản trả trước dùng cho nhiều kỳ ghi Nợ 242, sau đó phân bổ dần.'],
['d26','Phân bổ tiền thuê văn phòng của tháng này vào chi phí quản lý, 10.000.000 đ.',['642'],['242'],'Nợ 642, Có 242.'],
['d27','Vay ngân hàng 300.000.000 đ, tiền đã về tài khoản.',['112'],['341'],'Tiền gửi tăng, khoản vay tăng ghi Có 341.'],
['d28','Chuyển khoản trả lãi vay ngân hàng tháng này 2.000.000 đ.',['635'],['112'],'Lãi vay là chi phí tài chính (Nợ 635).'],
['d29','Ngân hàng báo có tiền lãi tiền gửi 300.000 đ.',['112'],['515'],'Lãi tiền gửi là doanh thu hoạt động tài chính (Có 515).'],
['d30','Mua nguyên vật liệu nhập kho, chuyển khoản. Giá chưa thuế 40.000.000 đ, thuế GTGT 10%.',['152','133'],['112'],'Nợ 152: 40 tr; Nợ 133: 4 tr; Có 112: 44 tr.'],
['d31','Cuối kỳ khấu trừ thuế GTGT đầu vào với thuế GTGT đầu ra (đầu ra lớn hơn đầu vào).',['3331'],['133'],'Nợ 3331, Có 133 theo số thuế đầu vào được khấu trừ.'],
['d32','Chuyển khoản nộp thuế GTGT còn phải nộp của kỳ.',['3331'],['112'],'Nợ 3331, Có 112.'],
['d33','Thanh lý một tài sản cố định, thu tiền mặt. Giá bán chưa thuế 20.000.000 đ, thuế GTGT 10%. (Chỉ ghi phần thu)',['111'],['711','3331'],'Nợ 111: 22 tr; Có 711: 20 tr; Có 3331: 2 tr.'],
['d34','Nộp tiền phạt vi phạm hành chính bằng tiền mặt 5.000.000 đ.',['811'],['111'],'Tiền phạt hành chính ghi chi phí khác (Nợ 811).'],
['d35','Xác định số thuế TNDN tạm nộp của quý.',['821'],['3334'],'Chi phí thuế TNDN Nợ 821, thuế phải nộp Có 3334.'],
['d36','Cuối kỳ kết chuyển doanh thu bán hàng để xác định kết quả.',['511'],['911'],'Doanh thu có số dư bên Có, kết chuyển bằng cách ghi Nợ 511, Có 911.'],
['d37','Cuối kỳ kết chuyển giá vốn hàng bán.',['911'],['632'],'Chi phí kết chuyển: Nợ 911, Có 632.'],
['d38','Cuối kỳ kết chuyển chi phí quản lý doanh nghiệp.',['911'],['642'],'Nợ 911, Có 642.'],
['d39','Cuối kỳ kết chuyển lãi sau thuế của kỳ.',['911'],['421'],'Có lãi: Nợ 911, Có 421.'],
['d40','Mua hàng hóa nhập kho, trả bằng tiền mặt. Giá chưa thuế 15.000.000 đ, thuế GTGT 10%.',['156','133'],['111'],'Nợ 156: 15 tr; Nợ 133: 1,5 tr; Có 111: 16,5 tr.'],
['d41','Trả lại một phần hàng đã mua cho người bán (chưa trả tiền). Giá chưa thuế 10.000.000 đ, thuế GTGT 10%.',['331'],['156','133'],'Nợ 331: 11 tr; Có 156: 10 tr; Có 133: 1 tr.'],
['d42','Chuyển khoản ứng trước tiền hàng cho người bán 20.000.000 đ.',['331'],['112'],'Ứng trước cho người bán ghi Nợ 331.'],
['d43','Khách hàng chuyển khoản ứng trước tiền mua hàng 30.000.000 đ.',['112'],['131'],'Khách ứng trước ghi Có 131.'],
['d44','Nhập kho thành phẩm do doanh nghiệp tự sản xuất hoàn thành, giá thành 70.000.000 đ.',['155'],['154'],'Nợ 155, Có 154 (chi phí sản xuất kinh doanh dở dang).']];
ACC.push(['154','Chi phí sản xuất, kinh doanh dở dang','ts']);ACC.sort((a,b)=>a[0].localeCompare(b[0]));

// ---- tiến độ học (lưu trên máy, đồng bộ khi đăng nhập) ----
let P={xp:0,streak:0,last:'',best:0,dk:{ok:0,n:0},wrong:{},tk:{gtgt:{ok:0,n:0},tncn:{ok:0,n:0}},tn:{},nk:{},bt:{},btd:{},daily:null,rem:0};
try{Object.assign(P,JSON.parse(localStorage.getItem('ktnv-app')||'{}'))}catch(e){}
const saveP=()=>{try{localStorage.setItem('ktnv-app',JSON.stringify(P))}catch(e){};syncSoon()};
const dayStr=(d=new Date())=>ymd(d);
const addDay=(s,n)=>{const d=new Date(s+'T00:00:00');d.setDate(d.getDate()+n);return ymd(d)};
const streakNow=()=>P.last===dayStr()||P.last===addDay(dayStr(),-1)?P.streak:0;
function rng(seed){let h=1779033703^seed.length;for(let i=0;i<seed.length;i++){h=Math.imul(h^seed.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
const shuffle=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

// ---- Luyện định khoản ----
let nh='kt',pm='tn',S=null; // nh: nhánh kt (kế toán) hoặc th (thuế); pm: tn, dk, bt, tra, cg
// S: phiên đang làm {mode,ids,i,ok,pick:{no:[],co:[]},checked}
function newDaily(){
 const d=dayStr();if(P.daily&&P.daily.day===d)return P.daily;
 const wr=Object.entries(P.wrong).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).filter(id=>DK.some(q=>q[0]===id)).slice(0,2);
 const rest=shuffle(DK.map(q=>q[0]).filter(id=>!wr.includes(id)),rng(d)).slice(0,5-wr.length);
 P.daily={day:d,ids:shuffle([...wr,...rest],rng(d+'x')),i:0,ok:0,fin:0};saveP();return P.daily;
}
function practice(){
 const k=$('#lu-tabs');k.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.pm===pm));
 luStats();
 $('#lu-nh').querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.nh===nh));k.hidden=nh!=='kt';
 if(nh==='th')tkHome();else ({tn:tnHome,dk:dkHome,bt:btHome,tra:()=>{traTk='';traHome()},cg:()=>{cgId='';cgHome()}}[pm])();
}
function luStats(){
 const tp=TNA.filter(c=>((P.tn||{})[c.id]||0)>=80).length;
 $('#lu-stats').innerHTML=`<div><b>🔥 ${streakNow()}</b><span>ngày liên tiếp</span></div><div><b>${P.xp}</b><span>điểm XP</span></div><div><b>${tp}/${TNA.length}</b><span>phần trắc nghiệm đạt</span></div><div><b>${P.dk.n?Math.round(P.dk.ok/P.dk.n*100):0}%</b><span>định khoản đúng</span></div>`;
}
function dkHome(){
 const dl=newDaily(),fin=dl.fin;
 $('#lu-body').innerHTML=`<div class="lu-card"><span class="tagx">Bài luyện hôm nay · ${dl.ids.length} nghiệp vụ</span><h2>${fin?'Hoàn thành bài hôm nay 🎉':'Định khoản 5 nghiệp vụ trong 5 phút'}</h2>
 <p class="mut">${fin?`Bạn đúng ${dl.ok}/${dl.ids.length} câu. Quay lại ngày mai để giữ chuỗi ngày học.`:'Chọn tài khoản ghi Nợ, ghi Có cho từng nghiệp vụ. Câu sai hôm trước sẽ được ôn lại.'}</p>
 <div class="dots">${dl.ids.map((_,i)=>`<i class="${i<dl.i?'on':''}"></i>`).join('')}</div>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">${fin?'':`<button class="btn pri big" id="lu-go">${dl.i?'Làm tiếp':'Bắt đầu'}</button>`}<button class="btn" id="lu-free">Luyện nhanh, chỉ chọn tài khoản</button></div></div>
 ${nkList()}`;
 const go=$('#lu-go');if(go)go.onclick=()=>{S={mode:'daily',ids:dl.ids,i:dl.i,ok:dl.ok,pick:{no:[],co:[]},checked:0};dkQ()};
 $('#lu-body').querySelectorAll('[data-muc]').forEach(b=>b.onclick=()=>{muc=+b.dataset.muc;const y=scrollY;dkHome();window.scrollTo(0,y)});
 $('#lu-body').querySelectorAll('[data-nkt]').forEach(b=>b.onclick=()=>{const t=KT.TN.find(x=>x.id===b.dataset.nkt);nkStart(KT.DK.filter(q=>q[1]===t.id&&(!muc||q[2]===muc)),t.n+(muc?' · '+MUC[muc]:''),dkHome);window.scrollTo(0,0)});
 $('#lu-free').onclick=()=>{S={mode:'free',ids:shuffle(DK.map(q=>q[0])),i:0,ok:0,pick:{no:[],co:[]},checked:0};dkQ()};
}
function dkQ(){
 const q=DK.find(x=>x[0]===S.ids[S.i]);if(!q){dkHome();return}
 const side=s=>`<div class="side"><div class="sh2">${s==='no'?'Nợ':'Có'}</div><div class="chips">${S.pick[s].map(c=>`<button type="button" class="chipx" data-rm="${s}:${c}" ${S.checked?'disabled':''}>${c} · ${esc(accN(c))}${S.checked?'':' ✕'}</button>`).join('')}</div>${S.checked?'':`<button type="button" class="add" data-add="${s}">+ Chọn tài khoản ${s==='no'?'ghi Nợ':'ghi Có'}</button>`}</div>`;
 let fb='';
 if(S.checked){const ok=S.last;fb=`<div class="fbx ${ok?'ok':'no'}"><b>${ok?'Chính xác! +10 XP':'Chưa đúng'}</b><p>Đáp án: ${q[2].map(c=>`Nợ ${c} (${esc(accN(c))})`).join(', ')} / ${q[3].map(c=>`Có ${c} (${esc(accN(c))})`).join(', ')}.</p><p>${esc(q[4])}</p></div>`}
 const n=S.mode==='daily'?S.ids.length:'∞';
 $('#lu-body').innerHTML=`<div class="lu-card"><div class="qbar"><i style="width:${S.mode==='daily'?Math.round(S.i/S.ids.length*100):100}%"></i></div><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap" class="mut"><span>${S.mode==='daily'?'Bài hôm nay':'Luyện tự do'} · Câu ${S.i+1}/${n}</span><span>Đúng ${S.ok}</span></div>
 <h2 class="qtext">${esc(q[1])}</h2><div class="two">${side('no')}${side('co')}</div>${fb}
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">${S.checked?`<button class="btn pri big" id="lu-next">${S.mode==='daily'&&S.i+1>=S.ids.length?'Xem kết quả':'Câu tiếp →'}</button>`:`<button class="btn pri big" id="lu-check" ${S.pick.no.length&&S.pick.co.length?'':'disabled'}>Kiểm tra</button>`}<button class="btn" id="lu-quit">Dừng</button></div></div>`;
 $('#lu-body').querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>pickAcc(b.dataset.add));
 $('#lu-body').querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{const[s,c]=b.dataset.rm.split(':');S.pick[s]=S.pick[s].filter(x=>x!==c);dkQ()});
 $('#lu-quit').onclick=()=>{S=null;dkHome()};
 const ck=$('#lu-check');if(ck)ck.onclick=()=>{
  const same=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x)),ok=same(S.pick.no,q[2])&&same(S.pick.co,q[3]);
  S.checked=1;S.last=ok;P.dk.n++;if(ok){S.ok++;P.dk.ok++;P.xp+=10;if(P.wrong[q[0]]){P.wrong[q[0]]--;if(!P.wrong[q[0]])delete P.wrong[q[0]]}}else P.wrong[q[0]]=(P.wrong[q[0]]||0)+1;
  if(S.mode==='daily'){P.daily.i=S.i+1;P.daily.ok=S.ok}
  saveP();dkQ()};
 const nx=$('#lu-next');if(nx)nx.onclick=()=>{
  S.i++;S.pick={no:[],co:[]};S.checked=0;
  if(S.mode==='daily'&&S.i>=S.ids.length){finishDay();S=null;dkHome();$('#lu-stats').scrollIntoView({block:'nearest'});return}
  if(S.mode==='free'&&S.i>=S.ids.length){S.ids=shuffle(S.ids);S.i=0}
  dkQ()};
}
function touchStreak(){const d=dayStr();if(P.last===d)return;P.streak=P.last===addDay(d,-1)?P.streak+1:1;P.last=d;P.best=Math.max(P.best,P.streak)}
function finishDay(){
 if(P.daily.fin)return;P.daily.fin=1;touchStreak();P.xp+=20;saveP();luStats();
}
function pickAcc(side){
 const box=document.createElement('div');box.className='sheet';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Chọn tài khoản');
 box.innerHTML=`<div class="sheet-in"><div style="display:flex;gap:10px;align-items:center"><input id="acc-q" placeholder="Gõ số hoặc tên tài khoản, ví dụ 133 hoặc thuế" autocomplete="off"><button type="button" class="btn" id="acc-x">Đóng</button></div><div id="acc-l" class="acc-l"></div></div>`;
 document.body.appendChild(box);
 const draw=()=>{const q=$('#acc-q').value.trim().toLowerCase();$('#acc-l').innerHTML=Object.entries(ACCG).map(([g,n])=>{const xs=ACC.filter(a=>a[2]===g&&(!q||a[0].startsWith(q)||a[1].toLowerCase().includes(q)));return xs.length?`<b>${n}</b>`+xs.map(a=>`<button type="button" data-acc="${a[0]}" ${S.pick.no.includes(a[0])||S.pick.co.includes(a[0])?'disabled':''}><code>${a[0]}</code> ${esc(a[1])}</button>`).join(''):''}).join('')||'<p class="mut">Không có tài khoản phù hợp.</p>'};
 const close=()=>{box.remove();document.removeEventListener('keydown',kd)};const kd=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',kd);
 draw();$('#acc-q').oninput=draw;$('#acc-x').onclick=close;box.addEventListener('click',e=>{if(e.target===box)close();const b=e.target.closest('[data-acc]');if(b){S.pick[side].push(b.dataset.acc);close();dkQ()}});
 setTimeout(()=>$('#acc-q').focus(),30);
}

// ---- Thực hành tờ khai (số liệu ngẫu nhiên) ----
let TQ=null,tkm='gtgt';
const tr=(a,b,st=1)=>Math.round((a+Math.random()*(b-a))/st)*st;
function genTK(m){
 if(m==='gtgt'){
  const k22=Math.random()<.5?0:tr(3,25)*1e6,mua10=tr(50,400)*1e6,mua5=Math.random()<.5?tr(10,80)*1e6:0,ban10=tr(80,600)*1e6,ban5=Math.random()<.4?tr(20,150)*1e6:0,ban0=Math.random()<.3?tr(30,200)*1e6:0;
  const vao=mua10*.1+mua5*.05,ra=ban10*.1+ban5*.05,net=ra-vao-k22;
  return{m,k:{k22,mua10,mua5,ban10,ban5,ban0},ask:[['25','[25] Thuế GTGT đầu vào được khấu trừ',vao],['ra','Tổng thuế GTGT của hàng hóa, dịch vụ bán ra',ra],['40','[40] Thuế GTGT còn phải nộp',Math.max(0,net)],['43','[43] Thuế GTGT còn được khấu trừ chuyển kỳ sau',Math.max(0,-net)]],
   steps:[`Thuế đầu vào [25] = ${fmt(mua10)} × 10%${mua5?` + ${fmt(mua5)} × 5%`:''} = ${fmt(vao)}`,`Thuế bán ra = ${fmt(ban10)} × 10%${ban5?` + ${fmt(ban5)} × 5%`:''}${ban0?` + ${fmt(ban0)} × 0%`:''} = ${fmt(ra)}`,`Bán ra − đầu vào − kỳ trước chuyển sang [22] = ${fmt(ra)} − ${fmt(vao)} − ${fmt(k22)} = ${fmt(net)}`,net>=0?`Kết quả dương nên [40] = ${fmt(net)}, [43] = 0`:`Kết quả âm nên [40] = 0, [43] = ${fmt(-net)} chuyển sang kỳ sau`]};
 }
 const g=tr(12,90,.5)*1e6,base=Math.min(g,tr(5,40,.5)*1e6),dep=tr(0,3),ins=base*.105,ded=15.5e6+dep*6.2e6,ti=Math.max(0,g-ins-ded),tax=pit(ti).t;
 return{m,k:{g,base,dep},ask:[['ins','Bảo hiểm bắt buộc người lao động đóng (10,5%)',ins],['ded','Tổng giảm trừ gia cảnh',ded],['ti','Thu nhập tính thuế',ti],['tax','Thuế TNCN phải khấu trừ',tax]],
  steps:[`Bảo hiểm = ${fmt(base)} × 10,5% = ${fmt(ins)}`,`Giảm trừ = 15.500.000 + ${dep} × 6.200.000 = ${fmt(ded)}`,`Thu nhập tính thuế = ${fmt(g)} − ${fmt(ins)} − ${fmt(ded)} = ${fmt(ti)}${ti===0?' (không âm)':''}`,`Thuế theo biểu lũy tiến 5 bậc (5%, 10%, 20%, 30%, 35%) = ${fmt(tax)}`]};
}
function tkHome(){
 if(!TQ||TQ.m!==tkm)TQ=genTK(tkm);
 const k=TQ.k,gt=tkm==='gtgt';
 const data=gt?`<table class="dt"><tbody><tr><td>Kỳ khai</td><td>Quý 1/2027, doanh nghiệp khai theo phương pháp khấu trừ</td></tr><tr><td>[22] Thuế còn được khấu trừ kỳ trước chuyển sang</td><td>${fmt(k.k22)}</td></tr><tr><td>Mua vào chịu thuế 10% (giá chưa thuế)</td><td>${fmt(k.mua10)}</td></tr>${k.mua5?`<tr><td>Mua vào chịu thuế 5% (giá chưa thuế)</td><td>${fmt(k.mua5)}</td></tr>`:''}<tr><td>Bán ra chịu thuế 10% (giá chưa thuế)</td><td>${fmt(k.ban10)}</td></tr>${k.ban5?`<tr><td>Bán ra chịu thuế 5% (giá chưa thuế)</td><td>${fmt(k.ban5)}</td></tr>`:''}${k.ban0?`<tr><td>Hàng xuất khẩu thuế suất 0%</td><td>${fmt(k.ban0)}</td></tr>`:''}</tbody></table><p class="mut" style="font-size:14px">Giả định: mọi hóa đơn mua vào hợp lệ, thanh toán đúng quy định và dùng cho hoạt động chịu thuế.</p>`
 :`<table class="dt"><tbody><tr><td>Tổng thu nhập chịu thuế trong tháng (lương, thưởng)</td><td>${fmt(k.g)}</td></tr><tr><td>Tiền lương làm căn cứ đóng bảo hiểm</td><td>${fmt(k.base)}</td></tr><tr><td>Số người phụ thuộc đã đăng ký</td><td>${k.dep}</td></tr></tbody></table><p class="mut" style="font-size:14px">Nhân viên ký hợp đồng từ 3 tháng trở lên, là cá nhân cư trú. Giảm trừ bản thân 15.500.000 đ, mỗi người phụ thuộc 6.200.000 đ mỗi tháng.</p>`;
 $('#lu-body').innerHTML=`<div class="lu-card"><div class="seg" role="tablist">${[['gtgt','Tờ khai 01/GTGT'],['tncn','Thuế TNCN từ lương']].map(([v,n])=>`<button type="button" role="tab" data-tkm="${v}" aria-selected="${v===tkm}">${n}</button>`).join('')}</div>
 <h2 style="margin-top:14px">${gt?'Tính các chỉ tiêu chính trên tờ khai 01/GTGT':'Tính thuế TNCN tháng cho một nhân viên'}</h2>${data}
 <form id="tk-f" class="tkf">${TQ.ask.map(([id,l])=>`<label>${esc(l)}<input inputmode="numeric" data-ans="${id}" placeholder="Nhập số tiền (đồng)" autocomplete="off"><span class="fbi" id="fbi-${id}"></span></label>`).join('')}
 <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn pri big">Chấm điểm</button><button type="button" class="btn" id="tk-new">Đề khác</button></div></form><div id="tk-res"></div></div>`;
 $('#lu-body').querySelectorAll('[data-tkm]').forEach(b=>b.onclick=()=>{tkm=b.dataset.tkm;TQ=null;tkHome()});
 $('#lu-body').querySelectorAll('[data-ans]').forEach(i=>i.addEventListener('input',()=>{const v=num(i.value);i.value=v?fmt(v):i.value.replace(/[^\d]/g,'')}));
 $('#tk-new').onclick=()=>{TQ=genTK(tkm);tkHome()};
 $('#tk-f').onsubmit=e=>{e.preventDefault();let ok=0;
  TQ.ask.forEach(([id,,v])=>{const inp=document.querySelector(`[data-ans="${id}"]`),a=num(inp.value),good=inp.value.trim()!==''&&Math.abs(a-Math.round(v))<=1000;if(good)ok++;const f=$('#fbi-'+id);f.className='fbi '+(good?'ok':'no');f.textContent=good?'✓ Đúng':'✗ Đáp án: '+fmt(v)});
  const all=ok===TQ.ask.length;P.tk[tkm].n++;if(all){P.tk[tkm].ok++;P.xp+=30}else P.xp+=ok*5;saveP();
  $('#tk-res').innerHTML=`<div class="fbx ${all?'ok':'no'}"><b>${all?'Làm đúng cả tờ khai! +30 XP':`Đúng ${ok}/${TQ.ask.length} chỉ tiêu · +${ok*5} XP`}</b><ol>${TQ.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p><a href="#ke-khai">Xem hướng dẫn lập tờ khai trên HTKK →</a></p></div>`;
  luStats();};
}

// ---- Nhắc hạn nộp thuế ----
function icsFile(){
 const y=Math.max(2027,today0().getFullYear()),list=[...genYear(y),...genYear(y+1)].filter(o=>o.d>=today0()),pad=n=>String(n).padStart(2,'0'),dd=d=>`${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}`,st=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 const ln=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ketoan.net.vn//Lich nop thue//VI','CALSCALE:GREGORIAN','X-WR-CALNAME:Lịch nộp thuế'];
 list.forEach((o,i)=>{const e=new Date(o.d);e.setDate(e.getDate()+1);ln.push('BEGIN:VEVENT',`UID:ktnv-${dd(o.d)}-${i}@ketoan.net.vn`,`DTSTAMP:${st}`,`DTSTART;VALUE=DATE:${dd(o.d)}`,`DTEND;VALUE=DATE:${dd(e)}`,`SUMMARY:Hạn nộp: ${o.n}`.slice(0,140),`DESCRIPTION:${o.p}. Chi tiết: https://ketoan.net.vn/#lich-thue`,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Còn 3 ngày đến hạn nộp thuế','TRIGGER:-P2DT15H','END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Ngày mai đến hạn nộp thuế','TRIGGER:-PT15H','END:VALARM','END:VEVENT')});
 ln.push('END:VCALENDAR');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ln.join('\r\n')],{type:'text/calendar'}));a.download='lich-nop-thue.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
}
async function remindOn(){
 if(!('Notification' in window)){alert('Trình duyệt này chưa hỗ trợ thông báo. Hãy dùng nút “Thêm vào lịch điện thoại”.');return}
 const r=await Notification.requestPermission();P.rem=r==='granted'?1:0;saveP();me();if(P.rem)checkRemind(true);
}
async function checkRemind(force){
 if(!P.rem||!('Notification' in window)||Notification.permission!=='granted')return;
 const k='ktnv-remday',d=dayStr();let seen='';try{seen=localStorage.getItem(k)||''}catch(e){}
 if(seen===d&&!force)return;
 const n=nextDeadlines().filter(o=>o.days<=5);try{localStorage.setItem(k,d)}catch(e){}
 const body=n.length?n.slice(0,2).map(o=>`${o.days?'Còn '+o.days+' ngày':'Hôm nay'} (${o.d.getDate()}/${o.d.getMonth()+1}): ${o.n}`).join('\n'):'Đã bật nhắc hạn. Bạn sẽ được nhắc khi còn 5 ngày đến hạn nộp.';
 if(!n.length&&!force)return;
 try{const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();const opt={body,icon:'icon-192.png',badge:'icon-192.png',tag:'han-nop',data:{url:'./#lich-thue'}};if(reg)reg.showNotification('Lịch nộp thuế',opt);else new Notification('Lịch nộp thuế',opt)}catch(e){}
}

// ---- Cài app ----
let deferredPrompt=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;document.querySelectorAll('.inst').forEach(b=>b.hidden=false)});
addEventListener('appinstalled',()=>{deferredPrompt=null;if($('#v-toi')&&!$('#v-toi').hidden)me()});
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
async function installApp(){if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;me()}else{$('#inst-help').hidden=false;$('#inst-help').scrollIntoView({block:'nearest'})}}
if('serviceWorker' in navigator&&window.top===window&&/^https:|^http:\/\/(localhost|127\.)/.test(location.href))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

// ---- Tài khoản học viên (student.php) ----
let U={ready:0,server:0,user:null,token:''};
async function api(a,body){
 const o=body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,a,token:U.token})}:{};
 const r=await fetch('student.php'+(body?'':'?a='+a),{credentials:'same-origin',cache:'no-store',...o});
 const j=await r.json();if(j.token)U.token=j.token;return j;
}
const progress=()=>({done,xp:P.xp,streak:P.streak,last:P.last,best:P.best,dk:P.dk,tk:P.tk,tn:P.tn||{},nk:P.nk||{},bt:P.bt||{},wrong:P.wrong});
function applyProgress(g){if(!g)return;done=Object.assign({},g.done||{});saveDoneLocal();['xp','streak','last','best','dk','tk','tn','nk','bt','wrong'].forEach(k=>{if(g[k]!==undefined)P[k]=Array.isArray(g[k])?{}:g[k]});try{localStorage.setItem('ktnv-app',JSON.stringify(P))}catch(e){}}
async function initUser(){try{const j=await api('me');U.server=1;U.user=j.user||null;if(U.user){const k=await api('sync',{progress:progress()});if(k.ok&&k.progress)applyProgress(k.progress)}}catch(e){U.server=0}U.ready=1;acctLink();const v=(location.hash||'').slice(1);if(v==='toi')me();if(v==='luyen'&&$('#lu-body [data-tn],#lu-body [data-nkt],#lu-body [data-bt]'))practice()}
let syncT=0;function syncSoon(){if(!U.user)return;clearTimeout(syncT);syncT=setTimeout(async()=>{try{const j=await api('sync',{progress:progress()});if(j.ok&&j.progress)applyProgress(j.progress)}catch(e){}},1200)}
function acctLink(){const a=$('#acct');if(a)a.textContent=U.user?U.user.name.split(' ').slice(-1)[0]:'Đăng nhập'}
function me(){
 const t=$('#toi-body');if(!t)return;const nDone=Object.keys(done).filter(i=>byId[i]).length;
 const stat=`<div class="lu-stats"><div><b>🔥 ${streakNow()}</b><span>ngày liên tiếp (kỷ lục ${P.best})</span></div><div><b>${P.xp}</b><span>điểm XP</span></div><div><b>${nDone}/${L.length}</b><span>bài đã học</span></div><div><b>${TNA.filter(c=>((P.tn||{})[c.id]||0)>=80).length}/${TNA.length}</b><span>phần trắc nghiệm đạt</span></div></div>`;
 let acc;
 if(!U.ready)acc='<p class="mut">Đang tải…</p>';
 else if(!U.server)acc=`<p class="mut">Tài khoản học viên hoạt động khi website chạy trên hosting (ketoan.net.vn). Tiến độ của bạn vẫn được lưu trên thiết bị này.</p>`;
 else if(U.user)acc=`<p style="margin:0 0 6px">Xin chào <b>${esc(U.user.name)}</b> · ${esc(U.user.phone)}</p><p class="mut" style="font-size:14px">Tiến độ học được đồng bộ, đăng nhập trên máy khác vẫn học tiếp được.</p><button class="btn" id="u-out">Đăng xuất</button>`;
 else acc=`<div class="seg" role="tablist"><button type="button" role="tab" data-um="in" aria-selected="${um==='in'}">Đăng nhập</button><button type="button" role="tab" data-um="up" aria-selected="${um==='up'}">Tạo tài khoản</button></div>
  <form id="u-f" class="tkf" style="margin-top:12px">${um==='up'?'<label>Họ và tên<input name="name" required maxlength="60" autocomplete="name"></label>':''}<label>Số điện thoại<input name="phone" required inputmode="tel" autocomplete="tel" pattern="[0-9 .+]{9,15}"></label><label>Mật khẩu ${um==='up'?'(từ 8 ký tự)':''}<input name="pass" type="password" required minlength="${um==='up'?8:1}" autocomplete="${um==='up'?'new-password':'current-password'}"></label>
  <button class="btn pri">${um==='up'?'Tạo tài khoản và lưu tiến độ':'Đăng nhập'}</button><p class="err2" id="u-err" role="alert"></p></form><p class="mut" style="font-size:14px">Tạo tài khoản miễn phí để lưu tiến độ học trên mọi thiết bị. Quên mật khẩu: gọi hoặc nhắn Zalo cho trung tâm để được cấp lại.</p>`;
 const sa=isStandalone(),ios=isIOS();
 t.innerHTML=`<div class="lu-card">${stat}</div>
 <div class="lu-card"><h3>Tài khoản học viên</h3>${acc}</div>
 <div class="lu-card"><h3>Cài app lên điện thoại</h3>${sa?'<p>Bạn đang dùng app Dạy Kèm Kế Toán. ✓</p>':`<p class="mut">Mở nhanh từ màn hình chính, toàn màn hình như app, xem lại bài đã mở khi không có mạng.</p><button class="btn pri inst" ${deferredPrompt||ios?'':'hidden'} id="u-inst">Cài app</button>
  <div id="inst-help" ${deferredPrompt?'hidden':''}><p style="margin:8px 0 4px"><b>${ios?'Trên iPhone, iPad (Safari)':'Trên điện thoại Android (Chrome)'}:</b></p><ol style="margin:0;padding-left:20px">${ios?'<li>Bấm nút Chia sẻ (hình vuông có mũi tên lên).</li><li>Chọn “Thêm vào MH chính”.</li><li>Bấm “Thêm”.</li>':'<li>Bấm nút ⋮ ở góc trên bên phải.</li><li>Chọn “Thêm vào màn hình chính” hoặc “Cài đặt ứng dụng”.</li><li>Bấm “Cài đặt”.</li>'}</ol></div>`}</div>
 <div class="lu-card"><h3>Nhắc hạn nộp thuế</h3><p class="mut">Chọn một hoặc cả hai cách.</p>
  <div class="rm"><div><b>Thêm vào lịch điện thoại</b><span class="mut">Tất cả mốc nộp từ năm 2027, có nhắc trước 3 ngày và trước 1 ngày, kể cả khi không mở app.</span></div><button class="btn" id="u-ics">Tải lịch (.ics)</button></div>
  <div class="rm"><div><b>Thông báo trong app</b><span class="mut">${P.rem&&('Notification' in window)&&Notification.permission==='granted'?'Đang bật: khi mở app trong 5 ngày trước hạn sẽ có thông báo.':'Khi mở app trong 5 ngày trước hạn sẽ có thông báo. Trên iPhone cần cài app trước.'}</span></div>${P.rem&&('Notification' in window)&&Notification.permission==='granted'?'<button class="btn" id="u-remoff">Tắt</button>':'<button class="btn" id="u-rem">Bật</button>'}</div></div>
 <div class="lu-card"><h3>Học kèm 1-1</h3><p class="mut">Cần người kèm làm trên hồ sơ thật? Liên hệ trực tiếp.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn red" href="#lien-he">Đăng ký kèm 1-1</a><a class="btn" href="tel:0901455988">Gọi 0901 455 988</a><a class="btn" href="https://zalo.me/0901455988" target="_blank" rel="noopener">Zalo</a></div></div>
 <p style="text-align:center"><button class="btn" id="u-reset" style="border-color:var(--ln);color:var(--mut)">Xóa tiến độ trên thiết bị này</button></p>`;
 applySettings(SITE.settings);
 t.querySelectorAll('[data-um]').forEach(b=>b.onclick=()=>{um=b.dataset.um;me()});
 const f=$('#u-f');if(f)f.onsubmit=async e=>{e.preventDefault();const fd=Object.fromEntries(new FormData(f)),btn=f.querySelector('button.pri');btn.disabled=true;$('#u-err').textContent='';
  try{const j=await api(um==='up'?'register':'login',{...fd,progress:progress()});if(j.ok){U.user=j.user;applyProgress(j.progress);acctLink();me();practiceRefresh()}else $('#u-err').textContent=j.msg||'Không thực hiện được.'}catch(_){$('#u-err').textContent='Không kết nối được máy chủ.'}btn.disabled=false};
 const o=$('#u-out');if(o)o.onclick=async()=>{try{await api('logout',{})}catch(e){}U.user=null;acctLink();me()};
 const ins=$('#u-inst');if(ins)ins.onclick=installApp;
 $('#u-ics').onclick=icsFile;const rm=$('#u-rem');if(rm)rm.onclick=remindOn;const ro=$('#u-remoff');if(ro)ro.onclick=()=>{P.rem=0;saveP();me()};
 $('#u-reset').onclick=()=>{if(confirm('Xóa toàn bộ tiến độ học, điểm XP và chuỗi ngày trên thiết bị này?')){done={};saveDoneLocal();P={xp:0,streak:0,last:'',best:0,dk:{ok:0,n:0},wrong:{},tk:{gtgt:{ok:0,n:0},tncn:{ok:0,n:0}},tn:{},nk:{},bt:{},btd:{},daily:null,rem:0};try{localStorage.setItem('ktnv-app',JSON.stringify(P))}catch(e){}me()}};
}
let um='up';
const practiceRefresh=()=>{if(!$('#v-luyen').hidden)practice()};
setTimeout(()=>{initUser();checkRemind()},0);

// ---- Trắc nghiệm Nguyên lý kế toán: [câu hỏi, đáp án đúng, [đáp án sai], giải thích] ----
const TN=[
{id:'c1',n:'Tổng quan về kế toán',d:'Đối tượng, nguyên tắc kế toán, kỳ kế toán, đơn vị tiền tệ',q:[
['Phương trình kế toán cơ bản là gì?','Tài sản = Nợ phải trả + Vốn chủ sở hữu',['Tài sản = Doanh thu − Chi phí','Tài sản + Nợ phải trả = Vốn chủ sở hữu','Tài sản = Vốn chủ sở hữu − Nợ phải trả'],'Mọi tài sản đều được hình thành từ hai nguồn: vay, nợ (nợ phải trả) và vốn của chủ sở hữu.'],
['Kỳ kế toán năm của doanh nghiệp dài bao nhiêu?','12 tháng',['6 tháng','24 tháng','Tùy doanh nghiệp, không giới hạn'],'Kỳ kế toán năm là 12 tháng, theo năm dương lịch hoặc 12 tháng tròn do đơn vị chọn và thông báo cho cơ quan tài chính, cơ quan thuế (Luật Kế toán).'],
['Kỳ kế toán năm đầu tiên của doanh nghiệp mới thành lập ngắn hơn bao nhiêu ngày thì được cộng với kỳ kế toán năm tiếp theo?','90 ngày',['30 ngày','60 ngày','180 ngày'],'Kỳ kế toán năm đầu tiên hoặc cuối cùng ngắn hơn 90 ngày được cộng với kỳ liền kề, nhưng tổng không vượt quá 15 tháng.'],
['Doanh nghiệp thu, chi chủ yếu bằng ngoại tệ thì đơn vị tiền tệ trong kế toán là gì?','Được chọn một loại ngoại tệ, nhưng báo cáo tài chính sử dụng tại Việt Nam phải quy đổi ra Đồng Việt Nam',['Bắt buộc dùng Đồng Việt Nam, không có ngoại lệ','Dùng đô la Mỹ cho mọi trường hợp','Tùy từng nghiệp vụ, mỗi nghiệp vụ một loại tiền'],'Đơn vị tiền tệ kế toán là Đồng Việt Nam; đơn vị thu chi chủ yếu bằng ngoại tệ được chọn một ngoại tệ, khi lập báo cáo tài chính dùng tại Việt Nam phải quy đổi ra Đồng.'],
['Theo nguyên tắc giá gốc, tài sản được ghi nhận ban đầu theo giá nào?','Số tiền đã trả hoặc phải trả để có tài sản, gồm cả chi phí đưa tài sản vào trạng thái sẵn sàng sử dụng',['Giá thị trường tại ngày lập báo cáo','Giá bán dự kiến của tài sản','Giá do giám đốc quyết định'],'Giá gốc gồm giá mua và các chi phí liên quan trực tiếp như vận chuyển, lắp đặt, thuế không được hoàn lại.'],
['Bán hàng và giao hàng trong tháng 12, khách hàng trả tiền vào tháng 1 năm sau. Doanh thu được ghi nhận vào tháng nào?','Tháng 12, khi bán hàng',['Tháng 1, khi nhận tiền','Chia đều cho hai tháng','Khi xuất hóa đơn thuế, bất kể ngày giao hàng'],'Nguyên tắc cơ sở dồn tích: nghiệp vụ được ghi sổ khi phát sinh, không căn cứ vào thời điểm thực thu, thực chi tiền.'],
['Giá vốn của số hàng đã bán được ghi vào chi phí cùng kỳ với doanh thu của số hàng đó. Đây là nguyên tắc nào?','Phù hợp',['Thận trọng','Trọng yếu','Nhất quán'],'Nguyên tắc phù hợp: ghi nhận doanh thu thì phải ghi nhận khoản chi phí tương ứng tạo ra doanh thu đó.'],
['Việc nào sau đây thể hiện nguyên tắc thận trọng?','Trích lập dự phòng giảm giá hàng tồn kho khi giá bán ước tính thấp hơn giá gốc',['Ghi tăng giá trị tài sản theo giá thị trường đang lên','Ghi nhận doanh thu ngay khi khách đặt hàng','Hoãn ghi nhận chi phí để lợi nhuận năm nay cao hơn'],'Thận trọng: không đánh giá cao hơn giá trị tài sản và thu nhập, không đánh giá thấp hơn nợ phải trả và chi phí.'],
['Chính sách, phương pháp kế toán đã chọn phải áp dụng thống nhất ít nhất trong bao lâu?','Trong một kỳ kế toán năm',['Trong một tháng','Trong 5 năm','Suốt thời gian hoạt động, không được thay đổi'],'Nguyên tắc nhất quán; nếu thay đổi phải có lý do và trình bày ảnh hưởng trong thuyết minh báo cáo tài chính.'],
['Báo cáo tài chính được lập trên giả định nào?','Doanh nghiệp đang hoạt động liên tục và sẽ tiếp tục hoạt động trong tương lai gần',['Doanh nghiệp sắp giải thể','Giá cả không bao giờ thay đổi','Doanh nghiệp không có khoản nợ nào'],'Giả định hoạt động liên tục; nếu không đúng thì phải lập báo cáo trên cơ sở khác và thuyết minh.'],
['Ai là người sử dụng thông tin kế toán ở BÊN TRONG doanh nghiệp?','Giám đốc doanh nghiệp',['Ngân hàng cho vay','Cơ quan thuế','Nhà đầu tư bên ngoài'],'Ban giám đốc là người dùng bên trong; ngân hàng, cơ quan thuế, nhà đầu tư là người dùng bên ngoài.'],
['Kế toán quản trị chủ yếu cung cấp thông tin cho ai?','Nhà quản lý trong nội bộ doanh nghiệp',['Cơ quan thuế','Cổ đông qua báo cáo tài chính công bố','Kiểm toán nhà nước'],'Kế toán tài chính cung cấp thông tin cho cả bên ngoài qua báo cáo tài chính; kế toán quản trị phục vụ việc ra quyết định nội bộ.']]},
{id:'c2',n:'Tài sản và nguồn vốn',d:'Phân loại tài sản, nợ phải trả, vốn chủ sở hữu; ảnh hưởng của nghiệp vụ',q:[
['Hàng hóa đang tồn trong kho để bán thuộc loại nào?','Tài sản ngắn hạn',['Tài sản dài hạn','Nợ phải trả','Vốn chủ sở hữu'],'Hàng tồn kho dự kiến bán trong vòng 12 tháng hoặc một chu kỳ kinh doanh nên là tài sản ngắn hạn.'],
['Khoản vay ngân hàng thuộc loại nào?','Nợ phải trả',['Tài sản','Vốn chủ sở hữu','Doanh thu'],'Vay là nghĩa vụ phải trả trong tương lai.'],
['Khoản khách hàng còn nợ doanh nghiệp tiền hàng là gì?','Tài sản (phải thu của khách hàng)',['Nợ phải trả','Vốn chủ sở hữu','Chi phí'],'Doanh nghiệp có quyền thu tiền trong tương lai nên đó là tài sản.'],
['Khách hàng chuyển tiền trước, doanh nghiệp chưa giao hàng. Khoản tiền nhận trước này là gì?','Nợ phải trả',['Doanh thu','Vốn chủ sở hữu','Thu nhập khác'],'Doanh nghiệp còn nghĩa vụ giao hàng (hoặc trả lại tiền) nên ghi nhận là nợ phải trả, chưa phải doanh thu.'],
['Lợi nhuận sau thuế chưa phân phối thuộc nhóm nào?','Vốn chủ sở hữu',['Nợ phải trả','Tài sản ngắn hạn','Doanh thu'],'Lợi nhuận giữ lại thuộc về chủ sở hữu.'],
['Khoản tạm ứng cho nhân viên đi công tác là gì?','Tài sản',['Chi phí ngay khi tạm ứng','Nợ phải trả','Vốn chủ sở hữu'],'Tạm ứng là khoản nhân viên phải thanh toán lại (bằng chứng từ hoặc hoàn tiền), nên là tài sản cho đến khi quyết toán.'],
['Máy móc dùng cho sản xuất trong 10 năm thuộc loại nào?','Tài sản dài hạn',['Tài sản ngắn hạn','Chi phí trong kỳ','Nợ phải trả'],'Tài sản cố định dùng trên 12 tháng là tài sản dài hạn.'],
['Tổng tài sản 800 triệu đồng, nợ phải trả 300 triệu đồng. Vốn chủ sở hữu là bao nhiêu?','500 triệu đồng',['1.100 triệu đồng','300 triệu đồng','800 triệu đồng'],'Vốn chủ sở hữu = Tài sản − Nợ phải trả = 800 − 300 = 500 triệu.'],
['Mua hàng hóa nhập kho, chưa trả tiền người bán. Nghiệp vụ này ảnh hưởng thế nào?','Tài sản tăng, nợ phải trả tăng',['Tài sản tăng, vốn chủ sở hữu tăng','Tài sản tăng, tài sản khác giảm','Nợ phải trả tăng, vốn chủ sở hữu giảm'],'Hàng hóa (tài sản) tăng và khoản phải trả người bán (nợ) tăng cùng một số tiền.'],
['Chuyển khoản trả nợ người bán. Nghiệp vụ này ảnh hưởng thế nào?','Tài sản giảm, nợ phải trả giảm',['Tài sản tăng, nợ phải trả giảm','Tài sản không đổi','Vốn chủ sở hữu giảm'],'Tiền gửi giảm và khoản nợ người bán giảm cùng một số tiền.'],
['Rút tiền gửi ngân hàng về nhập quỹ tiền mặt. Tổng tài sản thay đổi thế nào?','Không đổi',['Tăng','Giảm','Tăng gấp đôi'],'Một tài sản tăng (tiền mặt), một tài sản khác giảm (tiền gửi) cùng số tiền.'],
['Nghiệp vụ nào làm TỔNG tài sản tăng?','Chủ sở hữu góp thêm vốn bằng tiền',['Mua hàng hóa trả bằng tiền mặt','Dùng tiền gửi trả lương đã tính cho nhân viên','Vay ngắn hạn để trả thẳng nợ người bán'],'Góp vốn làm tiền (tài sản) tăng và vốn chủ sở hữu tăng. Các trường hợp còn lại tổng tài sản không đổi hoặc giảm.'],
['Tài sản ngắn hạn là tài sản có thời gian thu hồi hoặc sử dụng như thế nào?','Không quá 12 tháng hoặc trong một chu kỳ kinh doanh bình thường',['Không quá 3 tháng','Trên 12 tháng','Từ 1 đến 5 năm'],'Tiêu chí phân loại ngắn hạn, dài hạn trên báo cáo tình hình tài chính.'],
['Thuế GTGT còn phải nộp nhà nước thuộc loại nào?','Nợ phải trả',['Tài sản','Chi phí','Vốn chủ sở hữu'],'Đây là nghĩa vụ phải nộp ngân sách.']]},
{id:'c3',n:'Chứng từ kế toán',d:'Khái niệm, nội dung bắt buộc, luân chuyển, lưu trữ chứng từ',q:[
['Chứng từ kế toán là gì?','Giấy tờ, vật mang tin phản ánh nghiệp vụ kinh tế, tài chính phát sinh và đã hoàn thành, dùng làm căn cứ ghi sổ',['Sổ ghi chép các nghiệp vụ theo thời gian','Báo cáo gửi cơ quan thuế','Bảng tổng hợp số dư các tài khoản'],'Mọi nghiệp vụ phát sinh đều phải lập chứng từ; chứng từ là căn cứ để ghi sổ kế toán.'],
['Khi thu tiền mặt nhập quỹ, kế toán lập chứng từ nào?','Phiếu thu',['Phiếu chi','Phiếu nhập kho','Giấy báo Nợ'],'Phiếu thu là căn cứ để thủ quỹ thu tiền và ghi sổ quỹ.'],
['Chứng từ dùng để chi tiền mặt là gì?','Phiếu chi',['Phiếu thu','Phiếu xuất kho','Hóa đơn bán hàng'],'Phiếu chi có chữ ký duyệt là căn cứ để thủ quỹ xuất tiền.'],
['Khi xuất hàng hóa ra khỏi kho, chứng từ nào được lập?','Phiếu xuất kho',['Phiếu nhập kho','Phiếu thu','Biên bản kiểm kê'],'Phiếu xuất kho ghi số lượng hàng xuất, làm căn cứ ghi sổ kho và sổ kế toán.'],
['Khi bán hàng, hóa đơn GTGT do ai lập?','Người bán',['Người mua','Cơ quan thuế','Ngân hàng'],'Người bán lập hóa đơn giao cho người mua.'],
['Chứng từ kế toán dùng trực tiếp để ghi sổ và lập báo cáo tài chính phải lưu trữ tối thiểu bao lâu?','10 năm',['1 năm','5 năm','3 năm'],'Tài liệu dùng trực tiếp để ghi sổ, lập báo cáo tài chính lưu tối thiểu 10 năm; tài liệu dùng cho quản lý, điều hành không trực tiếp ghi sổ lưu tối thiểu 5 năm.'],
['Nội dung nào KHÔNG bắt buộc phải có trên chứng từ kế toán?','Logo của doanh nghiệp',['Ngày, tháng, năm lập chứng từ','Số tiền ghi bằng số và bằng chữ','Chữ ký, họ tên người lập và người duyệt'],'Luật Kế toán quy định các nội dung chủ yếu: tên, số hiệu, ngày lập, bên lập, bên nhận, nội dung nghiệp vụ, số lượng, đơn giá, số tiền, chữ ký. Logo không bắt buộc.'],
['Trình tự luân chuyển chứng từ đúng là gì?','Lập hoặc tiếp nhận → kiểm tra → ghi sổ → lưu trữ, bảo quản',['Ghi sổ → lập chứng từ → kiểm tra → lưu trữ','Lưu trữ → kiểm tra → ghi sổ','Kiểm tra → lưu trữ → lập chứng từ → ghi sổ'],'Chứng từ phải được kiểm tra tính hợp lệ, hợp pháp trước khi dùng để ghi sổ.'],
['Khi phát hiện chứng từ có dấu hiệu gian lận, kế toán phải làm gì?','Từ chối thực hiện và báo ngay cho người đại diện theo pháp luật của đơn vị',['Vẫn ghi sổ rồi báo cáo sau','Tự sửa chứng từ cho đúng','Hủy chứng từ đó'],'Kế toán không được dùng chứng từ vi phạm để ghi sổ và phải báo cáo ngay.'],
['Chứng từ điện tử được coi là chứng từ kế toán khi nào?','Khi có đủ các nội dung bắt buộc của chứng từ và được thể hiện dưới dạng dữ liệu điện tử theo quy định',['Không bao giờ, phải in ra giấy mới hợp lệ','Chỉ khi có đóng dấu đỏ','Chỉ khi được cơ quan thuế cấp số'],'Chứng từ điện tử có giá trị như chứng từ giấy nếu đáp ứng quy định về nội dung, chữ ký số và lưu trữ.'],
['Bảng thanh toán tiền lương thuộc nhóm chứng từ nào?','Lao động, tiền lương',['Tiền tệ','Hàng tồn kho','Tài sản cố định'],'Chứng từ lao động, tiền lương gồm bảng chấm công, bảng thanh toán lương, bảng phân bổ lương và bảo hiểm.']]},
{id:'c4',n:'Tài khoản và ghi sổ kép',d:'Kết cấu tài khoản, định khoản, số dư, bảng cân đối số phát sinh',q:[
['Kết cấu của tài khoản phản ánh tài sản là gì?','Tăng ghi Nợ, giảm ghi Có, số dư bên Nợ',['Tăng ghi Có, giảm ghi Nợ, số dư bên Có','Tăng ghi Nợ, giảm ghi Có, không có số dư','Tăng ghi Có, giảm ghi Nợ, không có số dư'],'Tài khoản tài sản như 111, 112, 131, 156 tăng bên Nợ và có số dư Nợ.'],
['Kết cấu của tài khoản nợ phải trả và vốn chủ sở hữu là gì?','Tăng ghi Có, giảm ghi Nợ, số dư bên Có',['Tăng ghi Nợ, giảm ghi Có, số dư bên Nợ','Tăng ghi Có, giảm ghi Nợ, không có số dư','Tăng ghi Nợ, giảm ghi Có, không có số dư'],'Nguồn vốn nằm ở vế phải của phương trình kế toán nên tăng bên Có.'],
['Tài khoản doanh thu có kết cấu như thế nào?','Phát sinh tăng ghi Có, cuối kỳ kết chuyển hết, không có số dư',['Tăng ghi Nợ, có số dư Nợ','Tăng ghi Có, có số dư Có cuối kỳ','Tăng ghi Nợ, không có số dư'],'Doanh thu kết chuyển sang TK 911 để xác định kết quả.'],
['Tài khoản chi phí (632, 641, 642) có kết cấu như thế nào?','Phát sinh tăng ghi Nợ, cuối kỳ kết chuyển sang TK 911, không có số dư',['Tăng ghi Có, có số dư Có','Tăng ghi Nợ, có số dư Nợ cuối kỳ','Tăng ghi Có, không có số dư'],'Chi phí làm giảm lợi nhuận nên ghi Nợ, cuối kỳ kết chuyển hết.'],
['TK 214 Hao mòn tài sản cố định có số dư bên nào?','Bên Có, vì là tài khoản điều chỉnh giảm tài sản',['Bên Nợ như các tài khoản tài sản','Không có số dư','Có thể dư cả hai bên'],'Hao mòn lũy kế được trừ vào nguyên giá khi trình bày tài sản cố định.'],
['Nguyên tắc ghi sổ kép là gì?','Mỗi nghiệp vụ ghi vào ít nhất hai tài khoản đối ứng, tổng số tiền ghi Nợ bằng tổng số tiền ghi Có',['Mỗi nghiệp vụ ghi hai lần vào cùng một tài khoản','Ghi cùng lúc vào sổ quỹ và sổ kho','Chỉ ghi bên Nợ cho nghiệp vụ tăng tài sản'],'Ghi kép giúp kiểm tra được tính cân đối của số liệu.'],
['TK 111 dư đầu kỳ 20 triệu; trong kỳ thu 50 triệu, chi 45 triệu. Số dư cuối kỳ là bao nhiêu?','25 triệu, dư Nợ',['15 triệu, dư Nợ','115 triệu, dư Nợ','25 triệu, dư Có'],'Dư cuối = Dư đầu + Phát sinh Nợ − Phát sinh Có = 20 + 50 − 45 = 25 triệu.'],
['TK 331 dư Có đầu kỳ 100 triệu; trong kỳ trả nợ 60 triệu, mua chịu thêm 40 triệu. Số dư cuối kỳ là bao nhiêu?','80 triệu, dư Có',['120 triệu, dư Có','80 triệu, dư Nợ','200 triệu, dư Có'],'Dư Có cuối = 100 + 40 (phát sinh Có) − 60 (phát sinh Nợ) = 80 triệu.'],
['Định khoản phức tạp là định khoản như thế nào?','Liên quan từ ba tài khoản trở lên',['Liên quan đúng hai tài khoản','Có số tiền trên 1 tỷ đồng','Phải ghi ở nhiều kỳ khác nhau'],'Ví dụ: Nợ 156, Nợ 133 / Có 331.'],
['Bảng cân đối số phát sinh đã cân (tổng Nợ bằng tổng Có) nhưng sổ vẫn có thể sai trong trường hợp nào?','Ghi nhầm sang một tài khoản khác nhưng đúng số tiền ở cả hai bên',['Ghi bên Nợ 10 triệu, bên Có 1 triệu','Bỏ sót bên Có của một nghiệp vụ','Cộng sai số phát sinh bên Nợ của một tài khoản'],'Bảng cân đối chỉ phát hiện sai lệch giữa hai bên; ghi nhầm tài khoản, ghi trùng hoặc bỏ sót cả nghiệp vụ vẫn cân.'],
['TK 131 có thể có số dư bên Có khi nào?','Khi khách hàng trả trước nhiều hơn số tiền đang phải thu',['Không bao giờ','Khi doanh nghiệp vay ngân hàng','Khi bán hàng thu tiền ngay'],'TK 131 là tài khoản lưỡng tính: dư Nợ là phải thu, dư Có là khách hàng ứng trước.'],
['Tài khoản cấp 1 trong hệ thống tài khoản kế toán doanh nghiệp có mấy chữ số?','3 chữ số',['2 chữ số','4 chữ số','5 chữ số'],'Ví dụ 111, 331, 511; tài khoản cấp 2 có 4 chữ số như 3331, 3335.'],
['Doanh thu thuần 100 triệu, giá vốn 60 triệu, chi phí quản lý 15 triệu (không có khoản nào khác, chưa tính thuế TNDN). Bút toán kết chuyển lãi là gì?','Nợ 911 / Có 421: 25 triệu',['Nợ 421 / Có 911: 25 triệu','Nợ 911 / Có 421: 40 triệu','Nợ 511 / Có 421: 100 triệu'],'Lãi = 100 − 60 − 15 = 25 triệu. Có lãi thì ghi Nợ 911, Có 421.'],
['TK 911 Xác định kết quả kinh doanh cuối kỳ có số dư không?','Không có số dư',['Dư Nợ bằng số lỗ','Dư Có bằng số lãi','Dư Nợ bằng tổng chi phí'],'Sau khi kết chuyển lãi hoặc lỗ sang TK 421, TK 911 không còn số dư.']]},
{id:'c5',n:'Tính giá các đối tượng kế toán',d:'Giá gốc hàng mua, nguyên giá tài sản cố định, giá xuất kho, khấu hao',q:[
['Doanh nghiệp khai thuế GTGT theo phương pháp khấu trừ mua hàng: giá chưa thuế 100 triệu, thuế GTGT 10 triệu, vận chuyển 2 triệu, được chiết khấu thương mại 1 triệu. Giá gốc hàng nhập kho là bao nhiêu?','101 triệu',['112 triệu','111 triệu','102 triệu'],'Giá gốc = 100 + 2 − 1 = 101 triệu. Thuế GTGT được khấu trừ không tính vào giá gốc.'],
['Hộ kinh doanh không được khấu trừ thuế GTGT mua hàng: giá chưa thuế 50 triệu, thuế GTGT 5 triệu, vận chuyển 1 triệu. Giá gốc hàng mua là bao nhiêu?','56 triệu',['51 triệu','55 triệu','50 triệu'],'Thuế GTGT không được khấu trừ thì tính vào giá gốc: 50 + 5 + 1 = 56 triệu.'],
['Mua ô tô: giá chưa thuế 500 triệu (thuế GTGT được khấu trừ), lệ phí trước bạ 10 triệu, chi phí đăng ký, chạy thử 5 triệu. Nguyên giá là bao nhiêu?','515 triệu',['500 triệu','565 triệu','510 triệu'],'Nguyên giá gồm giá mua, thuế và lệ phí không được hoàn lại, chi phí đưa tài sản vào sử dụng: 500 + 10 + 5.'],
['Chi phí sửa chữa nhỏ, thường xuyên tài sản cố định được ghi nhận thế nào?','Ghi vào chi phí trong kỳ',['Ghi tăng nguyên giá','Ghi giảm hao mòn lũy kế','Ghi vào vốn chủ sở hữu'],'Chỉ chi phí nâng cấp làm tăng lợi ích kinh tế trong tương lai mới được ghi tăng nguyên giá.'],
['Phương pháp tính giá xuất kho nào KHÔNG được áp dụng theo chuẩn mực kế toán Việt Nam hiện hành?','Nhập sau, xuất trước (LIFO)',['Nhập trước, xuất trước (FIFO)','Bình quân gia quyền','Thực tế đích danh'],'Phương pháp nhập sau, xuất trước đã bị bỏ khỏi chế độ kế toán doanh nghiệp.'],
['Tồn đầu kỳ 100 kg giá 10.000 đ/kg; nhập 200 kg giá 12.000 đ/kg; sau đó xuất 150 kg. Theo phương pháp nhập trước, xuất trước, giá vốn xuất kho là bao nhiêu?','1.600.000 đ',['1.800.000 đ','1.700.000 đ','1.500.000 đ'],'Xuất hết 100 kg tồn đầu (1.000.000 đ) và 50 kg của lô nhập (600.000 đ).'],
['Cùng số liệu: tồn đầu 100 kg × 10.000 đ; nhập 200 kg × 12.000 đ; xuất 150 kg. Theo bình quân gia quyền cả kỳ, giá vốn xuất kho là bao nhiêu?','1.700.000 đ',['1.600.000 đ','1.650.000 đ','1.800.000 đ'],'Đơn giá bình quân = (1.000.000 + 2.400.000) ÷ 300 = 11.333,33 đ/kg; × 150 kg = 1.700.000 đ.'],
['Tài sản cố định nguyên giá 120 triệu, thời gian sử dụng 5 năm, khấu hao đường thẳng. Mức khấu hao mỗi tháng là bao nhiêu?','2 triệu',['24 triệu','1 triệu','10 triệu'],'Khấu hao năm = 120 ÷ 5 = 24 triệu; mỗi tháng 24 ÷ 12 = 2 triệu.'],
['Giá trị còn lại của tài sản cố định được tính thế nào?','Nguyên giá − Hao mòn lũy kế',['Nguyên giá + Hao mòn lũy kế','Giá thị trường hiện tại','Nguyên giá − Khấu hao của năm nay'],'Giá trị còn lại thể hiện phần giá trị chưa khấu hao.'],
['Chi phí vận chuyển hàng đi giao cho khách do doanh nghiệp bán chịu được ghi vào đâu?','Chi phí bán hàng',['Giá gốc hàng tồn kho','Giá vốn hàng bán','Chi phí tài chính'],'Chi phí vận chuyển khi mua mới tính vào giá gốc; chi phí giao hàng cho khách là chi phí bán hàng.'],
['Doanh nghiệp được hưởng chiết khấu thanh toán do trả tiền mua hàng sớm. Khoản này được ghi nhận thế nào?','Doanh thu hoạt động tài chính',['Ghi giảm giá gốc hàng mua','Ghi giảm chi phí bán hàng','Thu nhập khác'],'Chiết khấu thanh toán là lợi ích tài chính do trả sớm, khác với chiết khấu thương mại (ghi giảm giá mua).']]},
{id:'c6',n:'Sổ kế toán và kiểm kê',d:'Hình thức sổ, sửa sổ, khóa sổ, kiểm kê, đối chiếu',q:[
['Theo hình thức Nhật ký chung, nghiệp vụ được ghi như thế nào?','Ghi vào sổ Nhật ký chung theo trình tự thời gian, sau đó chuyển ghi vào Sổ Cái',['Chỉ ghi vào Sổ Cái','Ghi vào chứng từ ghi sổ trước, rồi vào sổ đăng ký chứng từ','Chỉ ghi vào sổ chi tiết'],'Nhật ký chung là hình thức sổ phổ biến nhất, phù hợp với phần mềm kế toán.'],
['Sổ Cái là sổ gì?','Sổ tổng hợp, mở cho từng tài khoản cấp 1',['Sổ theo dõi từng khách hàng','Sổ ghi tiền mặt của thủ quỹ','Sổ theo dõi từng mặt hàng'],'Sổ Cái tập hợp số phát sinh và số dư của từng tài khoản tổng hợp.'],
['Sổ, thẻ kế toán chi tiết dùng để làm gì?','Theo dõi chi tiết từng đối tượng như từng khách hàng, nhà cung cấp, mặt hàng',['Thay thế Sổ Cái','Lập báo cáo kết quả kinh doanh trực tiếp','Lưu trữ chứng từ gốc'],'Số liệu sổ chi tiết phải khớp với tài khoản tổng hợp trên Sổ Cái.'],
['Sổ kế toán thủ công ghi sai số tiền lớn hơn số đúng. Dùng phương pháp sửa nào?','Ghi số âm (ghi đỏ) phần chênh lệch hoặc toàn bộ bút toán sai',['Ghi bổ sung','Tẩy xóa rồi ghi lại','Bỏ qua nếu chênh lệch nhỏ'],'Ghi số âm dùng khi ghi thừa số tiền, ghi trùng hoặc sai quan hệ đối ứng.'],
['Sổ ghi thiếu số tiền so với chứng từ. Dùng phương pháp sửa nào?','Ghi bổ sung phần còn thiếu',['Ghi số âm','Tẩy xóa và ghi lại','Lập lại toàn bộ sổ'],'Ghi bổ sung một bút toán cùng quan hệ đối ứng với số tiền còn thiếu.'],
['Sai sót trong diễn giải hoặc số liệu, không liên quan quan hệ đối ứng, phát hiện trước khi cộng sổ. Dùng phương pháp nào?','Cải chính: gạch một đường thẳng xóa chỗ sai, ghi số đúng phía trên và ký xác nhận',['Ghi số âm','Ghi bổ sung','Dùng bút xóa'],'Không được tẩy xóa trên sổ kế toán; chỗ gạch phải vẫn đọc được số cũ.'],
['Khóa sổ kế toán được thực hiện khi nào?','Cuối kỳ kế toán, trước khi lập báo cáo tài chính, và trong các trường hợp khác theo quy định',['Mỗi khi ghi xong một nghiệp vụ','Chỉ khi doanh nghiệp giải thể','Khi cơ quan thuế yêu cầu'],'Khóa sổ là cộng số phát sinh, tính số dư để chốt số liệu kỳ kế toán.'],
['Đơn vị kế toán bắt buộc kiểm kê tài sản khi nào?','Cuối kỳ kế toán năm, trước khi lập báo cáo tài chính',['Mỗi tuần','Chỉ khi có mất mát','Chỉ khi được kiểm toán'],'Ngoài ra còn kiểm kê khi chia tách, sáp nhập, giải thể, chuyển đổi hình thức sở hữu, xảy ra hỏa hoạn, lũ lụt…'],
['Kiểm kê phát hiện thiếu hàng hóa chưa rõ nguyên nhân, chờ xử lý. Giá trị thiếu ghi vào đâu?','Tài sản thiếu chờ xử lý (phải thu khác)',['Giá vốn hàng bán ngay','Chi phí quản lý doanh nghiệp ngay','Vốn chủ sở hữu'],'Khi chưa rõ nguyên nhân thì treo vào khoản tài sản thiếu chờ xử lý, khi có quyết định mới xử lý vào đối tượng phù hợp.'],
['Số dư TK 112 cuối tháng phải đối chiếu với tài liệu nào?','Sổ phụ, sao kê của ngân hàng',['Sổ quỹ tiền mặt','Phiếu thu','Bảng chấm công'],'Chênh lệch giữa sổ kế toán và sao kê ngân hàng phải tìm nguyên nhân và xử lý.'],
['Sổ quỹ tiền mặt do ai ghi chép?','Thủ quỹ',['Kế toán trưởng','Giám đốc','Nhân viên bán hàng'],'Thủ quỹ ghi sổ quỹ hằng ngày; kế toán tiền mặt ghi sổ kế toán chi tiết và đối chiếu với sổ quỹ.']]},
{id:'c7',n:'Báo cáo tài chính',d:'Bộ báo cáo, chỉ tiêu, lãi gộp, lợi nhuận, lưu chuyển tiền tệ',q:[
['Bộ báo cáo tài chính năm của doanh nghiệp gồm những báo cáo nào?','Báo cáo tình hình tài chính, Báo cáo kết quả hoạt động kinh doanh, Báo cáo lưu chuyển tiền tệ, Bản thuyết minh báo cáo tài chính',['Bảng cân đối số phát sinh, Sổ Cái, Sổ Nhật ký chung','Tờ khai quyết toán thuế TNDN và tờ khai thuế GTGT','Báo cáo kết quả kinh doanh và Báo cáo tồn kho'],'Bảng cân đối số phát sinh là tài liệu kế toán, không thuộc bộ báo cáo tài chính; tờ khai thuế là hồ sơ thuế.'],
['Báo cáo tình hình tài chính (trước đây là Bảng cân đối kế toán) phản ánh gì?','Tài sản và nguồn hình thành tài sản tại một thời điểm',['Doanh thu, chi phí trong một kỳ','Dòng tiền thu, chi trong kỳ','Số thuế phải nộp trong năm'],'Đây là “ảnh chụp” tình hình tài chính tại ngày kết thúc kỳ.'],
['Báo cáo kết quả hoạt động kinh doanh phản ánh gì?','Doanh thu, chi phí và lợi nhuận trong một kỳ',['Tài sản tại một thời điểm','Danh sách khách hàng còn nợ','Các khoản vay ngân hàng'],'Báo cáo này cho biết doanh nghiệp lãi hay lỗ trong kỳ.'],
['Báo cáo lưu chuyển tiền tệ chia dòng tiền theo những hoạt động nào?','Hoạt động kinh doanh, hoạt động đầu tư, hoạt động tài chính',['Thu tiền mặt, thu tiền gửi, thu ngoại tệ','Bán hàng, mua hàng, trả lương','Ngắn hạn, dài hạn, trung hạn'],'Ba nhóm hoạt động giúp người đọc biết tiền tạo ra và dùng vào đâu.'],
['Trên Báo cáo tình hình tài chính, mối quan hệ nào luôn đúng?','Tổng tài sản bằng tổng nguồn vốn',['Tổng tài sản bằng tổng doanh thu','Tài sản ngắn hạn bằng nợ ngắn hạn','Vốn chủ sở hữu bằng lợi nhuận'],'Đây là phương trình kế toán cơ bản thể hiện trên báo cáo.'],
['Doanh thu thuần 500 triệu, giá vốn hàng bán 350 triệu. Lợi nhuận gộp là bao nhiêu?','150 triệu',['850 triệu','350 triệu','500 triệu'],'Lợi nhuận gộp = Doanh thu thuần − Giá vốn hàng bán.'],
['Doanh thu thuần 1.000; giá vốn 700; doanh thu tài chính 10; chi phí tài chính 20; chi phí bán hàng 50; chi phí quản lý 80 (triệu đồng). Lợi nhuận thuần từ hoạt động kinh doanh là bao nhiêu?','160 triệu',['300 triệu','170 triệu','150 triệu'],'1.000 − 700 + 10 − 20 − 50 − 80 = 160 triệu.'],
['Lợi nhuận kế toán trước thuế 200 triệu, thuế suất thuế TNDN 20%, không có khoản điều chỉnh. Lợi nhuận sau thuế là bao nhiêu?','160 triệu',['40 triệu','200 triệu','180 triệu'],'Thuế TNDN = 200 × 20% = 40 triệu; lợi nhuận sau thuế = 200 − 40 = 160 triệu.'],
['Tiền trả nợ gốc vay ngân hàng thuộc dòng tiền nào trên Báo cáo lưu chuyển tiền tệ?','Hoạt động tài chính',['Hoạt động kinh doanh','Hoạt động đầu tư','Không trình bày'],'Vay, trả nợ gốc vay, nhận vốn góp, trả cổ tức thuộc hoạt động tài chính.'],
['Tiền chi mua tài sản cố định thuộc dòng tiền nào?','Hoạt động đầu tư',['Hoạt động kinh doanh','Hoạt động tài chính','Thu nhập khác'],'Mua, thanh lý tài sản dài hạn và đầu tư vào đơn vị khác thuộc hoạt động đầu tư.'],
['Chỉ tiêu “Tiền và các khoản tương đương tiền” lấy số liệu chủ yếu từ đâu?','Số dư Nợ của TK 111, TK 112 và các khoản tương đương tiền',['Số dư Có TK 331','Tổng phát sinh Nợ TK 511','Số dư TK 421'],'Tương đương tiền là khoản đầu tư ngắn hạn không quá 3 tháng, dễ chuyển đổi thành tiền.']]}];

let TS=null; // phiên trắc nghiệm
function tnHome(){
 P.tn=P.tn||{};const dat=l=>l.filter(c=>(P.tn[c.id]||0)>=80).length,so=l=>l.reduce((a,c)=>a+c.q.length,0);
 const ds=l=>`<div class="tnl">${l.map((c,i)=>{const b=P.tn[c.id];return `<button type="button" class="tnc" data-tn="${c.id}"><span class="no">${i+1}</span><span><b>${esc(c.n)}</b><small>${esc(c.d)} · ${c.q.length} câu</small></span><span class="sc ${b>=80?'ok':b!=null?'mid':''}">${b!=null?b+'%':'Chưa làm'}</span></button>`}).join('')}</div>`;
 $('#lu-body').innerHTML=`<div class="lu-card"><span class="tagx">Theo Thông tư 99 · ${so(KT.TN)} câu hỏi</span><h2>Trắc nghiệm chế độ kế toán</h2><p class="mut">Mỗi lượt 10 câu, chấm và giải thích ngay, có ghi căn cứ. Đạt từ 80% là qua phần đó. Bạn đã qua <b>${dat(KT.TN)}/${KT.TN.length}</b> chủ đề.</p>
 <div class="pbar"><i style="width:${Math.round(dat(KT.TN)/KT.TN.length*100)}%"></i></div>
 <div class="nut"><button class="btn pri big" data-tn="k-all">Thi thử 20 câu</button></div></div>${ds(KT.TN)}
 <div class="lu-card" style="margin-top:28px"><span class="tagx">Nhập môn · ${so(TN)} câu hỏi</span><h2>Nguyên lý kế toán</h2><p class="mut">Dành cho người mới bắt đầu. Bạn đã qua <b>${dat(TN)}/${TN.length}</b> chương.</p><div class="nut"><button class="btn" data-tn="all">Thi thử 20 câu</button></div></div>${ds(TN)}`;
 $('#lu-body').querySelectorAll('[data-tn]').forEach(b=>b.onclick=()=>{tnStart(b.dataset.tn);window.scrollTo(0,0)});
}
function tnStart(id){
 const qs=shuffle(tnPool(id)).slice(0,/all$/.test(id)?20:10).map(q=>({q:q[0],a:q[1],o:shuffle([q[1],...q[2]]),e:q[3],s:q[4]}));
 TS={id,qs,i:0,ok:0,pick:null,wrong:[]};tnQ();
}
function tnQ(){
 const x=TS.qs[TS.i],n=TS.qs.length,name=tnName(TS.id),ans=TS.pick!=null;
 $('#lu-body').innerHTML=`<div class="lu-card"><div class="qbar"><i style="width:${Math.round(TS.i/n*100)}%"></i></div><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap" class="mut"><span>${esc(name)} · Câu ${TS.i+1}/${n}</span><span>Đúng ${TS.ok}</span></div>
 <h2 class="qtext">${esc(x.q)}</h2><div class="opts" role="group" aria-label="Các đáp án">${x.o.map((o,j)=>{const cls=!ans?'':o===x.a?'ok':j===TS.pick?'no':'';return `<button type="button" class="opt ${cls}" data-o="${j}" ${ans?'disabled':''}><span class="k">${'ABCD'[j]}</span><span>${esc(o)}</span></button>`}).join('')}</div>
 ${ans?`<div class="fbx ${x.o[TS.pick]===x.a?'ok':'no'}"><b>${x.o[TS.pick]===x.a?'Chính xác! +5 XP':'Chưa đúng'}</b><p>${esc(x.e)}</p>${canCuP(x.s)}</div>`:''}
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">${ans?`<button class="btn pri big" id="tn-next">${TS.i+1>=n?'Xem kết quả':'Câu tiếp →'}</button>`:''}<button class="btn" id="tn-quit">Dừng</button></div></div>`;
 $('#lu-body').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{TS.pick=+b.dataset.o;const ok=x.o[TS.pick]===x.a;if(ok){TS.ok++;P.xp+=5}else TS.wrong.push(x);saveP();luStats();tnQ();$('#tn-next')&&$('#tn-next').focus()});
 $('#tn-quit').onclick=()=>{TS=null;tnHome()};
 const nx=$('#tn-next');if(nx)nx.onclick=()=>{TS.pick=null;TS.i++;if(TS.i>=TS.qs.length)tnEnd();else tnQ()};
}
function tnEnd(){
 const n=TS.qs.length,pct=Math.round(TS.ok/n*100),pass=pct>=80;P.tn=P.tn||{};
 P.tn[TS.id]=Math.max(P.tn[TS.id]||0,pct);if(pass)P.xp+=20;touchStreak();saveP();luStats();
 const name=tnName(TS.id);
 $('#lu-body').innerHTML=`<div class="lu-card" style="text-align:center"><div class="ring" style="--p:${pct}"><b>${pct}%</b></div><h2>${pass?'Đạt! Bạn đã nắm vững phần này 🎉':'Chưa đạt, ôn lại và thử lần nữa nhé'}</h2><p class="mut">${esc(name)}: đúng ${TS.ok}/${n} câu${pass?' · +20 XP thưởng':''}. Điểm cao nhất: ${P.tn[TS.id]}%.</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn pri big" id="tn-again">Làm lại (đề mới)</button><button class="btn big" id="tn-back">Chọn phần khác</button></div></div>
 ${TS.wrong.length?`<div class="lu-card"><h3>Xem lại ${TS.wrong.length} câu sai</h3>${TS.wrong.map(w=>`<div class="rv"><b>${esc(w.q)}</b><p>Đáp án đúng: <b class="okc">${esc(w.a)}</b></p><p class="mut">${esc(w.e)}</p>${canCuP(w.s)}</div>`).join('')}</div>`:''}
 ${pass?'':`<div class="lu-card"><h3>Cần người giảng lại phần này?</h3><p class="mut">Học kèm 1-1, người kèm giải thích đến khi bạn hiểu và làm trên ví dụ thật.</p><a class="btn red" href="#lien-he" data-c="Kèm kế toán từ con số 0">Đăng ký kèm 1-1</a></div>`}`;
 const id=TS.id;$('#tn-again').onclick=()=>tnStart(id);$('#tn-back').onclick=()=>{TS=null;tnHome()};
}

// ================= ÔN TẬP KẾ TOÁN THEO THÔNG TƯ 99 (dữ liệu: assets/js/on-tap-ke-toan.js) =================
// Câu trắc nghiệm có 5 phần (thêm căn cứ); câu nhập môn trong TN chỉ có 4 phần.
const TNA=[...KT.TN,...TN];
const tnPool=id=>(id==='all'?TN:id==='k-all'?KT.TN:TNA.filter(c=>c.id===id)).flatMap(c=>c.q);
const tnName=id=>id==='all'?'Thi thử nhập môn':id==='k-all'?'Thi thử theo Thông tư 99':TNA.find(c=>c.id===id).n;
const canCu=s=>!s?'':s[0]==='Đ'?`Điều ${s.slice(1)} Thông tư 99/2025/TT-BTC`:s==='PL4'?'Phụ lục IV Thông tư 99/2025/TT-BTC':s.startsWith('TK ')?`Hướng dẫn tài khoản ${s.slice(3)}, Phụ lục II Thông tư 99/2025/TT-BTC`:`${s} Thông tư 99/2025/TT-BTC`;
const canCuP=s=>s?`<p class="cc">Căn cứ: ${esc(canCu(s))}</p>`:'';
const KG={'1':'Tài sản','2':'Tài sản','3':'Nợ phải trả','4':'Vốn chủ sở hữu','5':'Doanh thu','6':'Chi phí sản xuất, kinh doanh','7':'Thu nhập khác','8':'Chi phí khác, thuế TNDN','9':'Xác định kết quả'};
const KACC=KT.TK.map(a=>({c:a[0],n:a[1],g:KG[a[0][0]],s:(a[2]||'').split(';').filter(Boolean).map(x=>[x.slice(0,x.indexOf(' ')),x.slice(x.indexOf(' ')+1)])}));
const kAcc=c=>KACC.find(a=>a.c===c.slice(0,3));
const kName=c=>{const a=kAcc(c);return c.length>3?(a.s.find(x=>x[0]===c)||traGoi(a.c).find(x=>x[0]==='~'+c)||[c,a.n])[1]:a.n};
const kFind=q=>{q=q.trim().toLowerCase();return KACC.filter(a=>!q||a.c.startsWith(q)||a.n.toLowerCase().includes(q)||a.s.some(x=>x[0].startsWith(q)||x[1].toLowerCase().includes(q)))};
const soT=v=>v.toLocaleString('vi-VN',{maximumFractionDigits:3});
// Số người học gõ: dấu phẩy là thập phân; dấu chấm là phân cách nghìn nếu đủ nhóm 3 số (1.040), còn lại hiểu là thập phân (1.8)
function docSo(t){t=String(t).replace(/\s/g,'');if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');else if(/^[1-9]\d{0,2}(\.\d{3})+$/.test(t))t=t.replace(/\./g,'');return /^\d+(\.\d+)?$/.test(t)?+t:0}
const dong=s=>s.split(',').map(x=>{const[c,v]=x.split(':');return[c,+v]});
const cong=rs=>rs.reduce((m,[c,v])=>{c=c.slice(0,3);m[c]=Math.round(((m[c]||0)+v)*1000)/1000;return m},{});
// Chấm theo số thuần từng tài khoản cấp 1, nên tách hay gộp dòng đều được
function chamBT(r,no,co){
 const net=(a,b)=>{const m=cong([...a,...b.map(([c,v])=>[c,-v])]);Object.keys(m).forEach(k=>{if(!m[k])delete m[k]});return m};
 const A=net(r.no,r.co),B=net(no,co),ks=new Set([...Object.keys(A),...Object.keys(B)]),ok=[...ks].every(k=>A[k]===B[k]);
 const dg={no:cong(no),co:cong(co)},cu={no:cong(r.no),co:cong(r.co)};
 const nx=(s,c)=>{if(ok)return['ok','✓ Đúng'];const o=s==='no'?'co':'no';if(dg[s][c]!=null)return dg[s][c]===cu[s][c]?['ok','✓ Đúng']:['no','✗ Đúng tài khoản, sai số tiền'];return['no',dg[o][c]!=null?`✗ Phải ghi bên ${o==='no'?'Nợ':'Có'}`:'✗ Không dùng tài khoản này']};
 return{ok,no:r.no.map(x=>nx('no',x[0])),co:r.co.map(x=>nx('co',x[0]))};
}
const butToanHTML=(no,co)=>`<table class="bt"><tbody>${[...dong(no).map(x=>['Nợ',...x]),...dong(co).map(x=>['Có',...x])].map(([s,c,v])=>`<tr class="${s==='Có'?'co':''}"><td>${s} <b>${c}</b> <span>${esc(kName(c))}</span></td><td>${soT(v)}</td></tr>`).join('')}</tbody></table>`;

// ---- Khung nhập một bút toán. o: {top, de, no, co, ex, src, xong(ok), nut, tiep(), dung(), duoi} ----
let R={no:[],co:[]};
function veButToan(o){
 let kq=null;R={no:[['',0,'']],co:[['',0,'']]};
 const tong=s=>Math.round(R[s].reduce((t,x)=>t+x[1],0)*1000)/1000;
 const side=s=>`<div class="side"><div class="sh2">${s==='no'?'Nợ':'Có'}</div>${R[s].map((x,i)=>`<div class="nk"><button type="button" class="chipx" data-tkc="${s}:${i}" ${kq?'disabled':''}>${x[0]?`${x[0]} · ${esc(kName(x[0]))}`:'Chọn tài khoản'}</button><input inputmode="decimal" autocomplete="off" aria-label="Số tiền bên ${s==='no'?'Nợ':'Có'}, triệu đồng" placeholder="Số tiền" data-st="${s}:${i}" value="${esc(x[2])}" ${kq?'disabled':''}>${!kq&&R[s].length>1?`<button type="button" class="rmx" data-rmv="${s}:${i}" aria-label="Bỏ dòng này">✕</button>`:''}${kq&&kq[s][i]?`<span class="fbi ${kq[s][i][0]}">${kq[s][i][1]}</span>`:''}</div>`).join('')}${kq?'':`<button type="button" class="add" data-them="${s}">+ Thêm dòng</button>`}</div>`;
 const capnhat=()=>{const n=tong('no'),c=tong('co'),e=$('#nk-tong');if(!e)return;const du=['no','co'].every(s=>R[s].every(x=>x[0]&&x[1]>0));e.innerHTML=`Tổng Nợ <b>${soT(n)}</b> · Tổng Có <b>${soT(c)}</b>${n&&c&&n!==c?` · <span class="lech">lệch ${soT(Math.abs(Math.round((n-c)*1000)/1000))}</span>`:''}`;$('#nk-ck').disabled=!du};
 const ve=()=>{
  $('#lu-body').innerHTML=`<div class="lu-card">${o.top}<h2 class="qtext">${esc(o.de)}</h2><p class="mut dvt">Đơn vị: triệu đồng. Số lẻ dùng dấu phẩy, ví dụ 1,8.</p><div class="two">${side('no')}${side('co')}</div>
  ${kq?`<div class="fbx ${kq.ok?'ok':'no'}" role="status"><b>${kq.ok?`Chính xác! +${o.xp} XP`:'Chưa đúng. Đáp án:'}</b>${kq.ok?'':butToanHTML(o.no,o.co)}<p>${esc(o.ex)}</p>${canCuP(o.src)}</div>`:'<p id="nk-tong" class="mut" aria-live="polite"></p>'}
  <div class="nut">${kq?`<button class="btn pri big" id="nk-tiep">${o.nut}</button>`:'<button class="btn pri big" id="nk-ck">Kiểm tra</button>'}<button class="btn" id="nk-dung">Dừng</button></div></div>${o.duoi||''}`;
  const B=$('#lu-body'),at=v=>{const[s,i]=v.split(':');return[s,+i]};
  B.querySelectorAll('[data-tkc]').forEach(b=>b.onclick=()=>{const[s,i]=at(b.dataset.tkc);chonTK(c=>{R[s][i][0]=c;ve();const n=$(`[data-st="${s}:${i}"]`);if(n)n.focus()})});
  B.querySelectorAll('[data-st]').forEach(b=>{b.oninput=()=>{const[s,i]=at(b.dataset.st);R[s][i][2]=b.value;R[s][i][1]=docSo(b.value);capnhat()};b.onkeydown=e=>{if(e.key==='Enter'&&$('#nk-ck')&&!$('#nk-ck').disabled)$('#nk-ck').click()}});
  B.querySelectorAll('[data-rmv]').forEach(b=>b.onclick=()=>{const[s,i]=at(b.dataset.rmv);R[s].splice(i,1);ve()});
  B.querySelectorAll('[data-them]').forEach(b=>b.onclick=()=>{R[b.dataset.them].push(['',0,'']);ve()});
  $('#nk-dung').onclick=o.dung;
  if(kq){const t=$('#nk-tiep');t.onclick=o.tiep;t.focus({preventScroll:true})}
  else{capnhat();$('#nk-ck').onclick=()=>{kq=chamBT(R,dong(o.no),dong(o.co));o.xong(kq.ok);luStats();ve()}}
 };ve();
}
function chonTK(cb){
 const box=document.createElement('div');box.className='sheet';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Chọn tài khoản');
 box.innerHTML='<div class="sheet-in"><div style="display:flex;gap:10px;align-items:center"><input id="acc-q" placeholder="Gõ số hoặc tên, ví dụ 133 hoặc thuế" autocomplete="off"><button type="button" class="btn" id="acc-x">Đóng</button></div><div id="acc-l" class="acc-l"></div></div>';
 document.body.appendChild(box);
 const draw=()=>{let g='';$('#acc-l').innerHTML=kFind($('#acc-q').value).map(a=>(a.g!==g?`<b>${g=a.g}</b>`:'')+`<button type="button" data-acc="${a.c}"><code>${a.c}</code> ${esc(a.n)}</button>`).join('')||'<p class="mut">Không có tài khoản phù hợp.</p>'};
 const close=()=>{box.remove();document.removeEventListener('keydown',kd)},kd=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',kd);
 draw();$('#acc-q').oninput=draw;$('#acc-x').onclick=close;
 $('#acc-q').onkeydown=e=>{if(e.key==='Enter'){const b=$('#acc-l').querySelector('button');if(b)b.click()}};
 box.addEventListener('click',e=>{if(e.target===box)return close();const b=e.target.closest('[data-acc]');if(b){close();cb(b.dataset.acc)}});
 setTimeout(()=>{const q=$('#acc-q');if(q)q.focus()},30);
}

// ---- Định khoản có số tiền theo chủ đề ----
let NKS=null,muc=0; // muc: 0 tất cả, 1 dễ, 2 vừa, 3 khó
const MUC=['Tất cả','Dễ','Vừa','Khó'];
const nkXong=q=>(P.nk||{})[q[0]]===1;
const dauPhien=(ten,i,n,ok)=>`<div class="qbar"><i style="width:${Math.round(i/n*100)}%"></i></div><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap" class="mut"><span>${esc(ten)} · Câu ${i+1}/${n}</span><span>Đúng ${ok}</span></div>`;
function nkList(){
 const ds=KT.DK.filter(q=>!muc||q[2]===muc),tong=ds.filter(nkXong).length;
 return `<div class="lu-card"><span class="tagx">Theo Thông tư 99 · ${KT.DK.length} nghiệp vụ</span><h2>Định khoản đủ tài khoản và số tiền</h2><p class="mut">Tự chọn tài khoản, tự tính số tiền, máy chấm từng dòng. Mỗi lượt 10 nghiệp vụ, câu chưa làm đúng được đưa ra trước.</p>
 <div class="seg" role="group" aria-label="Mức độ">${MUC.map((m,i)=>`<button type="button" data-muc="${i}" aria-pressed="${i===muc}" aria-selected="${i===muc}">${m}</button>`).join('')}</div>
 <div class="pbar" style="margin-top:14px"><i style="width:${Math.round(tong/ds.length*100)}%"></i></div><p class="mut" style="margin:8px 0 0">Đã làm đúng <b>${tong}/${ds.length}</b> nghiệp vụ.</p></div>
 <div class="tnl">${KT.TN.filter(t=>ds.some(q=>q[1]===t.id)).map((t,i)=>{const x=ds.filter(q=>q[1]===t.id),d=x.filter(nkXong).length;return `<button type="button" class="tnc" data-nkt="${t.id}"><span class="no">${i+1}</span><span><b>${esc(t.n)}</b><small>${x.length} nghiệp vụ</small></span><span class="sc ${d===x.length?'ok':d?'mid':''}">${d}/${x.length}</span></button>`}).join('')}</div>`;
}
function nkStart(ds,ten,ve){
 const moi=shuffle(ds.filter(q=>!nkXong(q))).sort((a,b)=>a[2]-b[2]),cu=shuffle(ds.filter(nkXong));
 NKS={ds,ten,ve,qs:[...moi,...cu].slice(0,10),i:0,ok:0,sai:[]};nkQ();
}
function nkQ(){
 const s=NKS,q=s.qs[s.i];if(!q)return nkEnd();
 veButToan({top:dauPhien(s.ten,s.i,s.qs.length,s.ok)+`<span class="tagx" style="margin-top:12px">${MUC[q[2]]}</span>`,de:q[3],no:q[4],co:q[5],ex:q[6],src:q[7],xp:10,nut:s.i+1>=s.qs.length?'Xem kết quả':'Câu tiếp →',
  xong:ok=>{P.nk=P.nk||{};P.dk.n++;if(ok){s.ok++;P.dk.ok++;P.xp+=10;P.nk[q[0]]=1}else{s.sai.push(q);if(!P.nk[q[0]])P.nk[q[0]]=0}if(s.i+1>=Math.min(5,s.qs.length))touchStreak();saveP()},
  tiep:()=>{s.i++;nkQ()},dung:()=>{NKS=null;s.ve()}});
}
function nkEnd(){
 const s=NKS,n=s.qs.length,pct=Math.round(s.ok/n*100);
 $('#lu-body').innerHTML=`<div class="lu-card" style="text-align:center"><div class="ring" style="--p:${pct}"><b>${s.ok}/${n}</b></div><h2>${pct>=80?'Làm tốt lắm 🎉':'Xem lại các câu sai rồi làm tiếp nhé'}</h2><p class="mut">${esc(s.ten)}</p><div class="nut" style="justify-content:center"><button class="btn pri big" id="nk-lai">Lượt tiếp theo</button><button class="btn big" id="nk-ve">Quay lại</button></div></div>
 ${s.sai.length?`<div class="lu-card"><h3>Xem lại ${s.sai.length} câu sai</h3>${s.sai.map(q=>`<div class="rv"><b>${esc(q[3])}</b>${butToanHTML(q[4],q[5])}<p class="mut">${esc(q[6])}</p></div>`).join('')}</div>`:''}`;
 $('#nk-lai').onclick=()=>nkStart(s.ds,s.ten,s.ve);$('#nk-ve').onclick=()=>{NKS=null;s.ve()};window.scrollTo(0,0);
}

// ---- Bài tập tổng hợp ----
function btHome(){
 P.bt=P.bt||{};P.btd=P.btd||{};
 $('#lu-body').innerHTML=`<div class="lu-card"><span class="tagx">Theo Thông tư 99 · ${KT.BT.length} bài</span><h2>Một công ty, một kỳ kế toán</h2><p class="mut">Định khoản lần lượt từ chứng từ đầu tiên đến kết chuyển lãi lỗ, rồi trả lời các câu hỏi kết quả. Dừng giữa chừng vẫn làm tiếp được trên thiết bị này.</p></div>
 <div class="tnl">${KT.BT.map((b,i)=>{const d=P.btd[b.id],v=P.bt[b.id];return `<button type="button" class="tnc" data-bt="${b.id}"><span class="no">${i+1}</span><span><b>${esc(b.n)}</b><small>${esc(b.d)} · ${b.b.length} bút toán · ${MUC[b.m]}</small></span><span class="sc ${v>=80?'ok':v!=null||d?'mid':''}">${d?`Đang làm ${d.i}/${b.b.length}`:v!=null?v+'%':'Chưa làm'}</span></button>`}).join('')}</div>`;
 $('#lu-body').querySelectorAll('[data-bt]').forEach(x=>x.onclick=()=>btQ(KT.BT.find(b=>b.id===x.dataset.bt)));
}
function btQ(b){
 const d=P.btd[b.id]=P.btd[b.id]||{i:0,ok:0},n=b.b.length;if(d.i>=n)return btCuoi(b);
 const e=b.b[d.i],lam=d.i,duoi=`<details class="lu-card" ${lam?'':'open'}><summary><b>Đề bài</b></summary><p>${esc(b.t)}</p></details>${lam?`<details class="lu-card"><summary><b>Nhật ký đã ghi (${lam} bút toán)</b></summary>${b.b.slice(0,lam).map((x,i)=>`<div class="rv"><b>${i+1}. ${esc(x[0])}</b>${butToanHTML(x[1],x[2])}</div>`).join('')}</details>`:''}`;
 veButToan({top:dauPhien(b.n,lam,n,d.ok),de:e[0],no:e[1],co:e[2],ex:e[3],xp:5,duoi,nut:lam+1>=n?'Trả lời câu hỏi kết quả →':'Bút toán tiếp →',
  xong:ok=>{P.dk.n++;if(ok){P.dk.ok++;P.xp+=5}P.btd[b.id]={i:lam+1,ok:d.ok+(ok?1:0)};saveP()},
  tiep:()=>{btQ(b);window.scrollTo(0,0)},dung:()=>{if(!P.btd[b.id].i)delete P.btd[b.id];saveP();btHome()}});
}
function btCuoi(b){
 const d=P.btd[b.id],n=b.b.length+b.f.length;
 $('#lu-body').innerHTML=`<div class="lu-card"><span class="tagx">${esc(b.n)}</span><h2>Câu hỏi kết quả</h2><p class="mut">Bút toán đúng ${d.ok}/${b.b.length}. Đơn vị: triệu đồng.</p><form id="bt-f" class="tkf">${b.f.map((f,i)=>`<label>${esc(f[0])}<input inputmode="decimal" autocomplete="off" data-kq="${i}" placeholder="Nhập số"><span class="fbi" id="bt-k${i}"></span></label>`).join('')}<div class="nut"><button class="btn pri big">Chấm điểm</button></div></form><div id="bt-r"></div></div>
 <details class="lu-card"><summary><b>Xem lại toàn bộ bút toán</b></summary>${b.b.map((x,i)=>`<div class="rv"><b>${i+1}. ${esc(x[0])}</b>${butToanHTML(x[1],x[2])}</div>`).join('')}</details>`;
 $('#bt-f').onsubmit=ev=>{ev.preventDefault();let ok=0;
  b.f.forEach((f,i)=>{const t=$(`[data-kq="${i}"]`),g=t.value.trim()!==''&&Math.abs(docSo(t.value)-f[1])<0.0005,x=$('#bt-k'+i);if(g)ok++;t.disabled=true;x.className='fbi '+(g?'ok':'no');x.textContent=(g?'✓ Đúng. ':`✗ Đáp số ${soT(f[1])}. `)+f[2]});
  const pct=Math.round((d.ok+ok)/n*100);P.bt[b.id]=Math.max(P.bt[b.id]||0,pct);delete P.btd[b.id];P.xp+=ok*5+(pct>=80?30:0);touchStreak();saveP();luStats();
  ev.target.querySelector('.nut').remove();
  $('#bt-r').innerHTML=`<div class="fbx ${pct>=80?'ok':'no'}"><b>${pct>=80?`Đạt ${pct}%! +30 XP thưởng`:`Kết quả ${pct}%, làm lại để đạt từ 80%`}</b></div><div class="nut"><button class="btn pri big" id="bt-ve">Chọn bài khác</button><button class="btn" id="bt-lai">Làm lại bài này</button></div>`;
  $('#bt-ve').onclick=btHome;$('#bt-lai').onclick=()=>btQ(b)};
}

// ---- Tra tài khoản ----
let traQ='',traTk='',traTab='tq'; // traTk: tài khoản đang mở ('' là danh sách), traTab: phần đang xem
const traDs=r=>`<ul>${r.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const traDu=d=>d[0]&&d[1]?'Có thể dư Nợ hoặc dư Có':d[0]?'Số dư bên Nợ':d[1]?'Số dư bên Có':'Không có số dư cuối kỳ';
const vasTen=n=>((LAWG.find(g=>g.id==='chuan-muc')||{docs:[]}).docs.flatMap(d=>d.cm||[]).find(x=>x[0]===n)||[,''])[1];
const traBai=c=>KT.DK.filter(q=>[...dong(q[4]),...dong(q[5])].some(x=>x[0].slice(0,3)===c));
const chuT=a=>{const t=KT.CT[a.c],
 ben=(x,r)=>`<div><b class="ctd">${x}</b><ul>${r.map(s=>{const[k,...n]=s.split('|');return`<li>${k==='…'?'':`<code>${k}</code> `}${esc(n.join('|'))}</li>`}).join('')}</ul></div>`,
 du=(x,s)=>`<div>${s?`<b>Số dư bên ${x}:</b> ${esc(s)}`:''}</div>`;
 return`<div class="cht" role="group" aria-label="Sơ đồ chữ T tài khoản ${a.c}"><p>TK ${a.c}</p><div class="ctb">${ben('Nợ',t.no)}${ben('Có',t.co)}</div>${t.d[0]||t.d[1]?`<div class="ctb ctu">${du('Nợ',t.d[0])}${du('Có',t.d[1])}</div>`:'<div class="ctk">Tài khoản này không có số dư cuối kỳ.</div>'}</div>
 <p class="mut ctn">Số đứng trước mỗi dòng là tài khoản đối ứng. Sơ đồ chỉ nêu giao dịch thường gặp.</p>`};
// Tài khoản cấp 2 gợi ý cho tài khoản mà Thông tư 99 không chia cấp 2
const traGoi=c=>KT.CD&&KT.CD[c]?KT.CD[c].s.filter(x=>x[0][0]==='~'):[];
// Nội dung dài: hiện câu đầu, phần còn lại bấm mới mở
const traDai=t=>{const m=t.length>420&&t.match(/^.+?[^.\d]\.(?= [A-ZĐ])/);return m?`<p>${esc(m[0])}</p><details><summary>Xem đầy đủ</summary><p>${esc(t.slice(m[0].length+1))}</p></details>`:`<p>${esc(t)}</p>`};
// Mỗi phần một tab, mỗi lần chỉ hiện một phần
const TRA=[
 ['tq','Tổng quan',(a,q)=>{const n=traBai(a.c).length;return`<h3>Sơ đồ chữ T</h3>${chuT(a)}<h3>Mẹo ghi nhớ và đối chiếu</h3><div class="meo">${traDs(q.m)}</div>${n?`<button type="button" class="btn pri" id="tra-lt">Luyện ${n} bài định khoản có TK ${a.c}</button>`:''}${KT.CG.filter(c=>c.lq.includes(a.c)).map(c=>`<button type="button" class="btn cgx" data-cgm="${c.id}">Xem chuyên đề: ${esc(c.n)}</button>`).join('')}`}],
 ['cd','Cấp 2, cấp 3',(a,q)=>a.s.length?`<p>Thông tư 99 chia TK ${a.c} thành ${a.s.filter(x=>x[0].length===4).length} tài khoản cấp 2${a.s.some(x=>x[0].length===5)?`, ${a.s.filter(x=>x[0].length===5).length} tài khoản cấp 3`:''}${a.s.some(x=>x[0].length===6)?`, ${a.s.filter(x=>x[0].length===6).length} tài khoản cấp 4`:''}.</p>${q.s.map((x,i)=>`<section class="vas cd${x[0].length}"><h3><code>${x[0]}</code> ${esc(a.s[i][1])}</h3><p class="mut">Tài khoản cấp ${x[0].length-2}</p>${traDai(x[1])}${x[3]?`<div class="vdb"><p><b>Ví dụ:</b> ${esc(x[2])}</p>${butToanHTML(...x[3].split('>'))}</div>`:''}</section>`).join('')}<p class="mut ctn">Tên và nội dung theo Phụ lục II Thông tư 99/2025/TT-BTC. Số tiền trong ví dụ tính bằng triệu đồng.</p>`
  :`<p><b>Thông tư 99 không quy định tài khoản cấp 2 cho TK ${a.c}.</b> Doanh nghiệp tự mở tài khoản chi tiết theo yêu cầu quản lý và ghi vào Quy chế hạch toán kế toán.</p><p>Nên theo dõi chi tiết theo: ${esc(q.s[0][1])}.</p>${traGoi(a.c).length?`<p>Dưới đây là cách chia thường dùng, lấy số hiệu cấp 2 của Thông tư 200/2014 trước đây để doanh nghiệp tham khảo khi tự mở.</p>`:''}${q.s[0][3]?`<div class="luu"><b>Lưu ý:</b> ${esc(q.s[0][3])}</div>`:''}${traGoi(a.c).map(x=>`<section class="vas"><h3><code>${x[0].slice(1)}</code> ${esc(x[1])}</h3><p>${esc(x[2])}</p><p><b>Cần nhớ:</b> ${esc(x[3])}</p>${x.slice(4).map((t,i,r)=>i%2?'':`<div class="vdb"><p><b>Ví dụ${r.length>2?' '+(i/2+1):''}:</b> ${esc(t)}</p>${butToanHTML(...r[i+1].split('>'))}</div>`).join('')}</section>`).join('')}${traGoi(a.c).length?'<p class="mut ctn">Số hiệu là gợi ý, không bắt buộc. Cách ghi theo Thông tư 99/2025/TT-BTC. Số tiền trong ví dụ tính bằng triệu đồng.</p>':''}`],
 ['nt','Nguyên tắc',(a,q)=>`${q.n.some(x=>x.y.length)?'<div class="ngm"><button type="button" class="btn" id="tra-mo">Mở hết ý chi tiết</button></div>':''}<ol class="ngt">${q.n.map(x=>`<li><b>${x.d?`<i>${esc(x.d)}</i> `:''}${esc(x.h)}</b><p>${esc(x.t)}</p>${x.y.length?`<details><summary>Xem ${x.y.length} ý chi tiết</summary>${traDs(x.y)}</details>`:''}</li>`).join('')}</ol><p class="mut ctn">Chữ, số đầu dòng là điểm tương ứng của TK ${a.c}, Phụ lục II Thông tư 99/2025/TT-BTC.</p>`],
 ['cm','Chuẩn mực',(a,q)=>`${q.v.map(x=>`<section class="vas"><h3>${esc(x[2])}</h3><p class="mut">VAS ${x[0]} ${esc(vasTen(x[0]))}, đoạn ${esc(x[1])}</p>${traDs(KT.VC[x[0]+'|'+x[1]]||[])}<p class="vat"><b>Tác động lên TK ${a.c}:</b> ${esc(x[3])}</p><details><summary>Xem nguyên văn đoạn ${esc(x[1])}</summary>${x[1].split(', ').map(d=>(KT.VN[x[0]+'.'+d]||[]).map((t,i)=>`<p>${i?'':`<b>Đoạn ${d}.</b> `}${esc(t)}</p>`).join('')).join('')}</details></section>`).join('')}${q.k?`<div class="luu"><b>Lưu ý:</b> ${esc(q.k)}</div>`:''}
  <section class="vas"><h3>Ví dụ: ${esc(q.e.t)}</h3><p>${esc(q.e.s)}</p>${q.e.b.map(x=>`<div class="vdb"><p>${esc(x[2])}</p>${butToanHTML(x[0],x[1])}</div>`).join('')}<p><b>Kết quả:</b> ${esc(q.e.r)}</p><p class="mut ctn">Số tiền tính bằng triệu đồng. Bút toán theo Thông tư 99/2025/TT-BTC.</p></section><p class="ctn"><a href="#van-ban-luat">Danh sách 26 chuẩn mực</a></p>`],
 ['bc','Báo cáo tài chính',(a,q)=>[['B01','Báo cáo tình hình tài chính (B01-DN)'],['B02','Báo cáo kết quả hoạt động kinh doanh (B02-DN)']].map(([k,t])=>{const r=q.b.filter(x=>x[0]===k);return r.length?`<h3>${t}</h3><ul class="bcl">${r.map(x=>`<li>${x[1]?`<code>Mã số ${esc(x[1])}</code> `:''}<b>${esc(x[2])}</b><span>${esc(x[3])}</span></li>`).join('')}</ul>`:''}).join('')+'<p class="mut ctn">Mã số theo Phụ lục IV Thông tư 99, doanh nghiệp hoạt động liên tục.</p>'],
 ['ct','Chứng từ',(a,q)=>traDs(q.c)+'<p class="mut ctn">Chứng từ có ký hiệu trong ngoặc là biểu mẫu tại Phụ lục I Thông tư 99. Các chứng từ còn lại do bên ngoài hoặc doanh nghiệp tự lập.</p>']];
let traTai;
// Nạp dữ liệu khi cần; trả về true nếu đã có, chưa có thì hiện "Đang mở" rồi gọi lại ve()
function traNap(ve){
 if(KT.CD&&KT.VC&&KT.CG)return true;
 $('#lu-body').innerHTML='<div class="lu-card"><p>Đang mở…</p></div>';
 traTai=traTai||Promise.all(['chuan-muc-chi-tiet','tai-khoan-chi-tiet','chuyen-de-ke-toan'].map(f=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=`assets/js/${f}.js`;s.onload=ok;s.onerror=()=>{traTai=0;s.remove();no()};document.head.append(s)})));
 const moi=$('#lu-body').firstChild;traTai.then(()=>{if(moi.isConnected)ve()},()=>{if(moi.isConnected)moi.innerHTML='<p>Chưa tải được nội dung. Bạn kiểm tra mạng rồi mở lại mục này.</p>'});
 return false;
}
function traHome(){
 if(!traNap(traHome))return;
 if(traTk)return traXem();
 $('#lu-body').innerHTML=`<div class="lu-card"><h2>Tài khoản kế toán và sơ đồ chữ T</h2><p>Chọn một trong ${KACC.length} tài khoản để ôn.</p><input id="tra-q" aria-label="Tìm tài khoản" placeholder="Gõ số hoặc tên, ví dụ 332, 3331 hoặc cổ tức" autocomplete="off" value="${esc(traQ)}"></div><div id="tra-l" class="lu-card tra"></div>`;
 const draw=()=>{traQ=$('#tra-q').value;const w=traQ.trim().toLowerCase(),co=kFind(traQ),ds=KACC.filter(a=>co.includes(a)||traGoi(a.c).some(x=>x[0].startsWith('~'+w)||x[1].toLowerCase().includes(w)));$('#tra-l').innerHTML=[...new Set(ds.map(a=>a.g))].map(g=>`<h3>${g}</h3><div class="trl">${ds.filter(a=>a.g===g).map(a=>`<button type="button" data-tra="${a.c}"><code>${a.c}</code> ${esc(a.n)}${a.s.length?`<small>Chi tiết: ${a.s.filter(x=>x[0].length===4).map(x=>x[0]).join(', ')}</small>`:traGoi(a.c).length?`<small>Thường mở: ${traGoi(a.c).map(x=>x[0].slice(1)).join(', ')}</small>`:''}</button>`).join('')}</div>`).join('')||'<p class="mut">Không có tài khoản phù hợp.</p>';
  $('#tra-l').querySelectorAll('[data-tra]').forEach(b=>b.onclick=()=>{if(/^\d{4,}$/.test(traQ.trim()))traTab='cd';traMo(b.dataset.tra)})};
 $('#tra-q').oninput=draw;draw();
}
function traMo(c){const cu=traTk;traTk=c;traHome();const e=c?$('#tra-h'):$(`[data-tra="${cu}"]`);if(e){e.focus({preventScroll:true});if(e.scrollIntoView)e.scrollIntoView({block:c?'start':'center'})}}
function traXem(){
 const i=KACC.findIndex(a=>a.c===traTk),a=KACC[i],q=KT.CD[a.c],kia=(b,t)=>b?`<button type="button" class="btn" data-tra="${b.c}" title="${esc(b.n)}">${t(b.c)}</button>`:'<span></span>';
 $('#lu-body').innerHTML=`<div class="lu-card trx"><div class="trn"><button type="button" class="btn" data-tra="">Tất cả tài khoản</button><span>${kia(KACC[i-1],c=>`‹ ${c}`)}${kia(KACC[i+1],c=>`${c} ›`)}</span></div>
 <h2 id="tra-h" tabindex="-1"><code>${a.c}</code> ${esc(a.n)}</h2><p class="trg">${esc(q.g)}</p><p class="mut trs">${a.g} · ${traDu(KT.CT[a.c].d)}</p>
 <div class="trt" role="group" aria-label="Nội dung của tài khoản ${a.c}">${TRA.map(x=>`<button type="button" data-trt="${x[0]}">${x[1]}</button>`).join('')}</div><div id="tra-b" class="trb"></div></div>`;
 const xem=()=>{$('#lu-body').querySelectorAll('[data-trt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.trt===traTab));
  $('#tra-b').innerHTML=TRA.find(x=>x[0]===traTab)[2](a,q);
  if($('#tra-lt'))$('#tra-lt').onclick=()=>{nkStart(traBai(a.c),`Tài khoản ${a.c} · ${a.n}`,traHome);window.scrollTo(0,0)};
  $('#tra-b').querySelectorAll('[data-cgm]').forEach(b=>b.onclick=()=>cgMo(b.dataset.cgm));
  if($('#tra-mo'))$('#tra-mo').onclick=e=>{const d=[...$('#tra-b').querySelectorAll('details')],mo=d.some(x=>!x.open);d.forEach(x=>x.open=mo);e.target.textContent=mo?'Thu gọn ý chi tiết':'Mở hết ý chi tiết'}};
 $('#lu-body').querySelectorAll('[data-trt]').forEach(b=>b.onclick=()=>{traTab=b.dataset.trt;xem()});
 $('#lu-body').querySelectorAll('[data-tra]').forEach(b=>b.onclick=()=>traMo(b.dataset.tra));xem();
}

// ---- Chuyên đề: nghiệp vụ khó, kế toán theo ngành (dữ liệu: chuyen-de-ke-toan.js) ----
let cgId='',cgTab='qt'; // cgId: chuyên đề đang mở ('' là danh sách)
const cgBang=b=>`<div class="cgb"><table><thead><tr>${b.h.map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${b.r.map(r=>`<tr>${r.map((x,i)=>i?`<td>${typeof x==='number'?(x<0?`(${soT(-x)})`:soT(x)):esc(x)}</td>`:`<th scope="row">${esc(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const cgBai=c=>KT.DK.filter(q=>c.bt.includes(q[0]));
const CG=[
 ['qt','Quy trình',c=>`<h3>Các bước</h3><ol class="cgq">${c.qt.map(x=>`<li><b>${esc(x[0])}</b><p>${esc(x[1])}</p>${x[2]?`<small>${/^\d/.test(x[2])?"TK ":""}${esc(x[2])}</small>`:''}</li>`).join('')}</ol><h3>${esc(c.tb.t)}</h3>${cgBang(c.tb)}<h3>Mẹo ghi nhớ</h3><div class="meo">${traDs(c.meo)}</div>`],
 ['nt','Nguyên tắc',c=>c.ngt.map(x=>`<section class="vas"><h3>${esc(x[0])}</h3>${traDs(x[1])}<p class="mut">${esc(x[2])}</p></section>`).join('')+`<p class="mut ctn">Căn cứ: ${esc(c.cc)}</p>`],
 ['vd','Bút toán',c=>`<div class="vat cgd"><b>Tình huống:</b> ${esc(c.de)}</div>${c.vd.map((g,i)=>`<section class="vas"><h3>${i+1}. ${esc(g[0])}</h3>${g[1].map(x=>`<div class="vdb"><p>${esc(x[0])}</p>${butToanHTML(x[1],x[2])}<p class="mut">${esc(x[3])}</p></div>`).join('')}</section>`).join('')}<section class="vas"><h3>${esc(c.dc.t)}</h3>${cgBang(c.dc)}<p><b>Kết quả:</b> ${esc(c.kq)}</p></section><p class="mut ctn">Số tiền tính bằng triệu đồng. ${esc(c.gc)}</p>`],
 ['lo','Lỗi hay gặp',c=>`<div class="cgl">${c.loi.map(x=>`<section class="vas"><p><b>Sai:</b> ${esc(x[0])}</p><p class="vat"><b>Đúng:</b> ${esc(x[1])}</p></section>`).join('')}</div>`],
 ['bt','Bài tập',c=>{const b=cgBai(c),d=b.filter(nkXong).length;return`<h3>${b.length} nghiệp vụ tự định khoản</h3><p>Đã làm đúng ${d}/${b.length}. Mỗi lượt tối đa 10 câu, ưu tiên câu chưa làm đúng, chấm ngay và có giải thích.</p><button type="button" class="btn pri" id="cg-lt">Bắt đầu làm bài</button>`}]];
function cgHome(){
 if(!traNap(cgHome))return;
 const c=KT.CG.find(x=>x.id===cgId);
 if(!c){$('#lu-body').innerHTML=`<div class="lu-card"><h2>Chuyên đề</h2><p>Các nghiệp vụ đi qua nhiều tài khoản, làm trọn từ đầu đến cuối.</p></div>${[...new Set(KT.CG.map(x=>x.nhom))].map(g=>`<h3 class="cgn">${esc(g)}</h3><div class="tnl">${KT.CG.filter(x=>x.nhom===g).map((x,i)=>{const b=cgBai(x),d=b.filter(nkXong).length;return`<button type="button" class="tnc" data-cg="${x.id}"><span class="no">${i+1}</span><span><b>${esc(x.n)}</b><small>${esc(x.d)}</small></span><span class="sc ${d===b.length?'ok':d?'mid':''}">${d}/${b.length} bài tập</span></button>`}).join('')}</div>`).join('')}`;
  $('#lu-body').querySelectorAll('[data-cg]').forEach(b=>b.onclick=()=>cgMo(b.dataset.cg));return}
 $('#lu-body').innerHTML=`<div class="lu-card trx"><div class="trn"><button type="button" class="btn" id="cg-ve">Tất cả chuyên đề</button></div><h2 id="cg-h" tabindex="-1">${esc(c.n)}</h2><p class="trg">${esc(c.d)}</p>
 <div class="trt" role="group" aria-label="Nội dung chuyên đề">${CG.map(x=>`<button type="button" data-cgt="${x[0]}">${x[1]}</button>`).join('')}</div><div id="cg-b" class="trb"></div></div>`;
 const xem=()=>{$('#lu-body').querySelectorAll('[data-cgt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cgt===cgTab));$('#cg-b').innerHTML=CG.find(x=>x[0]===cgTab)[2](c);
  if($('#cg-lt'))$('#cg-lt').onclick=()=>{nkStart(cgBai(c),c.n,cgHome);window.scrollTo(0,0)}};
 $('#lu-body').querySelectorAll('[data-cgt]').forEach(b=>b.onclick=()=>{cgTab=b.dataset.cgt;xem()});
 $('#cg-ve').onclick=()=>{cgId='';cgHome()};xem();
}
// Mở một chuyên đề, kể cả từ trang tài khoản
function cgMo(id){cgId=id;cgTab='qt';if(pm!=='cg'){pm='cg';$('#lu-tabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.pm===pm))}cgHome();const h=$('#cg-h');if(h){h.focus({preventScroll:true});if(h.scrollIntoView)h.scrollIntoView({block:'start'})}}

function applySettings(t){
 if(!t)return;const sv=(id,v)=>{const e=document.getElementById(id);if(e&&v)e.textContent=v};
 sv('hero-badge',t.heroBadge);sv('hero-lead',t.heroLead);sv('top-txt',t.topbar);
 if(t.heroTitle){const e=$('#hero-h1');if(e)e.innerHTML=esc(t.heroTitle).replace(/\*([^*]+)\*/g,'<span>$1</span>').replace(/_([^_]+)_/g,'<mark>$1</mark>')}
 if(t.hours)document.querySelectorAll('.js-hours').forEach(e=>e.textContent=t.hours);
 const ph=(t.phone||'').trim(),pd=ph.replace(/\D/g,''),zl=(t.zalo||pd).replace(/\D/g,'');
 if(pd){document.querySelectorAll('a[href^="tel:"]').forEach(a=>a.href='tel:'+pd);
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(/0901[ .]?455[ .]?988/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/0901[ .]?455[ .]?988/g,ph)}}
 if(zl)document.querySelectorAll('a[href*="zalo.me/"]').forEach(a=>a.href='https://zalo.me/'+zl);
}
applySettings(SITE.settings);
addEventListener('hashchange',route);route();
}
