// Mục Ôn tập > Chuyên đề: nghiệp vụ khó và kế toán theo ngành. Chỉ nạp khi mở tab Chuyên đề hoặc tab Tài khoản.
// Mỗi chuyên đề: id, nhom, n tên, d mô tả, cc căn cứ, lq tài khoản liên quan (trang tài khoản tự có nút dẫn sang),
//   qt quy trình [bước, việc cần làm, tài khoản], tb bảng {h: tiêu đề cột, r: các dòng}, meo mẹo nhớ (khung vàng), ngt nguyên tắc [tên, các ý, căn cứ],
//   de tình huống, vd nhóm bút toán [tên nhóm, [[nghiệp vụ, nợ, có, cách tính]]], dc bảng đối chiếu, kq kết luận,
//   loi lỗi hay gặp [lỗi, cách đúng], bt mã bài định khoản trong KT.DK. Số tiền: triệu đồng.
KT.CG = [
{ id: 'ngoai-te', nhom: 'Nghiệp vụ khó', n: 'Hạch toán ngoại tệ',
  d: 'Chọn tỷ giá, mua bán ngoại tệ, xuất nhập khẩu, ứng trước, vay và đánh giá lại cuối năm',
  cc: 'Phần hướng dẫn TK 413, Phụ lục II Thông tư 99/2025/TT-BTC và Chuẩn mực kế toán số 10.',
  lq: ['111', '112', '113', '131', '244', '331', '341', '413', '515', '635'],
  qt: [
    ['Xác định loại giao dịch', 'Mua bán ngoại tệ, mua hàng, bán hàng, ứng trước, thu nợ, trả nợ hay vay.', ''],
    ['Chọn tỷ giá', 'Tra bảng bên dưới. Phần đã ứng trước hoặc nhận trước giữ tỷ giá của ngày ứng, ngày nhận.', ''],
    ['Ghi sổ', 'Ghi cả số nguyên tệ và số quy đổi, riêng từng ngân hàng, từng khách hàng, từng người bán.', '112, 131, 331, 341'],
    ['Ghi chênh lệch trong kỳ', 'Hai vế quy đổi theo hai tỷ giá khác nhau thì phần lệch là lãi hoặc lỗ, ghi ngay.', 'Lãi 515, lỗ 635'],
    ['Đánh giá lại cuối kỳ', 'Tiền, nợ phải thu, nợ phải trả, khoản vay còn số dư ngoại tệ đều phải đánh giá lại.', 'Lãi 515, lỗ 635'],
    ['Lên báo cáo', 'Chênh lệch đánh giá lại trình bày số thuần giữa lãi và lỗ. Thuyết minh tỷ giá đã dùng.', '']],
  tb: { t: 'Dùng tỷ giá nào?', h: ['Nghiệp vụ', 'Tỷ giá'], r: [
    ['Mua, bán ngoại tệ với ngân hàng', 'Tỷ giá trong hợp đồng mua bán'],
    ['Doanh thu, chi phí, mua hàng, mua tài sản', 'Tỷ giá giao dịch thực tế ngày phát sinh'],
    ['Phần hàng ứng với tiền đã ứng trước', 'Tỷ giá ngày ứng trước cho người bán'],
    ['Phần doanh thu ứng với tiền đã nhận trước', 'Tỷ giá ngày nhận tiền của khách'],
    ['Tiền về, phải thu tăng, phải trả tăng, vay thêm', 'Tỷ giá giao dịch thực tế ngày phát sinh'],
    ['Chi tiền, thu nợ khách hàng, trả nợ người bán', 'Tỷ giá ghi sổ. Doanh nghiệp cũng được chọn dùng tỷ giá giao dịch thực tế'],
    ['Đánh giá lại cuối kỳ', 'Tỷ giá mua bán chuyển khoản trung bình của ngân hàng. Tiền gửi lấy theo ngân hàng mở tài khoản'],
    ['Thuế ở khâu nhập khẩu', 'Tỷ giá tính thuế trên tờ khai hải quan, theo pháp luật về thuế']] },
  meo: [
    'Tăng thực, giảm sổ: tiền, phải thu, phải trả tăng thì dùng tỷ giá thực tế ngày đó; giảm thì dùng tỷ giá ghi sổ (theo cách 1).',
    'Mua bán với ngân hàng, nhìn hợp đồng: số tiền Việt Nam trả hoặc thu tính theo tỷ giá hợp đồng.',
    'Trước ngày nào, giữ giá ngày đó: tiền ứng trước, nhận trước giữ tỷ giá ngày trả, ngày nhận. Phần còn lại lấy tỷ giá ngày giao hàng.',
    'Có thì mừng, nợ thì lo khi tỷ giá lên: tiền và phải thu tăng giá là lãi 515, nợ phải trả tăng giá là lỗ 635. Tỷ giá xuống thì ngược lại.',
    'Thiếu bên nào, bù bên đó: bút toán thiếu bên Có thì ghi Có 515, thiếu bên Nợ thì ghi Nợ 635.',
    'Cuối kỳ hỏi một câu: khoản này sẽ thu hay trả bằng ngoại tệ? Có thì đánh giá lại. Nếu nhận hoặc giao bằng hàng thì thôi.',
    'Đối chiếu: sau đánh giá lại, lấy số dư tiền Việt Nam chia số nguyên tệ phải ra đúng tỷ giá cuối kỳ.'],
  ngt: [
    ['Tỷ giá giao dịch thực tế', ['Là tỷ giá mua bán chuyển khoản trung bình của ngân hàng thương mại nơi doanh nghiệp thường xuyên giao dịch.', 'Được dùng tỷ giá xấp xỉ, lệch không quá 1% so với tỷ giá trên và không ảnh hưởng trọng yếu đến báo cáo.', 'Ngân hàng không công bố loại ngoại tệ đó thì quy đổi qua một đồng tiền trung gian và áp dụng nhất quán.'], 'TK 413, điểm 1.2.1'],
    ['Tỷ giá ghi sổ', ['Có hai cách: thực tế đích danh hoặc bình quân gia quyền.', 'Đích danh: dùng đúng tỷ giá lúc ghi nhận khoản đó, hoặc tỷ giá đã đánh giá lại cuối kỳ trước.', 'Bình quân gia quyền: tổng giá trị quy đổi chia cho tổng nguyên tệ, tính sau mỗi lần thanh toán hoặc cuối kỳ.', 'Tính riêng cho từng tài khoản tiền, từng khách hàng, từng người bán và từng loại ngoại tệ.'], 'TK 413, điểm 1.2.2'],
    ['Hai cách ghi khi chi tiền, thu nợ, trả nợ', ['Cách 1, dùng tỷ giá ghi sổ: chênh lệch hiện ra ở từng bút toán, ghi ngay 515 hoặc 635. Bài này dùng cách 1.', 'Cách 2, dùng tỷ giá giao dịch thực tế cho cả bên Nợ và bên Có: chênh lệch ghi khi phát sinh hoặc dồn lại ghi định kỳ.', 'Theo cách 2, khoản nào hết nguyên tệ mà sổ vẫn còn số tiền Việt Nam thì chuyển hết số lệch vào 515 hoặc 635.', 'Chọn cách nào thì áp dụng nhất quán và nêu trong thuyết minh.'], 'TK 413, điểm 1.4.2, 1.4.3, 4.1.2'],
    ['Khoản nào phải đánh giá lại cuối kỳ', ['Có: tiền mặt, tiền gửi, tiền đang chuyển, phải thu, phải trả, cho vay, đi vay, tiền cọc được nhận lại hoặc phải trả lại bằng ngoại tệ.', 'Không: hàng tồn kho, TSCĐ, tiền ứng trước cho người bán, tiền khách trả trước, chi phí chờ phân bổ.', 'Ngoại lệ: chắc chắn không giao được hàng và phải hoàn lại ngoại tệ thì khoản ứng trước, nhận trước cũng phải đánh giá lại.', 'Phần nợ phải thu đã lập dự phòng khó đòi thì không đánh giá lại.'], 'TK 413, điểm 1.3, 1.5.1; VAS 10 đoạn 10'],
    ['Lãi, lỗ tỷ giá ghi vào đâu', ['Lãi ghi Có 515, lỗ ghi Nợ 635, cả trong kỳ và cuối kỳ.', 'Chênh lệch đánh giá lại cuối kỳ lên báo cáo theo số thuần.', 'TK 413 chỉ dành cho doanh nghiệp Nhà nước nắm 100% vốn có công trình trọng điểm quốc gia, giai đoạn trước hoạt động.', 'Không được cộng chênh lệch tỷ giá vào giá trị công trình đang xây.'], 'TK 413, điểm 1.4.4, 1.5.2, 1.5.4']],
  de: 'Công ty Minh Phát kinh doanh xuất nhập khẩu, ghi sổ bằng đồng Việt Nam, dùng tỷ giá ghi sổ bình quân gia quyền sau mỗi lần phát sinh. Đầu tháng 12, tài khoản USD có 10.000 USD, ghi sổ 260 triệu (26.000 đồng). Tỷ giá dưới đây đều tính bằng đồng cho 1 USD.',
  vd: [
    ['Mua và bán ngoại tệ', [
      ['Mua 20.000 USD của ngân hàng, tỷ giá hợp đồng 26.300.', '1122:526', '1121:526', '20.000 x 26.300 = 526. Tài khoản có 30.000 USD, ghi sổ 786 triệu, bình quân 26.200.'],
      ['Bán 5.000 USD cho ngân hàng, tỷ giá hợp đồng 26.150.', '1121:130.75,635:0.25', '1122:131', 'Thu 5.000 x 26.150 = 130,75. Giá ghi sổ 5.000 x 26.200 = 131. Lỗ 0,25.']]],
    ['Nhập khẩu, trả tiền sau', [
      ['Nhập kho lô hàng 20.000 USD, chưa trả tiền. Tỷ giá giao dịch thực tế 26.250.', '156:525', '331:525', '20.000 x 26.250 = 525.'],
      ['Thuế nhập khẩu 10%, tỷ giá tính thuế trên tờ khai 26.200.', '156:52.4', '3333:52.4', '20.000 x 26.200 = 524. Thuế 524 x 10% = 52,4, cộng vào giá gốc hàng.'],
      ['Thuế GTGT hàng nhập khẩu 10%, được khấu trừ.', '1331:57.64', '33312:57.64', '(524 + 52,4) x 10% = 57,64.'],
      ['Nộp hai khoản thuế trên bằng chuyển khoản.', '3333:52.4,33312:57.64', '1121:110.04', '52,4 + 57,64 = 110,04. Giá gốc lô hàng là 577,4 triệu.'],
      ['Trả người bán 20.000 USD.', '331:525', '1122:524,515:1', 'Nợ ghi sổ 26.250, tiền ghi sổ 26.200. Trả số tiền ghi sổ thấp hơn số nợ nên lãi 1. Còn 5.000 USD, ghi sổ 131.']]],
    ['Ứng trước cho người bán', [
      ['Ứng trước 3.000 USD cho người bán khác. Tỷ giá giao dịch thực tế 26.300.', '331:78.9', '1122:78.6,515:0.3', '3.000 x 26.300 = 78,9. Tiền ghi sổ 3.000 x 26.200 = 78,6. Còn 2.000 USD, ghi sổ 52,4.'],
      ['Nhận hàng 10.000 USD của người bán này. Tỷ giá ngày nhận 26.400.', '156:263.7', '331:263.7', 'Phần đã ứng trước: 3.000 x 26.300 = 78,9. Phần còn nợ: 7.000 x 26.400 = 184,8. Bỏ qua thuế.']]],
    ['Xuất khẩu, thu tiền sau', [
      ['Bán hàng cho khách A 15.000 USD, chưa thu tiền. Tỷ giá 26.300, thuế GTGT 0%.', '131:394.5', '511:394.5', '15.000 x 26.300 = 394,5.'],
      ['Giá vốn của lô hàng là 300 triệu.', '632:300', '156:300', 'Hàng tồn kho đã ghi bằng tiền Việt Nam, không quy đổi lại.'],
      ['Khách A trả 10.000 USD. Tỷ giá ngày thu tiền 26.450.', '1122:264.5', '131:263,515:1.5', 'Tiền về 10.000 x 26.450 = 264,5. Nợ ghi sổ 10.000 x 26.300 = 263. Lãi 1,5.']]],
    ['Khách trả tiền trước', [
      ['Khách B trả trước 4.000 USD. Tỷ giá 26.350.', '1122:105.4', '131:105.4', '4.000 x 26.350 = 105,4. Chưa giao hàng nên chưa có doanh thu.'],
      ['Giao cho khách B lô hàng 9.000 USD. Tỷ giá ngày giao 26.400, thuế GTGT 0%.', '131:237.4', '511:237.4', 'Phần nhận trước: 4.000 x 26.350 = 105,4. Phần còn lại: 5.000 x 26.400 = 132. Giá vốn ghi như trường hợp trên.']]],
    ['Vay ngoại tệ', [
      ['Vay ngân hàng 10.000 USD, tiền về tài khoản. Tỷ giá 26.400.', '1122:264', '3411:264', '10.000 x 26.400 = 264. Tài khoản có 26.000 USD, ghi sổ 686,3.']]],
    ['Đánh giá lại ngày 31/12, tỷ giá 26.500', [
      ['Tiền gửi 26.000 USD, ghi sổ 686,3.', '1122:2.7', '515:2.7', '26.000 x 26.500 = 689. Tài sản tăng 2,7 là lãi.'],
      ['Phải thu khách A 5.000 USD ghi sổ 131,5 và khách B 5.000 USD ghi sổ 132.', '131:1.5', '515:1.5', 'Mỗi khách 5.000 x 26.500 = 132,5. Khách A tăng 1, khách B tăng 0,5.'],
      ['Phải trả người bán 7.000 USD, ghi sổ 184,8.', '635:0.7', '331:0.7', '7.000 x 26.500 = 185,5. Nợ tăng 0,7 là lỗ.'],
      ['Khoản vay 10.000 USD, ghi sổ 264.', '635:1', '3411:1', '10.000 x 26.500 = 265. Nợ tăng 1 là lỗ.']]]],
  dc: { t: 'Bảng đối chiếu cuối năm', h: ['Khoản mục', 'USD', 'Ghi sổ', 'Đánh giá lại', 'Lãi (lỗ)'], r: [
    ['Tiền gửi', 26000, 686.3, 689, 2.7], ['Phải thu khách A', 5000, 131.5, 132.5, 1], ['Phải thu khách B', 5000, 132, 132.5, 0.5],
    ['Phải trả người bán', 7000, 184.8, 185.5, -0.7], ['Khoản vay', 10000, 264, 265, -1]] },
  kq: 'Đánh giá lại lãi 4,2, lỗ 1,7, trình bày số thuần là lãi 2,5 triệu. Lô hàng nhập khẩu còn trong kho giữ nguyên giá đã ghi, không đánh giá lại.',
  loi: [
    ['Đánh giá lại cả tiền ứng trước cho người bán và tiền khách trả trước.', 'Các khoản này sẽ kết thúc bằng hàng, không phải bằng ngoại tệ, nên giữ nguyên tỷ giá ngày ứng, ngày nhận.'],
    ['Ghi toàn bộ lô hàng theo tỷ giá ngày nhận, dù đã ứng trước một phần.', 'Tách hai phần: phần đã ứng dùng tỷ giá ngày ứng, phần còn nợ dùng tỷ giá ngày nhận hàng.'],
    ['Dùng tỷ giá trên tờ khai hải quan để ghi nợ người bán.', 'Tỷ giá tờ khai chỉ dùng tính thuế. Nợ người bán ghi theo tỷ giá giao dịch thực tế.'],
    ['Doanh nghiệp thông thường treo chênh lệch cuối năm trên TK 413.', 'Ghi thẳng vào 515 hoặc 635.'],
    ['Thấy tỷ giá tăng là ghi lãi cho mọi khoản.', 'Tỷ giá tăng thì tiền và nợ phải thu lãi, nhưng nợ phải trả và khoản vay lỗ.'],
    ['Lấy một tỷ giá ghi sổ chung cho tất cả tài khoản ngoại tệ.', 'Tính riêng cho từng ngân hàng, từng khách hàng, từng người bán, từng loại ngoại tệ.'],
    ['Cộng lỗ tỷ giá của khoản vay vào giá trị công trình đang xây.', 'Thông tư 99 không cho cộng. Ghi vào 635.'],
    ['Chỉ ghi số tiền Việt Nam, không theo dõi số USD.', 'Phải theo dõi cả hai, nếu không sẽ không tính được tỷ giá ghi sổ và không đánh giá lại được.']],
  bt: ['k018', 'k019', 'k020', 'k021', 'k022', 'k081', 'k082', 'k083', 'k084', 'k085', 'k086', 'k087', 'k088', 'k089', 'k090', 'k091'] }
];
