// Mục Ôn tập > Chuyên đề: nghiệp vụ khó và kế toán theo ngành. Chỉ nạp khi mở tab Chuyên đề hoặc tab Tài khoản.
// Mỗi chuyên đề: id, nhom, n tên, d mô tả, cc căn cứ, lq tài khoản liên quan (trang tài khoản tự có nút dẫn sang),
//   qt quy trình [bước, việc cần làm, tài khoản], tb bảng {h: tiêu đề cột, r: các dòng}, meo mẹo nhớ (khung vàng), ngt nguyên tắc [tên, các ý, căn cứ],
//   de tình huống, vd nhóm bút toán [tên nhóm, [[nghiệp vụ, nợ, có, cách tính]]], dc bảng đối chiếu, kq kết luận,
//   loi lỗi hay gặp [lỗi, cách đúng], bt mã bài định khoản trong KT.DK, gc ghi chú cuối phần Bút toán. Số tiền: triệu đồng.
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
  bt: ['k018', 'k019', 'k020', 'k021', 'k022', 'k081', 'k082', 'k083', 'k084', 'k085', 'k086', 'k087', 'k088', 'k089', 'k090', 'k091'],
  gc: '1121 và 1122 là tài khoản chi tiết doanh nghiệp tự mở cho tiền Việt Nam và ngoại tệ.' },

{ id: 'vang', nhom: 'Kế toán theo ngành', n: 'Công ty vàng miếng, trang sức',
  d: 'Phân loại vàng, mua bán, sản xuất, gia công, thu đổi, hao hụt, thuế GTGT trực tiếp và cuối năm',
  cc: 'Phụ lục II Thông tư 99/2025/TT-BTC; Chuẩn mực kế toán số 02; Điều 12 Luật Thuế GTGT số 48/2024/QH15 và quy định chi tiết về phương pháp trực tiếp; Nghị định 24/2012/NĐ-CP đã sửa bởi Nghị định 232/2025/NĐ-CP và 390/2026/NĐ-CP. Cập nhật tháng 12/2026.',
  lq: ['111', '152', '154', '155', '156', '228', '229', '333', '511', '621', '632'],
  qt: [
    ['Phân loại vàng theo mục đích', 'Để bán, để sản xuất, để cất trữ giá trị hay chờ tăng giá. Mỗi mục đích một tài khoản.', '156, 152, 1113, 2288'],
    ['Mua vào', 'Ghi loại vàng, hàm lượng, khối lượng, đơn giá, người bán. Từ 5 triệu đồng một ngày với một khách thì không dùng tiền mặt.', '156, 152'],
    ['Sản xuất', 'Giao vàng cho thợ theo khối lượng, thu lại vụn vàng, so hao hụt với định mức rồi tính giá thành.', '621, 622, 627, 154, 155'],
    ['Bán ra, thu đổi, gia công', 'Bán thì ghi doanh thu và giá vốn. Đổi vàng tách thành một lần mua, một lần bán. Gia công chỉ ghi tiền công.', '511, 632'],
    ['Tính thuế GTGT', 'Lấy giá bán trừ giá mua tương ứng, nhân 10%. Theo dõi riêng hoạt động vàng.', '511, 33311'],
    ['Cuối kỳ', 'Cân kiểm kho, lập dự phòng nếu giá giảm, đánh giá lại phần vàng cất trữ giá trị.', '2294, 1113, 515, 635']],
  tb: { t: 'Vàng này ghi vào đâu?', h: ['Mục đích giữ vàng', 'Tài khoản', 'Cuối kỳ'], r: [
    ['Vàng miếng, trang sức mua về để bán', '156', 'Giá gốc, giảm giá thì lập dự phòng 2294'],
    ['Vàng nguyên liệu, vàng cũ mua về để chế tác', '152', 'Giá gốc, giảm giá thì lập dự phòng 2294'],
    ['Nhẫn, dây, lắc tự làm xong', '155', 'Giá thành, giảm giá thì lập dự phòng 2294'],
    ['Vàng giữ trong quỹ để cất trữ giá trị', '111, chi tiết 1113', 'Đánh giá lại theo giá mua trong nước, lãi 515, lỗ 635'],
    ['Vàng mua để chờ tăng giá, ngoài kinh doanh thường xuyên', '2288', 'Giá gốc, có bằng chứng giảm giá thì ghi lỗ vào 635'],
    ['Vàng khách giao để gia công, gửi giữ hộ', 'Không ghi tài khoản', 'Theo dõi ở sổ chi tiết: khách hàng, loại, khối lượng']] },
  meo: [
    'Bán là 156, chế là 152, cất là 1113, chờ giá là 2288.',
    'Vàng trong kho chỉ ghi lỗ trước, không ghi lãi trước: giá giảm thì lập dự phòng, giá tăng thì chờ bán.',
    'Chỉ vàng cất trữ giá trị trong quỹ mới đánh giá lại cả hai chiều: tăng 515, giảm 635.',
    'Đổi vàng là hai giao dịch: mua vàng cũ và bán vàng mới. Tiền bù chỉ là phần chênh.',
    'Vàng của khách không phải của mình: chỉ tiền công mới là doanh thu.',
    'Thuế GTGT vàng tính trên phần chênh: (bán - mua tương ứng) x 10%. Không khấu trừ thuế đầu vào.',
    'Đối chiếu khối lượng: vàng giao thợ = vàng trong sản phẩm + vụn thu lại + hao hụt.'],
  ngt: [
    ['Phân loại vàng', ['Vàng tiền tệ trong TK 111, 112 là vàng dùng để cất trữ giá trị.', 'Vàng làm nguyên vật liệu hoặc hàng hóa để bán là hàng tồn kho, không ghi vào tài khoản tiền.', 'Kim loại quý, đá quý ngoài kinh doanh thường xuyên, mua để chờ tăng giá thì ghi 2288.', 'Vàng nhận gia công, giữ hộ, ký gửi không thuộc quyền sở hữu nên không ghi vào hàng tồn kho của doanh nghiệp.'], 'Thông tư 99: phần chung về tiền, điểm 1; phần chung về hàng tồn kho, điểm 3; TK 228'],
    ['Giá gốc và giá xuất kho', ['Giá gốc gồm giá mua, thuế không được hoàn và chi phí để có hàng tại kho.', 'Vàng miếng, vàng nguyên liệu cùng loại dễ thay thế nhau, thường dùng bình quân gia quyền hoặc nhập trước xuất trước.', 'Trang sức riêng từng món, có đá quý, phù hợp với giá đích danh.', 'Theo dõi cả khối lượng lẫn số tiền, riêng từng loại và từng hàm lượng (vàng 24K, 18K...).'], 'VAS 02; Thông tư 99, phần chung về hàng tồn kho'],
    ['Giá thành và hao hụt', ['Giá thành gồm vàng nguyên liệu, tiền công thợ và chi phí xưởng.', 'Vụn vàng, vàng thừa nhập lại kho thì ghi giảm 621.', 'Hao hụt trong định mức nằm trong giá thành.', 'Phần vượt mức bình thường ghi thẳng vào 632, không tính vào giá thành.'], 'Thông tư 99, TK 621; VAS 02'],
    ['Doanh thu', ['Bán vàng ghi doanh thu theo toàn bộ giá bán, không ghi mỗi phần chênh lệch mua bán.', 'Nhận gia công ghi doanh thu là tiền công, không gồm giá trị vàng của khách.', 'Doanh thu không gồm thuế GTGT, kể cả khi nộp theo phương pháp trực tiếp. Chưa tách được ngay thì ghi gộp, định kỳ ghi giảm doanh thu.'], 'Thông tư 99, TK 511 điểm 1.5.1, 1.5.7'],
    ['Thuế GTGT của hoạt động vàng', ['Mua, bán, chế tác vàng, bạc, đá quý nộp thuế theo phương pháp trực tiếp trên giá trị gia tăng, kể cả khi hoạt động khác của công ty nộp theo khấu trừ. Phải hạch toán riêng.', 'Thuế phải nộp = (giá thanh toán bán ra - giá thanh toán mua vào tương ứng) x 10%.', 'Giá bán ra gồm cả tiền công chế tác và khoản thu thêm.', 'Chênh lệch âm được bù với chênh lệch dương trong kỳ, còn âm thì chuyển sang kỳ sau trong năm. Hết năm dương lịch không chuyển tiếp.', 'Thuế GTGT đầu vào dùng riêng cho hoạt động vàng không được khấu trừ, tính vào giá gốc hoặc chi phí.'], 'Điều 12 Luật 48/2024/QH15; Công văn 6138/CT-QLNT ngày 21/8/2026 của Cục Thuế'],
    ['Giấy phép và thanh toán', ['Mua bán vàng miếng phải có giấy phép của Ngân hàng Nhà nước. Không được kinh doanh vàng miếng qua đại lý ủy nhiệm.', 'Từ 16/10/2026, vàng trang sức, mỹ nghệ không còn là ngành nghề kinh doanh có điều kiện, nhưng vẫn phải đúng quy định về chất lượng, đo lường, niêm yết giá, hóa đơn, thuế.', 'Một khách mua bán vàng từ 5 triệu đồng trở lên trong ngày phải thanh toán không dùng tiền mặt. Cộng tất cả giao dịch trong ngày của khách đó.', 'Bán vàng miếng phải lưu thông tin căn cước hoặc mã số thuế của khách, khối lượng và giá trị giao dịch.'], 'Nghị định 24/2012/NĐ-CP đã sửa đổi: Điều 4 khoản 6, 7, 10; Điều 10, 12'],
    ['Cuối kỳ', ['Hàng tồn kho ghi theo giá thấp hơn giữa giá gốc và giá trị thuần có thể thực hiện được.', 'Dự phòng giảm giá ghi Nợ 632, Có 2294. Giá hồi phục thì hoàn nhập.', 'Vàng tiền tệ đánh giá lại theo giá mua do Ngân hàng Nhà nước công bố. Nếu không công bố thì lấy giá mua của đơn vị được phép kinh doanh vàng và nêu trong thuyết minh.'], 'Thông tư 99: phần chung về tiền, điểm 5; TK 111 điểm 3.16; TK 229']],
  de: 'Công ty Hoàng Minh có giấy phép mua bán vàng miếng và có xưởng làm trang sức. Kế toán theo dõi hàng tồn kho theo phương pháp kê khai thường xuyên, giá xuất kho bình quân sau mỗi lần nhập, đầu tháng 12 kho chưa có hàng. Quỹ có sẵn 10 chỉ vàng cất trữ giá trị, ghi sổ 145 triệu. Giá bán ghi trên hóa đơn đã gồm thuế GTGT. Giá vàng dưới đây là số giả định, bỏ qua các khoản bảo hiểm.',
  vd: [
    ['Mua bán vàng miếng', [
      ['Mua 100 chỉ vàng miếng của doanh nghiệp được phép kinh doanh, giá 15 triệu một chỉ, chuyển khoản.', '156:1500', '112:1500', '100 x 15 = 1.500.'],
      ['Mua lại 20 chỉ vàng miếng cùng loại của khách lẻ, giá 14,7 triệu một chỉ, chuyển khoản.', '156:294', '112:294', '20 x 14,7 = 294. Kho có 120 chỉ, ghi sổ 1.794, bình quân 14,95 triệu một chỉ.'],
      ['Bán 60 chỉ, giá 15,3 triệu một chỉ, thu chuyển khoản.', '112:918', '511:918', '60 x 15,3 = 918. Doanh thu tạm ghi cả thuế GTGT, cuối tháng ghi giảm.'],
      ['Ghi giá vốn 60 chỉ đã bán.', '632:897', '156:897', '60 x 14,95 = 897. Kho còn 60 chỉ, ghi sổ 897.']]],
    ['Sản xuất nhẫn', [
      ['Mua 50 chỉ vàng nguyên liệu, giá 14,4 triệu một chỉ, chuyển khoản.', '152:720', '112:720', '50 x 14,4 = 720.'],
      ['Giao 40 chỉ cho thợ làm 40 chiếc nhẫn.', '621:576', '152:576', '40 x 14,4 = 576. Phiếu xuất ghi rõ khối lượng và hàm lượng.'],
      ['Thu lại 2 chỉ vụn vàng, nhập kho.', '152:28.8', '621:28.8', '2 x 14,4 = 28,8.'],
      ['Cân lại thấy hao hụt 0,8 chỉ, định mức cho phép 0,3 chỉ. Xử lý phần vượt.', '632:7.2', '621:7.2', 'Vượt 0,5 chỉ x 14,4 = 7,2. Phần 0,3 chỉ trong định mức vẫn nằm trong giá thành. Vàng trong nhẫn: 40 - 2 - 0,8 = 37,2 chỉ.'],
      ['Tiền công thợ phải trả.', '622:40', '334:40', 'Công làm trực tiếp ra sản phẩm.'],
      ['Chi phí xưởng, trả bằng chuyển khoản.', '627:20', '112:20', 'Đã gồm thuế GTGT vì xưởng chỉ phục vụ hoạt động vàng, không được khấu trừ.'],
      ['Tập hợp chi phí để tính giá thành.', '154:600', '621:540,622:40,627:20', '621 còn 576 - 28,8 - 7,2 = 540.'],
      ['Nhập kho 40 chiếc nhẫn hoàn thành.', '155:600', '154:600', '600 : 40 = 15 triệu một chiếc.']]],
    ['Bán nhẫn', [
      ['Bán 20 chiếc nhẫn, giá 17 triệu một chiếc gồm cả tiền công, thu chuyển khoản.', '112:340', '511:340', '20 x 17 = 340.'],
      ['Ghi giá vốn 20 chiếc nhẫn.', '632:300', '155:300', '20 x 15 = 300.']]],
    ['Khách đổi vàng cũ lấy nhẫn mới', [
      ['Khách đưa vàng cũ định giá 14 triệu, lấy một chiếc nhẫn giá 17 triệu, chuyển khoản thêm 3 triệu. Vàng cũ dùng làm nguyên liệu.', '152:14,112:3', '511:17', 'Doanh thu là 17, không phải 3. Lập chứng từ mua vàng cũ và hóa đơn bán nhẫn. Tổng giao dịch trên 5 triệu nên phần tiền bù cũng chuyển khoản.'],
      ['Ghi giá vốn chiếc nhẫn.', '632:15', '155:15', 'Giá thành 15 triệu một chiếc.']]],
    ['Nhận gia công', [
      ['Khách mang 5 chỉ vàng đến đặt làm lắc, tiền công 4 triệu, thu tiền mặt khi giao hàng.', '111:4', '511:4', '5 chỉ vàng của khách không ghi vào 152, chỉ theo dõi ở sổ chi tiết. Chi phí làm lắc bỏ qua cho gọn.']]],
    ['Thuế GTGT cuối tháng', [
      ['Ghi thuế GTGT phải nộp theo phương pháp trực tiếp, thuế suất 10%.', '511:9.85', '33311:9.85', 'Tổng giá trị gia tăng 98,5 x 10% = 9,85. Cách tính từng hoạt động ở bảng cuối trang.']]],
    ['Đánh giá cuối năm', [
      ['Kho còn 60 chỉ vàng miếng, giá gốc 897. Giá bán ước tính 14,9 triệu một chỉ, chi phí bán 0,05 triệu một chỉ.', '632:6', '2294:6', 'Giá trị thuần: 60 x (14,9 - 0,05) = 891, thấp hơn giá gốc 6.'],
      ['10 chỉ vàng cất trữ giá trị trong quỹ, ghi sổ 145. Giá mua trong nước 14,8 triệu một chỉ.', '1113:3', '515:3', '10 x 14,8 = 148, tăng 3 là lãi. 1113 là tài khoản chi tiết doanh nghiệp tự mở.']]]],
  dc: { t: 'Bảng tính thuế GTGT tháng 12', h: ['Hoạt động', 'Bán ra', 'Mua vào tương ứng', 'Giá trị gia tăng', 'Thuế 10%'], r: [
    ['Vàng miếng, 60 chỉ', 918, 897, 21, 2.1], ['Nhẫn, 21 chiếc', 357, 283.5, 73.5, 7.35], ['Tiền công gia công', 4, 0, 4, 0.4], ['Cộng', 1279, 1180.5, 98.5, 9.85]] },
  kq: 'Vàng nguyên liệu tính cho mỗi chiếc nhẫn là 540 : 40 = 13,5 triệu, tiền công thợ và chi phí xưởng không được trừ khi tính thuế. Doanh thu thuần 1.279 - 9,85 = 1.269,15; giá vốn 897 + 7,2 + 300 + 15 + 6 = 1.225,2; lãi gộp 43,95 triệu.',
  loi: [
    ['Ghi toàn bộ vàng vào TK 111 vì cho rằng vàng cũng là tiền.', 'Vàng để bán ghi 156, vàng để chế tác ghi 152. Chỉ vàng cất trữ giá trị mới ghi 111.'],
    ['Giá vàng lên, ghi tăng giá trị hàng tồn kho và ghi lãi.', 'Hàng tồn kho giữ giá gốc. Lãi chỉ ghi khi bán.'],
    ['Đổi vàng chỉ ghi doanh thu phần tiền khách bù.', 'Ghi đủ hai giao dịch: mua vàng cũ và bán vàng mới theo giá trị từng món.'],
    ['Nhập vàng của khách đặt gia công vào 152.', 'Không ghi tài khoản, chỉ theo dõi ở sổ chi tiết. Lập phiếu nhận ghi rõ khối lượng, hàm lượng và chữ ký hai bên.'],
    ['Tính thuế GTGT vàng bằng thuế đầu ra trừ thuế đầu vào.', 'Dùng phương pháp trực tiếp: (giá bán - giá mua tương ứng) x 10%.'],
    ['Trừ cả tiền công thợ, điện, thuê mặt bằng khi tính giá trị gia tăng.', 'Chỉ trừ giá mua vàng, bạc, đá quý tương ứng với phần đã bán.'],
    ['Tính hết hao hụt của thợ vào giá thành.', 'Lập định mức hao hụt cho từng loại sản phẩm. Phần vượt ghi vào 632 hoặc đòi bồi thường.'],
    ['Chia giao dịch thành nhiều lần dưới 5 triệu để thu tiền mặt.', 'Ngưỡng 5 triệu tính trên tổng giao dịch trong ngày của một khách.'],
    ['Mua vàng của khách lẻ mà không lưu chứng từ.', 'Lưu chứng từ thu mua có thông tin người bán, loại vàng, khối lượng, đơn giá, kèm chứng từ chuyển khoản. Thiếu chứng từ thì khó chứng minh giá mua khi tính thuế GTGT và thuế TNDN.']],
  bt: ['k023', 'k024', 'k025', 'k026', 'k027', 'k028', 'k029', 'k030', 'k031', 'k032', 'k033', 'k034', 'k035', 'k036'],
  gc: 'Bài dùng cách ghi doanh thu gồm cả thuế rồi ghi giảm cuối tháng. Nếu tách được thuế ngay khi bán thì ghi Có 511 và Có 33311 cùng lúc.' }
];
