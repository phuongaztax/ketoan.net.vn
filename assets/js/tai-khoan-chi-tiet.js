// Nội dung chi tiết 71 tài khoản cấp 1 theo Thông tư 99/2025/TT-BTC, app.js tự nạp khi mở mục Tài khoản, sơ đồ chữ T.
// @số tài khoản. #n nguyên tắc kế toán: "điểm|nhãn ngắn|nội dung" theo đúng điểm của Phụ lục II, dòng "- " là ý con.
// #g câu tóm tắt công dụng. #v chuẩn mực: "số|đoạn|chuẩn mực quy định|tác động lên tài khoản", dòng "!|" là lưu ý, chỗ khác Thông tư 99.
// #e ví dụ: "*tên|tình huống", "nợ>có|diễn giải" (triệu đồng, dạng 156:100,133:10), "=kết luận".
// #s cấp 2, cấp 3: "mã|nội dung|tình huống ví dụ|nợ>có". Không có cấp 2: "?|theo dõi chi tiết theo||ghi chú", thêm các dòng gợi ý "~mã cũ Thông tư 200|tên|nội dung|cần nhớ|tình huống|nợ>có|tình huống|nợ>có…".
// #b vị trí trên báo cáo tài chính: "báo cáo|mã số|tên chỉ tiêu|cách lấy số liệu" (Phụ lục IV).
// #c chứng từ, ký hiệu trong ngoặc là biểu mẫu Phụ lục I. #m mẹo ghi nhớ và đối chiếu.
// Sửa xong chạy: node tools/kiem-tra-on-tap.js
KT.CD = {};
`
@111
#g
Tiền mặt đang có trong quỹ của doanh nghiệp.
#s
?|từng loại tiền: tiền Việt Nam, ngoại tệ, vàng tiền tệ
~1111|Tiền Việt Nam|Phản ánh tiền Việt Nam thu vào, chi ra và còn tồn trong quỹ của doanh nghiệp.|Ghi theo số tiền thực tế, không phải quy đổi hay đánh giá lại cuối kỳ. Mỗi lần thu, chi phải có phiếu thu, phiếu chi. Cuối ngày đối chiếu sổ kế toán, sổ quỹ và tiền đếm thực tế.|Bán hàng thu tiền mặt 11 triệu, gồm thuế GTGT 1 triệu.|1111:11>511:10,33311:1|Kiểm kê thiếu 2 triệu, chưa rõ nguyên nhân.|1381:2>1111:2|Kiểm kê thừa 1 triệu, chưa rõ nguyên nhân.|1111:1>3381:1
~1112|Ngoại tệ|Phản ánh ngoại tệ thu vào, chi ra và còn tồn trong quỹ, ghi sổ theo giá trị quy đổi ra đồng Việt Nam.|Theo dõi song song số nguyên tệ (USD, EUR) và số quy đổi. Bên Nợ dùng tỷ giá giao dịch thực tế. Bên Có dùng tỷ giá giao dịch thực tế hoặc tỷ giá ghi sổ, chọn một cách và giữ nhất quán. Cuối kỳ phải đánh giá lại: lãi ghi 515, lỗ ghi 635.|Rút 1.000 USD từ tài khoản ngân hàng về quỹ, tỷ giá 26.000 đồng.|1112:26>1122:26|Bán 500 USD cho ngân hàng với giá 25.900 đồng, nhận tiền mặt. Tỷ giá ghi sổ 26.000 đồng.|1111:12.95,635:0.05>1112:13|Cuối năm quỹ còn 500 USD ghi sổ 13 triệu, tỷ giá đánh giá lại 26.400 đồng.|1112:0.2>515:0.2
~1113|Vàng tiền tệ|Phản ánh vàng giữ trong quỹ với mục đích cất trữ giá trị.|Vàng mua về để sản xuất hoặc để bán không ghi ở đây mà ghi 152, 156. Theo dõi theo loại, số lượng, phẩm chất. Cuối kỳ đánh giá lại theo giá mua do Ngân hàng Nhà nước công bố; nếu không có thì theo giá mua của đơn vị được phép kinh doanh vàng và phải thuyết minh. Lãi ghi 515, lỗ ghi 635.|Chuyển khoản mua vàng để cất trữ, giá 300 triệu, đã nhập quỹ.|1113:300>1121:300|Cuối năm giá mua vào của số vàng này là 310 triệu.|1113:10>515:10|Nếu giá mua vào chỉ còn 292 triệu.|635:8>1113:8
#n
a|Nội dung phản ánh|Phản ánh tình hình thu, chi, tồn tiền tại quỹ của doanh nghiệp, gồm tiền Việt Nam, ngoại tệ và vàng tiền tệ.
b|Phiếu thu, phiếu chi|Nhập, xuất quỹ phải có phiếu thu, phiếu chi, đủ chữ ký hoặc xác nhận của người nhận, người giao, người có thẩm quyền cho phép, theo chế độ chứng từ và quy chế kiểm soát, quản trị nội bộ. Một số trường hợp đặc biệt phải kèm lệnh nhập quỹ, xuất quỹ.
c|Sổ quỹ ghi hằng ngày|Kế toán quỹ mở sổ kế toán quỹ tiền mặt, ghi hằng ngày, liên tục theo trình tự phát sinh các khoản thu, chi, nhập, xuất quỹ (cả ngoại tệ) và tính ra số tồn quỹ tại mọi thời điểm.
d|Trách nhiệm thủ quỹ|Thủ quỹ chịu trách nhiệm quản lý và nhập, xuất quỹ; thường xuyên kiểm kê tiền thực tế và đối chiếu sổ quỹ với sổ kế toán tiền mặt. Có chênh lệch thì kế toán và thủ quỹ phải kiểm tra lại, tìm nguyên nhân và kiến nghị cách xử lý kịp thời.
đ|Giao dịch tiền mặt đúng luật|Giao dịch bằng tiền mặt phải tuân thủ pháp luật liên quan, ví dụ quy định khi góp vốn, mua bán, chuyển nhượng phần vốn góp vào doanh nghiệp khác.
#v
24|4|Tiền gồm tiền tại quỹ, tiền đang chuyển và tiền gửi không kỳ hạn. Chuyển nội bộ giữa các khoản tiền không phải là luồng tiền.|Thu, chi với bên ngoài qua TK 111 lên báo cáo lưu chuyển tiền tệ. Rút ngân hàng về quỹ hoặc nộp quỹ vào ngân hàng thì không lên.
10|8, 10|Ngoại tệ ghi theo tỷ giá ngày giao dịch, cuối kỳ báo cáo theo tỷ giá cuối kỳ.|Tiền mặt ngoại tệ phải đánh giá lại cuối kỳ. Lãi vào 515, lỗ vào 635.
#e
*Rút tiền ngân hàng rồi chi mua đồ dùng|Rút 50 triệu về quỹ, sau đó chi 5 triệu tiền mặt mua văn phòng phẩm dùng ngay.
111:50>112:50|Chuyển từ tiền này sang tiền khác, theo VAS 24 không phải luồng tiền.
642:5>111:5|Tiền ra khỏi doanh nghiệp, là luồng tiền chi của hoạt động kinh doanh.
=Báo cáo lưu chuyển tiền tệ chỉ có 5 triệu tiền chi, không có 50 triệu.
#b
B01|111|Tiền|Số dư Nợ TK 111, cộng với TK 112 và 113 (chỉ phần không bị hạn chế sử dụng)
B01|165, 274|Tài sản ngắn hạn khác, Tài sản dài hạn khác|Phần tiền bị hạn chế sử dụng, tùy ngắn hạn hay dài hạn
#c
Phiếu thu (01-TT)
Phiếu chi (02-TT)
Giấy đề nghị thanh toán (05-TT)
Biên lai thu tiền (06-TT)
Bảng kê vàng tiền tệ (07-TT)
Bảng kiểm kê quỹ (08a-TT dùng cho VND, 08b-TT dùng cho ngoại tệ, vàng tiền tệ)
Bảng kê chi tiền (09-TT)
Lệnh nhập quỹ, xuất quỹ (trường hợp đặc biệt)
#m
Tiền vào quỹ ghi Nợ, tiền ra khỏi quỹ ghi Có.
Quỹ không bao giờ âm: tồn quỹ trên sổ phải từ 0 trở lên ở mọi thời điểm, không chỉ cuối tháng. Sổ quỹ âm nghĩa là ghi sai ngày, thiếu phiếu thu hoặc có khoản chi chưa đúng.
Đối chiếu ba số phải bằng nhau: sổ kế toán TK 111, sổ quỹ của thủ quỹ, tiền đếm thực tế.
@112
#g
Tiền gửi không kỳ hạn tại ngân hàng và tổ chức được phép nhận tiền gửi.
#s
?|từng loại tiền và từng tài khoản ngân hàng
~1121|Tiền Việt Nam|Phản ánh tiền Việt Nam gửi không kỳ hạn tại từng ngân hàng.|Ghi sổ theo giấy báo Có, báo Nợ hoặc sao kê. Mở chi tiết từng tài khoản ở từng ngân hàng và đối chiếu số dư với sao kê. Khoản thấu chi không ghi âm TK 112 mà ghi như khoản vay.|Khách trả nợ 110 triệu qua ngân hàng.|1121:110>131:110|Chuyển khoản trả người bán 66 triệu.|331:66>1121:66
~1122|Ngoại tệ|Phản ánh ngoại tệ gửi không kỳ hạn tại ngân hàng, ghi sổ theo giá trị quy đổi.|Theo dõi từng loại ngoại tệ ở từng ngân hàng. Cuối kỳ đánh giá lại theo tỷ giá mua bán chuyển khoản trung bình của chính ngân hàng mở tài khoản.|Khách trả 5.000 USD, tỷ giá hôm nay 26.200 đồng. Khoản phải thu ghi sổ theo tỷ giá 26.000 đồng.|1122:131>131:130,515:1|Cuối năm còn 10.000 USD ghi sổ 260 triệu, tỷ giá đánh giá lại 26.400 đồng.|1122:4>515:4
~1123|Vàng tiền tệ|Phản ánh vàng tiền tệ gửi tại ngân hàng, nếu pháp luật cho phép.|Cách ghi giống vàng tiền tệ trong quỹ: chỉ gồm vàng để cất trữ giá trị, cuối kỳ đánh giá lại theo giá mua trong nước.|Cuối năm giá mua vào của số vàng đang gửi tăng 10 triệu.|1123:10>515:10
#n
|Nội dung phản ánh|Phản ánh số hiện có và biến động tăng, giảm tiền gửi không kỳ hạn tại ngân hàng, tổ chức khác được phép nhận tiền gửi, gồm tiền Việt Nam, ngoại tệ...
a|Căn cứ ghi sổ|Căn cứ ghi sổ là giấy báo Có, báo Nợ hoặc bản sao kê của ngân hàng, kèm chứng từ gốc (ủy nhiệm chi, ủy nhiệm thu, séc chuyển khoản, séc bảo chi...).
b|Đối chiếu, xử lý chênh lệch|Nhận chứng từ ngân hàng phải đối chiếu với chứng từ gốc. Có chênh lệch giữa sổ kế toán, chứng từ gốc và chứng từ ngân hàng thì báo ngân hàng để cùng xác minh, xử lý kịp thời. Cuối tháng chưa rõ nguyên nhân thì:
- Ghi sổ theo số của ngân hàng.
- Số kế toán lớn hơn số ngân hàng: phần lệch ghi Nợ TK 138.
- Số kế toán nhỏ hơn số ngân hàng: phần lệch ghi Có TK 338.
- Sang tháng sau tiếp tục đối chiếu, tìm nguyên nhân để điều chỉnh sổ.
c|Chi tiết từng tài khoản|Hạch toán chi tiết theo từng tài khoản ở từng ngân hàng, tổ chức để tiện kiểm tra, đối chiếu.
d|Thấu chi là khoản vay|Khoản thấu chi không được ghi âm trên tài khoản tiền gửi mà phản ánh tương tự khoản vay ngân hàng.
đ|Vàng tiền tệ gửi ngân hàng|Việc gửi vàng tiền tệ vào ngân hàng theo pháp luật liên quan; kế toán vàng tiền tệ gửi ngân hàng (nếu có) làm tương tự TK 111.
#v
24|4, 32|Tiền gửi không kỳ hạn là tiền. Khoản tiền lớn bị hạn chế sử dụng phải trình bày giá trị và lý do.|Số dư bị phong tỏa vẫn theo dõi ở TK 112 nhưng phải thuyết minh riêng, không coi như tiền dùng được ngay.
10|8, 10|Khoản mục tiền tệ có gốc ngoại tệ báo cáo theo tỷ giá cuối kỳ.|Tiền gửi ngoại tệ phải đánh giá lại cuối kỳ. Lãi vào 515, lỗ vào 635.
16|4|Lãi của khoản thấu chi là chi phí đi vay.|Rút quá số dư là đi vay: ghi nợ vay ở TK 341, lãi thấu chi ghi vào 635, không để TK 112 âm.
#e
*Đánh giá lại tiền gửi USD cuối năm|Còn 10.000 USD, đang ghi sổ theo tỷ giá 26.000 đồng là 260 triệu. Tỷ giá cuối năm 26.400 đồng.
112:4>515:4|10.000 USD x (26.400 - 26.000) = 4 triệu.
=Số dư lên báo cáo là 264 triệu, đúng bằng 10.000 USD x 26.400. Khoản lãi 4 triệu không phải luồng tiền.
#b
B01|111|Tiền|Số dư Nợ TK 112, cộng với TK 111 và 113 (chỉ phần không bị hạn chế sử dụng)
B01|165, 274|Tài sản ngắn hạn khác, Tài sản dài hạn khác|Phần tiền gửi bị hạn chế sử dụng, ví dụ bị phong tỏa
B01|321|Vay và nợ thuê tài chính ngắn hạn|Phần thấu chi, vì được phản ánh như khoản vay
#c
Giấy báo Có, giấy báo Nợ của ngân hàng
Bản sao kê tài khoản ngân hàng
Ủy nhiệm chi, ủy nhiệm thu
Séc chuyển khoản, séc bảo chi
Giấy nộp tiền, giấy rút tiền
Giấy đề nghị thanh toán (05-TT)
#m
Tiền vào tài khoản ghi Nợ, tiền ra ghi Có. Sổ ngân hàng thì ngược lại: "báo Có" của ngân hàng là bên Nợ TK 112 của mình.
Số dư TK 112 phải khớp số dư trên sao kê, từng tài khoản, từng ngân hàng.
Không có số dư âm: âm là thấu chi, phải chuyển sang theo dõi như khoản vay (TK 341).
@113
#g
Tiền đã nộp hoặc đã chuyển đi nhưng chưa nhận được báo Có, báo Nợ của ngân hàng.
#s
?|từng loại tiền: tiền Việt Nam, ngoại tệ
~1131|Tiền Việt Nam|Phản ánh tiền Việt Nam đã nộp hoặc chuyển đi nhưng chưa nhận được báo Có, báo Nợ của ngân hàng.|Số dư thường chỉ tồn tại vài ngày. Còn dư lâu thì phải kiểm tra lại với ngân hàng.|Ngày 31/12 nộp 80 triệu tiền mặt vào ngân hàng, chưa có báo Có.|1131:80>1111:80|Ngày 2/1 nhận báo Có.|1121:80>1131:80
~1132|Ngoại tệ|Phản ánh ngoại tệ đã nộp hoặc chuyển đi nhưng chưa nhận được báo Có, báo Nợ.|Vẫn là khoản mục tiền tệ có gốc ngoại tệ nên cuối kỳ còn số dư thì phải đánh giá lại.|Nộp 2.000 USD tiền mặt vào ngân hàng, tỷ giá 26.000 đồng, chưa có báo Có.|1132:52>1112:52
#n
|Các khoản tiền đang chuyển|Phản ánh các khoản tiền của doanh nghiệp đang trên đường chuyển, gồm:
- Đã nộp vào ngân hàng, đã gửi bưu điện... để chuyển cho ngân hàng nhưng chưa nhận được giấy báo Có.
- Đã chuyển trả cho doanh nghiệp khác nhưng bên đó chưa nhận được khoản thanh toán.
#v
24|4|Tiền đang chuyển được tính là tiền.|Cuối kỳ TK 113 cộng cùng TK 111, 112 vào chỉ tiêu Tiền, không để ở phải thu.
10|10|Khoản mục tiền tệ có gốc ngoại tệ báo cáo theo tỷ giá cuối kỳ.|Ngoại tệ đang chuyển cuối kỳ cũng phải đánh giá lại.
#e
*Nộp tiền vào ngân hàng ngày cuối năm|Ngày 31/12 nộp 80 triệu tiền mặt, ngày 2/1 mới nhận báo Có.
113:80>111:80|Ngày 31/12: tiền đã rời quỹ, chưa có báo Có.
112:80>113:80|Ngày 2/1: nhận báo Có.
=Báo cáo ngày 31/12 vẫn có đủ 80 triệu trong chỉ tiêu Tiền.
#b
B01|111|Tiền|Số dư Nợ TK 113, cộng với TK 111 và 112 (chỉ phần không bị hạn chế sử dụng)
#c
Phiếu chi (02-TT)
Giấy nộp tiền, bảng kê nộp séc
Ủy nhiệm chi đã gửi ngân hàng
Phiếu gửi tiền qua bưu điện
Giấy báo Có, báo Nợ (khi tiền đã đến nơi)
#m
Đây là "phòng chờ" của tiền: tiền rời đi ghi Nợ, tiền đến nơi ghi Có.
Chỉ dùng khi hai đầu lệch ngày, thường gặp ở cuối tháng. Tiền đến trong ngày thì không cần TK 113.
Số dư cuối kỳ phải hết trong vài ngày đầu kỳ sau; để lâu là dấu hiệu quên ghi hoặc chuyển nhầm.
@121
#g
Cổ phiếu, trái phiếu và chứng khoán khác mua vào để bán lại kiếm lời.
#s
?|từng loại chứng khoán: cổ phiếu, trái phiếu
~1211|Cổ phiếu|Phản ánh cổ phiếu mua để bán lại kiếm lời.|Ghi theo giá gốc. Nhận cổ tức bằng cổ phiếu thì chỉ theo dõi số lượng tăng thêm, không ghi tăng giá trị. Cuối kỳ giá thị trường thấp hơn giá gốc thì lập dự phòng 2291.|Mua cổ phiếu 400 triệu để bán lại.|1211:400>1121:400|Bán toàn bộ thu 450 triệu.|1121:450>1211:400,515:50
~1212|Trái phiếu|Phản ánh trái phiếu mua để bán lại kiếm lời.|Trái phiếu định giữ đến ngày đáo hạn thì ghi TK 1282, không ghi ở đây.|Mua trái phiếu 200 triệu để bán lại.|1212:200>1121:200
~1218|Chứng khoán và công cụ tài chính khác|Phản ánh chứng khoán kinh doanh không phải cổ phiếu, trái phiếu, như chứng chỉ quỹ.|Cũng ghi theo giá gốc và lập dự phòng khi giảm giá.|Mua chứng chỉ quỹ 50 triệu để bán lại.|1218:50>1121:50
#n
1.1|Nội dung phản ánh|Phản ánh giá trị hiện có và tình hình mua, bán chứng khoán nắm giữ để kinh doanh, kể cả loại đáo hạn trên 12 tháng nhưng mua vào, bán ra để kiếm lời.
- Gồm cổ phiếu, trái phiếu, chứng khoán và công cụ tài chính khác: chứng chỉ quỹ, quyền mua cổ phần, chứng quyền, quyền chọn mua, quyền chọn bán, hợp đồng tương lai, thương phiếu, hối phiếu, khoản nợ hoặc cho vay được mua bán lại để kiếm lời.
- Không gồm khoản nắm giữ đến ngày đáo hạn: cho vay theo khế ước, tiền gửi có kỳ hạn, trái phiếu, thương phiếu, tín phiếu, kỳ phiếu giữ đến đáo hạn.
1.2|Ghi nhận ban đầu|Ghi nhận ban đầu theo giá trị hợp lý của các khoản thanh toán tại thời điểm giao dịch. Chi phí mua (môi giới, giao dịch, cung cấp thông tin, thuế, phí ngân hàng...) tính vào chi phí tài chính trong kỳ. Thời điểm ghi nhận là khi có quyền sở hữu:
- Chứng khoán niêm yết: thời điểm khớp lệnh (T+0).
- Chứng khoán chưa niêm yết: thời điểm chính thức có quyền sở hữu theo pháp luật.
1.3|Cổ tức, lãi được nhận|Hạch toán đầy đủ, kịp thời thu nhập từ đầu tư chứng khoán kinh doanh:
- (a) Cổ tức bằng tiền của giai đoạn sau ngày đầu tư ghi vào doanh thu tài chính; cổ tức, lãi bằng tiền của giai đoạn trước ngày đầu tư ghi giảm giá trị khoản đầu tư.
- (b) Nhận cổ phiếu do bên phát hành dùng thặng dư vốn, các quỹ, lợi nhuận sau thuế để phát hành thêm (cổ tức bằng cổ phiếu): chỉ theo dõi số lượng tăng thêm trên thuyết minh, không ghi giá trị cổ phiếu, không ghi doanh thu, không ghi tăng TK 121.
1.4|Sổ chi tiết|Mở sổ chi tiết theo từng loại chứng khoán, từng đối tượng, mệnh giá, giá mua thực tế, từng loại nguyên tệ dùng để đầu tư.
1.5|Giá vốn khi bán|Khi thanh lý, nhượng bán, hoán đổi: giá vốn tính cho từng loại chứng khoán theo bình quân gia quyền hoặc nhập trước xuất trước, áp dụng nhất quán qua các kỳ. Đổi phương pháp thì trình bày, thuyết minh như thay đổi chính sách kế toán.
1.6|Dự phòng giảm giá|Cuối kỳ, giá thị trường giảm xuống thấp hơn giá gốc thì lập dự phòng tổn thất theo hướng dẫn tại TK 229.
1.7|Không được phân loại lại|Trong thời gian nắm giữ không được tái phân loại chứng khoán kinh doanh thành khoản đầu tư nắm giữ đến ngày đáo hạn và ngược lại.
1.8|Chứng khoán có gốc ngoại tệ|Chứng khoán kinh doanh là khoản mục tiền tệ có gốc ngoại tệ: tỷ giá giao dịch, tỷ giá ghi sổ, đánh giá lại theo TK 413.
#v
14|25, 27|Cổ tức ghi doanh thu khi được quyền nhận. Lãi dồn tích trước ngày mua khoản đầu tư không phải là doanh thu.|Cổ tức, lãi của giai đoạn trước ngày mua ghi giảm TK 121, chỉ phần sau ngày mua mới vào 515.
01|8|Thận trọng: không ghi tài sản cao hơn giá trị thật, phải lập dự phòng nhưng không lập quá lớn.|Giá thị trường thấp hơn giá trị ghi sổ thì lập dự phòng ở TK 2291. Giá tăng thì chưa ghi lãi.
24|9|Mua, bán chứng khoán để kinh doanh là luồng tiền từ hoạt động kinh doanh.|Tiền mua, bán chứng khoán ở TK 121 xếp vào hoạt động kinh doanh, không xếp vào hoạt động đầu tư.
!|Việt Nam chưa có chuẩn mực riêng về công cụ tài chính. Cách ghi giá gốc, chi phí mua và dự phòng của TK 121 làm theo Thông tư 99.
#e
*Cổ tức của giai đoạn trước ngày mua|Mua cổ phiếu 400 triệu. Sau đó nhận 5 triệu cổ tức của giai đoạn trước ngày mua. Cuối năm giá thị trường còn 370 triệu.
121:400>112:400|Mua để bán lại kiếm lời.
112:5>121:5|Cổ tức trước ngày mua là thu hồi vốn, không phải doanh thu.
635:25>2291:25|Giá ghi sổ 395 triệu, thị trường 370 triệu, lập dự phòng 25 triệu.
=Giá trị thuần trên báo cáo là 370 triệu. Nếu giá tăng lên 420 triệu thì không ghi lãi.
#b
B01|121|Chứng khoán kinh doanh|Số dư Nợ TK 121
B01|122|Dự phòng giảm giá chứng khoán kinh doanh|Số dư Có TK 2291, ghi số âm
#c
Hợp đồng mua bán chứng khoán
Thông báo khớp lệnh, xác nhận giao dịch của công ty chứng khoán
Sao kê tài khoản giao dịch chứng khoán
Giấy chứng nhận sở hữu cổ phần, trái phiếu, sổ cổ đông
Thông báo chia cổ tức, trả lãi
Giấy báo Nợ, báo Có của ngân hàng
#m
Nhớ mục đích: mua để bán kiếm lời thì vào 121, giữ đến ngày đáo hạn thì vào 128.
Mua ghi Nợ, bán ghi Có theo giá vốn. Lãi bán ghi 515, lỗ bán ghi 635.
Phí mua không cộng vào giá gốc mà đưa thẳng vào 635.
Đối chiếu số lượng từng mã với sao kê của công ty chứng khoán.
@128
#g
Tiền gửi có kỳ hạn, trái phiếu, cho vay giữ đến ngày đáo hạn để thu lãi.
#s
1281|Phản ánh số hiện có và tình hình tăng, giảm của tiền gửi có kỳ hạn và các công cụ tài chính khác có tính chất tương tự tiền gửi có kỳ hạn.|Gửi 1.200 triệu kỳ hạn 6 tháng.|1281:1200>112:1200
1282|Phản ánh số hiện có và tình hình tăng, giảm của các loại trái phiếu mà doanh nghiệp có khả năng và có ý định nắm giữ đến ngày đáo hạn và các công cụ tài chính khác có tính chất tương tự như trái phiếu.|Mua trái phiếu 1.000 triệu, giữ đến khi đáo hạn.|1282:1000>112:1000
1283|Phản ánh số hiện có và tình hình tăng, giảm của các khoản cho vay theo khế ước giữa các bên phù hợp với quy định của pháp luật. Tùy theo từng hợp đồng, các khoản cho vay theo khế ước có thể được thu hồi một lần tại thời điểm đáo hạn hoặc thu hồi dần từng kỳ.|Cho đối tác vay 300 triệu theo hợp đồng vay.|1283:300>112:300
1288|Phản ánh số hiện có và tình hình tăng, giảm của các khoản đầu tư khác nắm giữ đến ngày đáo hạn (ngoài các khoản tiền gửi có kỳ hạn, trái phiếu và cho vay), như cổ phiếu ưu đãi được phân loại là nợ phải trả, thương phiếu...|Mua thương phiếu 100 triệu, giữ đến khi đáo hạn.|1288:100>112:100
#n
1.1|Nội dung phản ánh|Phản ánh số hiện có và biến động các khoản đầu tư giữ đến ngày đáo hạn để thu lãi hằng kỳ.
- Gồm tiền gửi có kỳ hạn, giấy tờ có giá (tín phiếu, kỳ phiếu, chứng chỉ tiền gửi), trái phiếu, cổ phiếu ưu đãi được phân loại là nợ phải trả, khoản cho vay nắm giữ đến đáo hạn và khoản khác có bản chất tương tự; không gồm công cụ phái sinh.
- Không gồm trái phiếu, công cụ nợ giữ để mua bán kiếm lời (ghi TK 121).
1.2|Sổ chi tiết, ngắn hạn và dài hạn|Mở sổ chi tiết từng khoản theo kỳ hạn, đối tượng, loại nguyên tệ, số lượng... Khi lập báo cáo tài chính, căn cứ kỳ hạn còn lại (từ 12 tháng trở xuống hay trên 12 tháng) để trình bày ngắn hạn hoặc dài hạn.
1.3|Ghi nhận tiền lãi|Hạch toán đầy đủ, kịp thời doanh thu tài chính phát sinh: lãi tiền gửi có kỳ hạn, lãi cho vay, lãi trái phiếu, lãi khi thanh lý, nhượng bán.
1.4|Dự phòng tổn thất|Cuối kỳ có dấu hiệu hoặc bằng chứng có thể bị tổn thất thì phải lập dự phòng theo TK 229.
1.5|Trái phiếu có chiết khấu, phụ trội|Trái phiếu có chiết khấu (giá phát hành nhỏ hơn mệnh giá) hoặc phụ trội (giá phát hành lớn hơn mệnh giá): phân bổ dần vào doanh thu tài chính theo đường thẳng hoặc lãi suất thực, phù hợp kỳ hạn và phải nhất quán.
- Phần phụ trội phân bổ hằng kỳ lớn hơn lãi danh nghĩa trong kỳ thì phần chênh lệch ghi vào chi phí tài chính.
- Lãi suất thả nổi mà việc cập nhật lãi suất triệt tiêu được chiết khấu, phụ trội: phân bổ từ ngày mua đến ngày chốt lãi suất tiếp theo.
- Lãi suất thả nổi mà việc cập nhật không triệt tiêu được: phân bổ trong suốt thời gian của công cụ.
1.6|Khoản có gốc ngoại tệ|Khoản mục tiền tệ có gốc ngoại tệ: tỷ giá giao dịch, tỷ giá ghi sổ, đánh giá lại theo TK 413.
#v
14|25, 26|Tiền lãi ghi theo thời gian và lãi suất thực tế từng kỳ, gồm cả phần phân bổ chiết khấu, phụ trội.|Lãi tiền gửi phải ghi vào 515 đều theo từng kỳ, không đợi đến ngày đáo hạn mới ghi.
24|4|Tương đương tiền là khoản đầu tư không quá 3 tháng, dễ chuyển thành tiền, ít rủi ro.|Tiền gửi kỳ hạn gốc không quá 3 tháng lên mã số 112, còn lại lên chỉ tiêu đầu tư nắm giữ đến ngày đáo hạn.
21|37, 40|Tài sản phải tách ngắn hạn và dài hạn, mốc là 12 tháng kể từ ngày kết thúc năm.|Cuối kỳ xem kỳ hạn còn lại của từng khoản để xếp ngắn hạn hoặc dài hạn.
#e
*Lãi tiền gửi kỳ hạn 6 tháng|Gửi 1.200 triệu, lãi suất 6% một năm, trả gốc và lãi khi đáo hạn.
1281:1200>112:1200|Ngày gửi tiền.
1281:6>515:6|Mỗi tháng: 1.200 x 6% : 12 = 6 triệu, chưa nhận tiền vẫn ghi.
112:1236>1281:1236|Đáo hạn, nhận cả gốc và 6 tháng lãi.
=Lãi 36 triệu chia đều 6 tháng. Ghi cả 36 triệu vào tháng đáo hạn là sai VAS 14.
#b
B01|112|Các khoản tương đương tiền|Chi tiết TK 1281 (tiền gửi có kỳ hạn gốc không quá 3 tháng) và TK 1288 đủ tiêu chuẩn tương đương tiền
B01|123|Đầu tư nắm giữ đến ngày đáo hạn ngắn hạn|Số dư Nợ chi tiết TK 1281, 1282, 1283, 1288 có kỳ hạn còn lại từ 12 tháng trở xuống
B01|265|Đầu tư nắm giữ đến ngày đáo hạn dài hạn|Số dư Nợ chi tiết các tài khoản trên có kỳ hạn còn lại trên 12 tháng
B01|124, 266|Dự phòng đầu tư nắm giữ đến ngày đáo hạn ngắn hạn, dài hạn|Số dư Có chi tiết TK 2292, ghi số âm
#c
Hợp đồng tiền gửi có kỳ hạn, sổ tiết kiệm, chứng chỉ tiền gửi
Hợp đồng cho vay, khế ước nhận nợ
Hợp đồng mua và giấy chứng nhận sở hữu trái phiếu, tín phiếu, kỳ phiếu
Bảng tính lãi, bảng phân bổ chiết khấu, phụ trội
Giấy báo Nợ, báo Có; phiếu thu (01-TT), phiếu chi (02-TT)
#m
Gửi đi, cho vay ghi Nợ; thu gốc về ghi Có. Lãi ghi 515, không ghi vào 128.
Mốc cần nhớ: kỳ hạn gốc không quá 3 tháng là tương đương tiền; còn lại từ 12 tháng trở xuống là ngắn hạn; trên 12 tháng là dài hạn.
Đối chiếu số dư với xác nhận của ngân hàng và bên vay vào cuối năm.
@131
#g
Tiền khách hàng còn nợ, và tiền khách hàng ứng trước.
#s
?|từng khách hàng, từng khoản nợ và hạn thanh toán
#n
a|Nội dung phản ánh|Phản ánh khoản nợ phải thu của khách hàng (quyền thu tiền chỉ còn phụ thuộc thời gian) và tình hình thanh toán về bán sản phẩm, hàng hóa, BĐSĐT, TSCĐ, khoản đầu tư tài chính, cung cấp dịch vụ; cả khoản người nhận thầu phải thu của người giao thầu về khối lượng xây dựng cơ bản đã hoàn thành.
b|Chi tiết từng khách hàng|Hạch toán chi tiết theo từng khách hàng, từng nội dung, theo dõi kỳ hạn thu hồi (từ 12 tháng trở xuống hay trên 12 tháng) và ghi chép theo từng lần thanh toán. Đối tượng là khách hàng mua hàng, nhận dịch vụ, mua TSCĐ, BĐSĐT, khoản đầu tư tài chính.
c|Ủy thác xuất khẩu|Bên giao ủy thác xuất khẩu ghi ở đây khoản phải thu bên nhận ủy thác về tiền bán hàng xuất khẩu, như bán hàng thông thường.
d|Phân loại nợ khi lập báo cáo|Khi lập báo cáo tài chính phải phân loại nợ: trả đúng hạn, quá hạn, chưa quá hạn nhưng khó hoặc không có khả năng thu hồi, để có biện pháp xử lý và trích lập dự phòng nợ phải thu khó đòi.
#v
14|10, 15|Doanh thu chỉ ghi khi đủ 5 điều kiện. Tiền nhận trước của khách là nợ phải trả.|Ghi Nợ 131 cùng lúc với ghi Có 511 khi đủ điều kiện, không đợi thu tiền. Khách ứng trước thì ghi Có 131, chưa ghi doanh thu.
14|18, 29|Khoản đã ghi doanh thu mà không thu được thì đưa vào chi phí, không ghi giảm doanh thu.|Nợ khó đòi lập dự phòng ở TK 2293, tính vào 642, không ghi giảm 511.
21|25, 37|Tài sản và nợ phải trả không được bù trừ, phải tách ngắn hạn và dài hạn.|Dư Nợ của khách này không trừ với dư Có của khách khác. Dư Nợ lên tài sản, dư Có lên nợ phải trả.
23|7|Khách phá sản sau ngày kết thúc năm là bằng chứng để điều chỉnh khoản phải thu của năm đó.|Trước khi phát hành báo cáo, phải xem lại tình trạng khách nợ để bổ sung dự phòng.
10|10|Khoản mục tiền tệ có gốc ngoại tệ báo cáo theo tỷ giá cuối kỳ.|Nợ phải thu bằng ngoại tệ phải đánh giá lại. Tiền hàng khách ứng trước thì không.
#e
*Khách ứng trước rồi mới nhận hàng|Khách chuyển trước 40 triệu. Tháng sau giao hàng 200 triệu, thuế GTGT 20 triệu.
112:40>131:40|Nhận tiền trước: là nợ phải trả, chưa có doanh thu.
131:220>511:200,3331:20|Giao hàng, đủ 5 điều kiện mới ghi doanh thu.
=Khách còn nợ 180 triệu. Nếu cuối kỳ chưa giao hàng thì 40 triệu nằm ở phần nợ phải trả.
#b
B01|131|Phải thu ngắn hạn của khách hàng|Tổng số dư Nợ chi tiết từng khách, thu hồi từ 12 tháng trở xuống hoặc trong một chu kỳ kinh doanh
B01|211|Phải thu dài hạn của khách hàng|Số dư Nợ chi tiết từng khách, thu hồi trên 12 tháng
B01|312|Người mua trả tiền trước ngắn hạn|Số dư Có chi tiết từng khách, giao hàng trong 12 tháng
B01|332|Người mua trả tiền trước dài hạn|Số dư Có chi tiết từng khách, giao hàng sau 12 tháng
B01|136, 216|Dự phòng phải thu khó đòi ngắn hạn, dài hạn|Số dư Có chi tiết TK 2293, ghi số âm
#c
Hóa đơn bán hàng, hóa đơn GTGT
Hợp đồng, đơn đặt hàng, phụ lục hợp đồng
Biên bản giao nhận hàng, biên bản nghiệm thu dịch vụ, khối lượng
Phiếu thu (01-TT), giấy báo Có của ngân hàng
Biên bản đối chiếu công nợ, biên bản bù trừ công nợ
#m
Khách nợ thêm ghi Nợ, khách trả tiền hoặc ứng trước ghi Có.
Tài khoản lưỡng tính: dư Nợ là khách còn nợ mình, dư Có là khách trả trước.
Lên báo cáo phải lấy từng khách, không được bù trừ khách này với khách kia: dư Nợ nằm bên tài sản, dư Có nằm bên nợ phải trả.
Cuối năm gửi biên bản đối chiếu công nợ cho từng khách.
@133
#g
Thuế GTGT đầu vào được khấu trừ với thuế GTGT đầu ra.
#s
1331|Phản ánh thuế GTGT đầu vào được khấu trừ của vật tư, hàng hóa, dịch vụ mua ngoài dùng vào sản xuất, kinh doanh hàng hóa, dịch vụ thuộc đối tượng chịu thuế GTGT tính theo phương pháp khấu trừ thuế.|Mua hàng hóa 100 triệu, thuế GTGT 10 triệu, chưa trả tiền.|156:100,1331:10>331:110
1332|Phản ánh thuế GTGT đầu vào của hoạt động đầu tư, mua sắm TSCĐ, bất động sản đầu tư dùng vào hoạt động sản xuất, kinh doanh hàng hóa, dịch vụ thuộc đối tượng chịu thuế GTGT tính theo phương pháp khấu trừ thuế.|Mua máy dùng ngay 300 triệu, thuế GTGT 30 triệu, chưa trả tiền.|211:300,1332:30>331:330
#n
a|Nội dung phản ánh|Phản ánh thuế GTGT đầu vào được khấu trừ, đã khấu trừ và còn được khấu trừ.
b|Tách phần được và không được khấu trừ|Phải hạch toán riêng thuế đầu vào được khấu trừ và không được khấu trừ. Không tách riêng được thì ghi vào TK 133, cuối kỳ xác định phần được và không được khấu trừ theo pháp luật thuế GTGT.
c|Phần không được khấu trừ|Phần không được khấu trừ tính vào giá trị tài sản mua, giá vốn hàng bán hoặc chi phí sản xuất, kinh doanh tùy trường hợp.
d|Theo pháp luật thuế GTGT|Việc xác định số được khấu trừ, kê khai, quyết toán, nộp thuế phải theo đúng pháp luật thuế GTGT.
#v
02|6|Giá mua hàng tồn kho gồm các loại thuế không được hoàn lại.|Thuế được khấu trừ thì ghi TK 133, không cộng vào giá hàng. Thuế không được khấu trừ thì cộng vào giá hàng.
03|14|Nguyên giá không gồm khoản thuế được hoàn lại.|Mua TSCĐ cũng áp dụng cách tách như vậy: được khấu trừ thì ghi 133, không được thì vào nguyên giá.
!|Không có chuẩn mực riêng về thuế GTGT. Được khấu trừ hay không là do Luật Thuế GTGT quyết định.
#e
*Cùng một lô hàng, được và không được khấu trừ|Mua hàng 100 triệu, thuế GTGT 10 triệu, chưa trả tiền.
156:100,133:10>331:110|Được khấu trừ: thuế tách riêng.
156:110>331:110|Không được khấu trừ: thuế là thuế không được hoàn lại, cộng vào giá hàng.
=Trường hợp hai, giá vốn khi bán là 110 triệu, cao hơn 10 triệu.
#b
B01|162|Thuế giá trị gia tăng được khấu trừ|Số dư Nợ TK 133
#c
Hóa đơn GTGT đầu vào
Chứng từ nộp thuế GTGT khâu nhập khẩu, tờ khai hải quan
Chứng từ nộp thuế GTGT thay nhà thầu nước ngoài
Chứng từ thanh toán không dùng tiền mặt
Tờ khai thuế GTGT, bảng kê hóa đơn mua vào
#m
Mua vào có thuế được khấu trừ ghi Nợ; khấu trừ với 3331, được hoàn hoặc bị loại ghi Có.
Cuối kỳ lấy số nhỏ hơn giữa 133 và 3331 để khấu trừ: Nợ 3331 / Có 133.
Sau khấu trừ, 133 và 3331 (hàng nội địa) thường chỉ một bên còn số dư. Dư Nợ TK 133 đối chiếu với số thuế còn được khấu trừ chuyển kỳ sau trên tờ khai 01/GTGT.
@136
#g
Khoản phải thu giữa doanh nghiệp với đơn vị trực thuộc, hoặc giữa các đơn vị trực thuộc.
#s
1361|Tài khoản này chỉ mở ở doanh nghiệp để phản ánh số vốn kinh doanh hiện có do doanh nghiệp cấp cho các đơn vị trực thuộc. Tài khoản này không phản ánh số vốn công ty mẹ đầu tư vào các công ty con vì được phản ánh trên Tài khoản 221 - Đầu tư vào công ty con.|Công ty cấp vốn 500 triệu cho chi nhánh.|1361:500>112:500
1362|Tài khoản này chỉ mở ở các doanh nghiệp là Chủ đầu tư có thành lập ban quản lý dự án, dùng để phản ánh khoản chênh lệch tỷ giá phát sinh ở các ban quản lý dự án chuyển lên.|Chủ đầu tư nhận khoản lãi tỷ giá 6 triệu do ban quản lý dự án chuyển lên.|1362:6>515:6
1363|Tài khoản này chỉ mở ở các doanh nghiệp là Chủ đầu tư có thành lập ban quản lý dự án, dùng để phản ánh khoản chi phí đi vay được vốn hóa phát sinh tại ban quản lý dự án.|Chủ đầu tư trả 40 triệu lãi vay được vốn hóa, chuyển cho ban quản lý dự án tính vào công trình.|1363:40>112:40
1368|Phản ánh tất cả các khoản phải thu khác giữa trụ sở chính với các đơn vị trực thuộc hoặc giữa các đơn vị trực thuộc với nhau.|Công ty trả hộ chi nhánh 22 triệu tiền điện.|1368:22>112:22
#n
a|Nội dung phản ánh|Phản ánh các khoản nợ phải thu và tình hình thanh toán giữa doanh nghiệp với đơn vị trực thuộc hoặc giữa các đơn vị trực thuộc với nhau.
b|Các khoản phải thu nội bộ|Nội dung phải thu nội bộ:
- Ở doanh nghiệp: vốn, quỹ đã giao, đã cấp; khoản đơn vị trực thuộc phải nộp lên; khoản nhờ thu hộ; khoản đã chi hộ, trả hộ; khoản giao để thực hiện khối lượng giao khoán nội bộ và nhận lại giá trị giao khoán; khoản vãng lai khác.
- Ở đơn vị trực thuộc: vốn, quỹ được giao, được cấp nhưng chưa nhận; doanh thu bán hàng, cung cấp dịch vụ giữa trụ sở chính với đơn vị trực thuộc hoặc giữa các đơn vị trực thuộc; khoản nhờ thu hộ; khoản đã chi hộ, trả hộ; khoản vãng lai khác.
c|Chi tiết từng đơn vị|Hạch toán chi tiết theo từng đơn vị trực thuộc và từng khoản phải thu; có biện pháp đôn đốc giải quyết dứt điểm trong kỳ.
d|Đối chiếu TK 136 với TK 336|Cuối kỳ kiểm tra, đối chiếu, xác nhận phát sinh và số dư TK 136, TK 336 với từng đơn vị theo từng nội dung; bù trừ theo từng khoản, từng đơn vị trên cả hai tài khoản. Có chênh lệch phải tìm nguyên nhân và điều chỉnh kịp thời.
#v
01|10, 12|Số liệu phải khách quan, đủ bằng chứng và không bỏ sót.|Đơn vị ghi 136, đơn vị kia phải ghi 336 cùng nội dung, cùng số tiền, cùng kỳ. Lệch là có bên ghi sai hoặc thiếu.
!|Không có chuẩn mực riêng cho phải thu nội bộ. VAS 25 về hợp nhất chỉ dùng giữa công ty mẹ và công ty con, không dùng cho TK 136.
#e
*Công ty trả hộ chi nhánh|Công ty chuyển khoản trả hộ chi nhánh 22 triệu tiền điện. Sổ của công ty ghi:
1368:22>112:22|Quyền đòi chi nhánh trả lại, không phải chi phí của công ty.
112:22>1368:22|Chi nhánh chuyển trả.
=Trong lúc chưa trả, sổ chi nhánh phải có 3368 dư Có đúng 22 triệu.
#b
B01|213|Vốn kinh doanh ở đơn vị trực thuộc|Số dư Nợ TK 1361 (chỉ trên báo cáo của trụ sở chính)
B01|133|Phải thu nội bộ ngắn hạn|Số dư Nợ chi tiết TK 1362, 1363, 1368 thu hồi từ 12 tháng trở xuống
B01|214|Phải thu nội bộ dài hạn|Số dư Nợ chi tiết TK 1362, 1363, 1368 thu hồi trên 12 tháng
#c
Quyết định cấp vốn, điều chuyển vốn, tài sản
Biên bản giao nhận vốn, giao nhận TSCĐ (01-TSCĐ)
Phiếu xuất kho kiêm vận chuyển nội bộ, hóa đơn (nếu có)
Phiếu thu (01-TT), phiếu chi (02-TT), giấy báo Nợ, báo Có
Biên bản đối chiếu, bù trừ công nợ nội bộ
#m
Chỉ dùng trong cùng một doanh nghiệp (trụ sở chính với chi nhánh, đơn vị trực thuộc). Công ty mẹ với công ty con là hai pháp nhân, không dùng TK này.
136 bên này phải bằng 336 bên kia.
Lập báo cáo tổng hợp toàn doanh nghiệp thì hai bên bù trừ hết, chỉ tiêu nội bộ bằng 0.
@138
#g
Các khoản phải thu ngoài bán hàng, thuế GTGT và nội bộ.
#s
1381|Phản ánh giá trị tài sản thiếu chưa xác định rõ nguyên nhân, còn chờ quyết định xử lý. Về nguyên tắc trong mọi trường hợp phát hiện thiếu tài sản, doanh nghiệp phải truy tìm nguyên nhân và người phạm lỗi để có biện pháp xử lý cụ thể. Chỉ hạch toán vào Tài khoản 1381 - Tài sản thiếu chờ xử lý đối với các tài sản chưa xác định được nguyên nhân về thiếu, mất mát, hư hỏng phải chờ xử lý. Trường hợp tài sản thiếu đã xác định được nguyên nhân và đã có biên bản xử lý ngay trong kỳ thì ghi vào các tài khoản liên quan, không hạch toán qua Tài khoản 1381 - Tài sản thiếu chờ xử lý. Trường hợp khi lập báo cáo tài chính, nếu không có bằng chứng chắc chắn cho thấy tài sản thiếu chờ xử lý có khả năng thu hồi thì doanh nghiệp phải ghi nhận giá trị tài sản thiếu đó vào chi phí để xác định kết quả kinh doanh trong kỳ. Đồng thời, doanh nghiệp phải thuyết minh trên Báo cáo tài chính của doanh nghiệp về giá trị tài sản thiếu chờ xử lý đã được ghi nhận vào kết quả kinh doanh trong kỳ, thời hạn doanh nghiệp dự kiến sẽ xác định rõ được nguyên nhân của từng loại tài sản thiếu chờ xử lý trên Báo cáo tài chính kỳ này, kết quả xử lý tài sản thiếu chờ xử lý đã phản ánh trên Báo cáo tài chính kỳ trước...|Kiểm kê thiếu hàng hóa 8 triệu, chưa rõ nguyên nhân.|1381:8>156:8
1383|Phản ánh số thuế tiêu thụ đặc biệt của hàng nhập khẩu (ví dụ xăng nhập khẩu,...), (trừ trường hợp thuế TTĐB của hàng tạm nhập - tái xuất đã nộp) được khấu trừ hoặc hoàn theo quy định của pháp luật thuế.|Nhập khẩu xăng, thuế tiêu thụ đặc biệt 50 triệu thuộc diện được khấu trừ.|1383:50>3332:50
1388|Phản ánh các khoản phải thu của doanh nghiệp ngoài phạm vi các khoản phải thu phản ánh ở các Tài khoản 1381, 1383, như: Phải thu hoạt động đầu tư của doanh nghiệp vào hợp đồng hợp tác kinh doanh; Phải thu các khoản cổ tức, lợi nhuận được chia bằng tiền hoặc tài sản phi tiền tệ; Phải thu về tiền lãi; Phải thu các khoản bồi thường, thuế TTĐB của hàng tạm nhập - tái xuất mà không thuộc quyền sở hữu của doanh nghiệp...|Bảo hiểm chấp nhận bồi thường 80 triệu, chưa trả tiền.|1388:80>711:80
#n
|Các khoản phải thu khác|Phản ánh các khoản phải thu ngoài phạm vi TK 131, 133, 136 và tình hình thanh toán, gồm:
- Tài sản thiếu chưa rõ nguyên nhân, chờ xử lý.
- Phải thu bồi thường vật chất do cá nhân, tập thể trong và ngoài doanh nghiệp làm mất, hư hỏng vật tư, hàng hóa, tiền vốn đã xử lý bắt bồi thường.
- Cho mượn tài sản phi tiền tệ (cho mượn bằng tiền là cho vay, ghi TK 1283).
- Khoản đã chi đầu tư xây dựng cơ bản, chi phí sản xuất, kinh doanh không được cấp có thẩm quyền phê duyệt, phải thu hồi.
- Khoản chi hộ phải thu hồi, như bên nhận ủy thác xuất nhập khẩu chi hộ phí ngân hàng, giám định hải quan, vận chuyển, bốc vác, thuế.
- Cổ tức, lợi nhuận được chia bằng tiền hoặc tài sản phi tiền tệ từ đầu tư tài chính.
- Thuế tiêu thụ đặc biệt của hàng nhập khẩu (ví dụ xăng) đã nộp, được khấu trừ hoặc hoàn.
- Giá trị tài sản mang đi đầu tư vào hợp đồng hợp tác kinh doanh.
- Các khoản phải thu khác.
#v
18|27, 29|Không được ghi nhận tài sản tiềm tàng. Khi khoản thu gần như chắc chắn thì mới ghi.|Tiền bồi thường còn đang tranh chấp thì chưa được ghi vào TK 1388, chỉ thuyết minh nếu có khả năng thu được.
02|24|Hàng thiếu hụt, mất mát tính vào chi phí sau khi trừ phần bồi thường của cá nhân.|Thiếu chưa rõ nguyên nhân treo ở 1381. Có quyết định thì phần bắt đền chuyển 1388, phần còn lại vào 632.
14|25|Cổ tức, lợi nhuận được chia ghi nhận khi có quyền được nhận.|Có thông báo chia cổ tức, đến ngày được quyền nhận thì ghi Nợ 1388, Có 515, dù chưa nhận tiền.
#e
*Hàng thiếu khi kiểm kê|Kiểm kê thiếu hàng hóa 8 triệu. Sau đó xác định thủ kho bồi thường 5 triệu.
1381:8>156:8|Chưa rõ nguyên nhân thì treo lại.
334:5,632:3>1381:8|Phần bồi thường trừ lương, phần còn lại vào chi phí.
=Theo VAS 02, chỉ 3 triệu là chi phí, vì phải trừ phần cá nhân bồi thường trước.
#b
B01|137|Tài sản thiếu chờ xử lý|Số dư Nợ TK 1381
B01|163|Thuế và các khoản khác phải thu Nhà nước|Số dư Nợ TK 1383 (thuế TTĐB của hàng nhập khẩu)
B01|135|Phải thu ngắn hạn khác|Số dư Nợ chi tiết TK 1388 thu hồi từ 12 tháng trở xuống
B01|215|Phải thu dài hạn khác|Số dư Nợ chi tiết TK 1388 thu hồi trên 12 tháng
B01|320|Phải trả ngắn hạn khác|Số dư Có chi tiết TK 138 (nếu có)
#c
Biên bản kiểm kê: quỹ (08a-TT, 08b-TT), vật tư (05-VT), TSCĐ (05-TSCĐ)
Biên bản xử lý tài sản thiếu, quyết định bắt bồi thường
Chứng từ chi hộ, bảng kê chi hộ
Thông báo chia cổ tức, lợi nhuận
Hợp đồng hợp tác kinh doanh, hợp đồng cho mượn tài sản
Phiếu thu (01-TT), giấy báo Có
#m
Phát sinh khoản phải thu ghi Nợ, thu được hoặc xử lý xong ghi Có.
Cặp đôi dễ nhớ: thiếu chờ xử lý là 1381, thừa chờ xử lý là 3381.
1381 không được treo mãi: cuối kỳ không có bằng chứng chắc chắn thu hồi được thì phải đưa vào chi phí.
Đối chiếu từng đối tượng, khoản nào để quá lâu phải hỏi lại nguyên nhân.
@141
#g
Tiền giao cho người lao động để đi công tác, mua hàng, giải quyết công việc.
#s
?|từng người nhận tạm ứng, từng lần tạm ứng
#n
a|Nội dung phản ánh|Phản ánh khoản tạm ứng cho người lao động của doanh nghiệp và tình hình thanh toán tạm ứng.
b|Quy chế tạm ứng|Doanh nghiệp phải xây dựng quy chế và tổ chức kiểm soát nội bộ về tạm ứng: đối tượng được tạm ứng, giá trị, mục đích, hình thức, thời hạn, thẩm quyền phê duyệt.
c|Thanh toán tạm ứng|Xong việc, người nhận tạm ứng lập bảng thanh toán tạm ứng kèm chứng từ gốc, theo số đã tạm ứng và số chi được duyệt.
- Dùng không hết: hoàn trả lại doanh nghiệp theo quy chế.
- Chi được duyệt lớn hơn số đã nhận: doanh nghiệp chi bổ sung phần thiếu.
d|Sổ chi tiết từng người|Mở sổ chi tiết cho từng người, ghi đầy đủ việc nhận và thanh toán theo từng lần tạm ứng.
#v
01|3, 44|Ghi sổ theo lúc nghiệp vụ phát sinh, không theo lúc chi tiền. Chi phí ghi khi lợi ích kinh tế giảm và xác định được đáng tin cậy.|Chi tạm ứng mới chỉ là phải thu ở TK 141. Khi duyệt bảng thanh toán kèm chứng từ mới ghi vào chi phí hoặc tài sản.
!|Không có chuẩn mực riêng cho tạm ứng, chỉ áp dụng nguyên tắc chung của VAS 01.
#e
*Tạm ứng công tác phí|Tạm ứng 15 triệu tháng 3. Tháng 4 quyết toán 12 triệu, thuế GTGT 1,2 triệu, nộp lại phần thừa.
141:15>111:15|Tháng 3: mới là quyền đòi, chưa có chi phí.
642:12,133:1.2,111:1.8>141:15|Tháng 4: có chứng từ, chi phí xác định được.
=Nếu chuyến đi hoàn thành trong tháng 3 mà chưa quyết toán, cần thu chứng từ để ghi chi phí đúng tháng 3.
#b
B01|135|Phải thu ngắn hạn khác|Số dư Nợ chi tiết TK 141 thu hồi từ 12 tháng trở xuống
B01|215|Phải thu dài hạn khác|Số dư Nợ chi tiết TK 141 thu hồi trên 12 tháng
#c
Giấy đề nghị tạm ứng (03-TT)
Giấy thanh toán tiền tạm ứng (04-TT)
Phiếu chi (02-TT), phiếu thu (01-TT), ủy nhiệm chi
Hóa đơn, chứng từ gốc của khoản chi
Quyết định cử đi công tác, quy chế tạm ứng
#m
Đưa tiền cho nhân viên đi làm việc ghi Nợ; nhân viên về thanh toán hoặc trả lại ghi Có.
Chỉ dùng cho người lao động của doanh nghiệp. Ứng trước cho người bán ghi TK 331.
Quyết toán xong lần trước rồi mới ứng lần sau thì sổ luôn gọn; khoản treo lâu phải thu hồi hoặc trừ lương theo quy chế.
@151
#g
Hàng đã thuộc quyền sở hữu của doanh nghiệp nhưng cuối kỳ chưa về nhập kho.
#s
?|từng lô hàng, từng hợp đồng mua
#n
a|Nội dung phản ánh|Phản ánh giá trị hàng hóa, vật tư mua ngoài đã thuộc quyền sở hữu của doanh nghiệp nhưng còn đang đi đường.
b|Khi nào là hàng đang đi đường|Hàng được coi là đang đi đường:
- Đã thanh toán hoặc chấp nhận thanh toán nhưng còn ở kho người bán, bến cảng, bến bãi, kho ngoại quan hoặc đang vận chuyển.
- Đã về đến doanh nghiệp nhưng đang chờ kiểm nghiệm, kiểm nhận nhập kho.
c|Ghi theo giá gốc|Ghi nhận theo nguyên tắc giá gốc của Chuẩn mực số 02 - Hàng tồn kho.
d|Hằng ngày hàng chưa về|Hằng ngày nhận hóa đơn mà hàng chưa về: chưa ghi sổ, đối chiếu với hợp đồng và lưu hóa đơn vào hồ sơ riêng "Hàng mua đang đi đường". Trong kỳ hàng về thì căn cứ phiếu nhập kho và hóa đơn ghi thẳng vào TK 152, 153...
đ|Cuối kỳ hàng chưa về|Cuối kỳ hàng vẫn chưa về thì căn cứ hóa đơn ghi vào TK 151. Có thể theo dõi chi tiết theo từng mặt hàng, vật tư, lô hàng, hợp đồng.
#v
02|3, 6|Hàng mua đang đi trên đường là hàng tồn kho. Giá gốc gồm giá mua, thuế không được hoàn lại, chi phí vận chuyển, bốc xếp.|Đã có quyền sở hữu thì phải ghi TK 151 dù chưa về kho, tính giá như hàng nhập kho.
10|10|Khoản mục phi tiền tệ giữ tỷ giá ngày giao dịch.|Hàng nhập khẩu đang đi đường không đánh giá lại theo tỷ giá cuối kỳ.
#e
*Hàng đang trên đường ngày cuối tháng|Cuối tháng đã nhận quyền sở hữu lô hàng 90 triệu, thuế GTGT 9 triệu, chưa về kho. Tháng sau về, trả 3 triệu tiền chở.
151:90,133:9>331:99|Cuối tháng: đã là hàng của mình, ghi cả tài sản lẫn nợ.
156:93>151:90,111:3|Hàng về nhập kho, chi phí vận chuyển cộng vào giá gốc.
=Bỏ sót bút toán đầu thì cuối tháng thiếu 90 triệu hàng tồn kho và 99 triệu nợ phải trả.
#b
B01|141|Hàng tồn kho|Số dư Nợ TK 151, cộng cùng TK 152 đến 158
#c
Hóa đơn mua hàng
Hợp đồng mua bán, vận đơn, tờ khai hải quan
Biên bản kiểm nghiệm (03-VT)
Phiếu nhập kho (01-VT) khi hàng về
#m
Hóa đơn đã về mà hàng chưa về: cuối kỳ mới ghi Nợ 151. Hàng về kỳ sau ghi Có 151, chuyển sang 152, 153, 156...
Câu hỏi quyết định: hàng đã thuộc quyền sở hữu của mình chưa? Chưa thì không ghi.
Số dư TK 151 phải khớp tập hồ sơ hóa đơn "hàng đang đi đường".
@152
#g
Nguyên liệu, vật liệu trong kho dùng cho sản xuất, kinh doanh.
#s
?|từng loại, từng thứ vật liệu và từng kho
#n
a|Nội dung phản ánh|Phản ánh trị giá hiện có và biến động nguyên liệu, vật liệu trong kho hoặc nơi bảo quản (trừ phần đã ở TK 151 và TK 158), do mua ngoài hoặc tự chế biến dùng cho sản xuất, kinh doanh. Có thể phân loại:
- Nguyên liệu, vật liệu chính: cấu thành thực thể chính của sản phẩm, gồm cả bán thành phẩm mua ngoài để sản xuất tiếp.
- Vật liệu phụ: không cấu thành thực thể chính nhưng làm thay đổi màu sắc, mùi vị, hình dáng, tăng chất lượng, hoặc phục vụ công nghệ, kỹ thuật, bảo quản, đóng gói, lao động.
- Nhiên liệu: cung cấp nhiệt lượng, ở thể lỏng, rắn, khí.
- Vật tư thay thế: dùng thay thế, sửa chữa máy móc, thiết bị, phương tiện vận tải, công cụ.
- Vật liệu và thiết bị xây dựng cơ bản: gồm thiết bị cần lắp, không cần lắp, công cụ, khí cụ, vật kết cấu để lắp đặt vào công trình.
b|Giá gốc theo từng nguồn nhập|Nhập, xuất, tồn theo nguyên tắc giá gốc của Chuẩn mực số 02, xác định theo từng nguồn nhập:
- Mua ngoài: giá mua trên hóa đơn, thuế không được hoàn lại, chi phí vận chuyển, bốc xếp, bảo quản, phân loại, bảo hiểm đưa về kho, chi phí trực tiếp khác, hao hụt tự nhiên trong định mức. Thuế GTGT hàng nhập khẩu được khấu trừ thì không tính vào giá, không được khấu trừ thì tính vào giá. Mua bằng ngoại tệ theo TK 413.
- Tự chế biến: giá thực tế vật liệu xuất chế biến cộng chi phí chế biến.
- Thuê ngoài gia công: giá thực tế vật liệu xuất gia công, chi phí vận chuyển đi và về, tiền thuê gia công.
- Nhận góp vốn: giá do các bên góp vốn thống nhất đánh giá, chấp thuận theo pháp luật.
c|Sổ chi tiết và giá tạm tính|Kế toán chi tiết theo từng kho, loại, nhóm, thứ. Nếu dùng giá tạm tính thì cuối kỳ phải tính hệ số chênh lệch để ra giá thực tế:
- Hệ số = (giá thực tế tồn đầu kỳ + giá thực tế nhập trong kỳ) / (giá tạm tính tồn đầu kỳ + giá tạm tính nhập trong kỳ).
- Giá thực tế xuất dùng = giá tạm tính xuất dùng x hệ số.
d|Vật liệu giữ hộ, gia công hộ|Vật liệu không thuộc quyền sở hữu (nhận giữ hộ, nhận gia công...) không ghi vào TK này mà mở sổ chi tiết theo dõi và thuyết minh trên Thuyết minh báo cáo tài chính.
#v
02|5, 6|Giá gốc gồm giá mua, thuế không được hoàn lại, vận chuyển, bốc xếp, trừ chiết khấu thương mại và giảm giá.|Chi phí mua hàng ghi Nợ 152, không ghi 642. Được giảm giá thì ghi giảm 152.
02|13|Tính giá xuất theo đích danh, bình quân gia quyền hoặc nhập trước, xuất trước.|Phương pháp chọn quyết định giá trị ghi Có 152 khi xuất và số tồn cuối kỳ. Phải dùng nhất quán.
02|22|Vật liệu không bị ghi giảm nếu sản phẩm làm ra vẫn bán được bằng hoặc cao hơn giá thành.|Giá vật liệu trên thị trường giảm chưa đủ để lập dự phòng. Phải xem giá bán của thành phẩm trước.
!|Chuẩn mực số 02 còn phương pháp nhập sau, xuất trước. Thông tư 99 không cho dùng nữa.
#e
*Tính giá gốc vật liệu nhập khẩu|Giá mua 500 triệu, thuế nhập khẩu 50 triệu, vận chuyển 10 triệu trả tiền mặt. Người bán giảm giá 5 triệu do hàng sai quy cách.
152:560>331:500,3333:50,111:10|Cộng giá mua, thuế không được hoàn lại và chi phí mua.
331:5>152:5|Giảm giá hàng mua trừ khỏi giá gốc.
=Giá gốc là 555 triệu. Thuế GTGT hàng nhập khẩu được khấu trừ thì ghi 133, không cộng vào.
#b
B01|141|Hàng tồn kho|Số dư Nợ TK 152, cộng cùng TK 151 đến 158
B01|142|Dự phòng giảm giá hàng tồn kho|Số dư Có chi tiết TK 2294, ghi số âm
#c
Phiếu nhập kho (01-VT), phiếu xuất kho (02-VT)
Biên bản kiểm nghiệm vật tư (03-VT)
Bảng kê chi tiết vật tư còn lại cuối kỳ (04-VT)
Biên bản tổng hợp kiểm kê vật tư (05-VT)
Bảng kê mua hàng (06-VT)
Bảng phân bổ nguyên liệu, vật liệu, công cụ, dụng cụ (07-VT)
Hóa đơn mua hàng, hóa đơn vận chuyển, tờ khai hải quan
#m
Nhập kho ghi Nợ, xuất kho ghi Có.
Kho không bao giờ âm, cả số lượng lẫn giá trị. Âm kho thường do xuất trước khi ghi phiếu nhập hoặc ghi sai mã hàng.
Đối chiếu ba số: sổ kế toán, thẻ kho của thủ kho, kiểm kê thực tế.
Giá nhập kho = giá mua + chi phí đưa về kho + thuế không được hoàn, không gồm thuế GTGT được khấu trừ.
@153
#g
Đồ dùng, dụng cụ không đủ tiêu chuẩn là tài sản cố định.
#s
?|thiết bị, phụ tùng thay thế; bao bì luân chuyển; đồ dùng cho thuê
~1531|Công cụ, dụng cụ|Phản ánh công cụ, dụng cụ lao động không đủ tiêu chuẩn là TSCĐ.|Dùng một lần hoặc giá trị nhỏ thì ghi hết vào chi phí. Dùng nhiều kỳ thì đưa vào 242 rồi phân bổ.|Mua nhập kho 24 triệu, thuế GTGT 2,4 triệu.|1531:24,1331:2.4>331:26.4|Xuất dùng, dự kiến dùng 12 tháng.|242:24>1531:24
~1532|Bao bì luân chuyển|Phản ánh bao bì dùng nhiều lần, như thùng, két, pallet.|Khi xuất dùng thường phân bổ dần qua 242. Bao bì dùng một lần để đóng gói hàng bán thì theo dõi ở 152.|Xuất két nhựa 10 triệu dùng giao hàng nhiều lần.|242:10>1532:10
~1533|Đồ dùng cho thuê|Phản ánh công cụ, đồ dùng chuyên để cho thuê.|Xuất cho thuê thì phân bổ dần, chi phí ghi cùng kỳ với doanh thu cho thuê.|Xuất bàn ghế 30 triệu để cho thuê.|242:30>1533:30
~1534|Thiết bị, phụ tùng thay thế|Phản ánh thiết bị, phụ tùng dự trữ để thay thế, không đủ tiêu chuẩn là TSCĐ.|Xuất dùng cho sửa chữa nào thì tính vào chi phí của sửa chữa đó.|Xuất phụ tùng 20 triệu để bảo dưỡng định kỳ dây chuyền.|2413:20>1534:20
#n
a|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động công cụ, dụng cụ: tư liệu lao động không đủ tiêu chuẩn giá trị và thời gian sử dụng của TSCĐ, được quản lý, hạch toán như nguyên liệu, vật liệu. Ví dụ:
- Đà giáo, ván khuôn, công cụ, dụng cụ gá lắp chuyên dùng cho xây lắp.
- Thiết bị, phụ tùng thay thế; bao bì bán kèm hàng hóa có tính tiền riêng, khi bảo quản, vận chuyển, dự trữ có tính khấu hao trừ dần vào giá trị bao bì.
- Dụng cụ, đồ nghề bằng thủy tinh, sành, sứ.
- Phương tiện quản lý, đồ dùng văn phòng.
- Quần áo, giày dép chuyên dùng để làm việc.
b|Ghi theo giá gốc|Nhập, xuất, tồn phản ánh theo giá gốc; cách xác định giá gốc nhập kho tương tự TK 152.
c|Sổ chi tiết|Kế toán chi tiết theo từng kho, loại, nhóm, thứ. Đồ xuất dùng, cho thuê phải theo dõi cả hiện vật và giá trị theo nơi sử dụng, người thuê và người chịu trách nhiệm vật chất. Đồ giá trị lớn, quý hiếm có cách bảo quản đặc biệt.
d|Phân bổ một lần|Công cụ giá trị nhỏ khi xuất dùng có thể ghi toàn bộ một lần vào chi phí sản xuất, kinh doanh.
đ|Phân bổ nhiều kỳ|Công cụ, bao bì luân chuyển, đồ dùng cho thuê liên quan nhiều kỳ thì ghi vào TK 242 rồi phân bổ dần vào chi phí.
e|Giao dịch ngoại tệ|Giao dịch bằng ngoại tệ thực hiện theo TK 413.
#v
03|6|TSCĐ hữu hình phải đủ 4 tiêu chuẩn, gồm thời gian sử dụng trên 1 năm và đủ giá trị theo quy định.|Thiếu một tiêu chuẩn thì đưa vào TK 153, không ghi TK 211 và không trích khấu hao.
02|3, 6|Công cụ, dụng cụ là hàng tồn kho, ghi theo giá gốc.|Tính giá nhập, giá xuất giống TK 152.
01|6, 46|Chi phí phải phù hợp với doanh thu; lợi ích nhiều kỳ thì phân bổ dần.|Xuất dùng cho nhiều kỳ thì chuyển sang TK 242 rồi phân bổ, không ghi hết vào một tháng.
#e
*Kệ trưng bày dùng 12 tháng|Xuất kho kệ 24 triệu cho cửa hàng, dự kiến dùng 12 tháng. Kệ không đủ tiêu chuẩn TSCĐ.
242:24>153:24|Lợi ích kéo dài nhiều kỳ nên chưa ghi hết vào chi phí.
641:2>242:2|Mỗi tháng phân bổ 24 : 12 = 2 triệu.
=Chi phí mỗi tháng 2 triệu, phù hợp với doanh thu cửa hàng từng tháng.
#b
B01|141|Hàng tồn kho|Số dư Nợ TK 153, cộng cùng TK 151 đến 158
B01|273|Thiết bị, vật tư, phụ tùng thay thế dài hạn|Chi tiết TK 153: phụ tùng, thiết bị thay thế dự trữ trên 12 tháng, đã trừ dự phòng TK 2294
B01|142|Dự phòng giảm giá hàng tồn kho|Số dư Có chi tiết TK 2294, ghi số âm
#c
Phiếu nhập kho (01-VT), phiếu xuất kho (02-VT)
Biên bản kiểm nghiệm (03-VT)
Biên bản tổng hợp kiểm kê (05-VT)
Bảng phân bổ nguyên liệu, vật liệu, công cụ, dụng cụ (07-VT)
Hóa đơn mua hàng
Biên bản bàn giao, báo hỏng công cụ, dụng cụ
#m
Nhập kho ghi Nợ, xuất dùng ghi Có.
Hai câu hỏi khi xuất dùng: giá trị nhỏ dùng một kỳ thì vào thẳng 627, 641, 642; dùng nhiều kỳ thì qua 242 rồi phân bổ.
Xuất dùng rồi vẫn phải theo dõi ai đang giữ, ở bộ phận nào; mỗi năm kiểm kê một lần.
@154
#g
Chi phí sản xuất gom lại để tính giá thành, và phần còn dở dang cuối kỳ.
#s
?|từng sản phẩm, công trình, hợp đồng dịch vụ
#n
1a|Tập hợp chi phí tính giá thành|Phản ánh tổng hợp chi phí sản xuất, kinh doanh để tính giá thành sản phẩm, dịch vụ.
1b|Dở dang đầu kỳ, cuối kỳ|Phản ánh chi phí dở dang đầu kỳ, phát sinh trong kỳ, dở dang cuối kỳ và chi phí của khối lượng hoàn thành trong kỳ, của hoạt động chính, phụ và thuê ngoài gia công ở doanh nghiệp sản xuất hoặc dịch vụ.
1c|Chi tiết theo nơi phát sinh, sản phẩm|Có thể chi tiết theo nơi phát sinh (phân xưởng, bộ phận, đội, công trường), theo loại, nhóm sản phẩm, chi tiết, bộ phận sản phẩm, theo từng loại dịch vụ hoặc công đoạn dịch vụ.
1d|Các khoản mục chi phí|Gồm: chi phí nguyên liệu, vật liệu trực tiếp; nhân công trực tiếp; sử dụng máy thi công (xây lắp); sản xuất chung phục vụ trực tiếp sản xuất, gia công, dịch vụ.
1đ|Phân bổ sản xuất chung|Cuối kỳ phân bổ chi phí sản xuất chung:
- Phần cố định phân bổ theo công suất bình thường. Sản xuất thấp hơn công suất bình thường thì phần cố định không phân bổ, không tính vào giá thành, ghi vào giá vốn hàng bán trong kỳ.
- Phần biến đổi phân bổ hết theo chi phí thực tế.
1e|Khoản không được ghi vào|Không hạch toán vào TK 154: chi phí bán hàng, quản lý doanh nghiệp, tài chính, chi phí khác, thuế TNDN, chi đầu tư xây dựng cơ bản, khoản chi được trang trải bằng nguồn khác.
2|Ngành công nghiệp|Ngành công nghiệp:
- (a) Tập hợp chi phí và tính giá thành theo phân xưởng, bộ phận sản xuất; cả chi phí thuê ngoài gia công, cung cấp lao vụ, dịch vụ cho bên ngoài hoặc phục vụ sản xuất.
- (b) Có thể chi tiết theo nơi phát sinh hoặc theo loại, nhóm, chi tiết, bộ phận sản phẩm.
3|Ngành dịch vụ|Ngành dịch vụ:
- (a) Dùng cho giao thông vận tải, bưu điện, du lịch, dịch vụ để tính giá thành dịch vụ đã thực hiện; có thể chi tiết theo ngành, nơi phát sinh hoặc từng dịch vụ.
- (b) Vận tải: chi tiết theo loại hình (đường bộ, sắt, thủy, hàng không, ống), theo hoạt động (hành khách, hàng hóa) hoặc bộ phận. Săm lốp thay thế dùng nhiều kỳ nên có thể phân bổ dần, không tính hết một lần.
- (c) Du lịch: chi tiết theo hướng dẫn du lịch, vận tải du lịch...
- (d) Khách sạn: chi tiết theo ăn uống, buồng nghỉ, vui chơi giải trí, phục vụ khác (giặt, là, cắt tóc, điện tín, thể thao...).
4|Ngành xây dựng|Ngành xây dựng:
- (a) Tập hợp chi phí, tính giá thành sản phẩm xây lắp; có thể chi tiết theo xây lắp công nghiệp, dân dụng hoặc từng sản phẩm.
- (b) Phải chi tiết theo từng công trình, hạng mục, khoản mục chi phí theo pháp luật về đầu tư và xây dựng.
- (c) Chủ đầu tư bất động sản dùng TK này tập hợp chi phí thành phẩm bất động sản. Công trình nhiều mục đích: tách được thì phần để bán ghi TK 154, phần TSCĐ hoặc BĐSĐT ghi TK 241; không tách được thì ghi hết vào TK 241, khi hoàn thành mới kết chuyển theo cách sử dụng thực tế.
#v
02|7, 8|Chi phí sản xuất chung cố định phân bổ theo công suất bình thường. Làm dưới công suất thì phần không phân bổ là chi phí trong kỳ.|Chỉ kết chuyển vào 154 phần sản xuất chung cố định ứng với công suất bình thường. Phần còn lại ghi thẳng 632.
02|11|Không tính vào giá gốc: chi phí trên mức bình thường, chi phí bán hàng, chi phí quản lý doanh nghiệp.|Vật liệu, nhân công hao phí vượt mức chuyển vào 632, không để làm tăng giá thành.
15|22|Chi phí hợp đồng xây dựng ghi nhận tương ứng với phần công việc đã hoàn thành.|Nhà thầu kết chuyển 154 sang 632 theo phần việc đã ghi doanh thu, phần chưa nghiệm thu còn dở dang.
16|7|Lãi vay liên quan trực tiếp đến sản xuất tài sản dở dang trên 12 tháng được vốn hóa khi đủ điều kiện.|Sản phẩm có chu kỳ sản xuất trên 12 tháng thì lãi vay đủ điều kiện được cộng vào 154.
#e
*Chạy máy dưới công suất|Công suất bình thường 1.000 sản phẩm, làm được 800. Sản xuất chung cố định 120 triệu.
154:96,632:24>627:120|Vào giá thành: 120 x 800 : 1.000 = 96 triệu. Phần 24 triệu là chi phí trong kỳ.
=Mỗi sản phẩm vẫn chịu 0,12 triệu chi phí cố định, không bị đội giá vì máy chạy ít.
#b
B01|141|Hàng tồn kho|Số dư Nợ chi tiết TK 154, phần có thời gian luân chuyển từ 12 tháng trở xuống hoặc trong một chu kỳ kinh doanh
B01|251|Chi phí sản xuất, kinh doanh dở dang dài hạn|Phần thu hồi trên 12 tháng hoặc bị chậm, gián đoạn; đã trừ dự phòng TK 2294
#c
Bảng tổng hợp, bảng kết chuyển chi phí sản xuất
Bảng phân bổ nguyên liệu, vật liệu, công cụ, dụng cụ (07-VT)
Bảng phân bổ tiền lương và các khoản trích theo lương (08-LĐTL)
Bảng tính và phân bổ khấu hao TSCĐ (06-TSCĐ)
Biên bản đánh giá sản phẩm dở dang, bảng tính giá thành
Biên bản nghiệm thu khối lượng, phiếu nhập kho (01-VT)
#m
Chi phí đi vào ghi Nợ (từ 621, 622, 623, 627), thành phẩm đi ra ghi Có (155, 157, 632).
Công thức vàng: giá thành = dở dang đầu kỳ + phát sinh trong kỳ - dở dang cuối kỳ.
Dư Nợ cuối kỳ chính là sản phẩm làm dở. Không còn hàng dở mà TK 154 vẫn còn số dư là chưa kết chuyển hết.
641, 642, 635 không bao giờ vào 154.
@155
#g
Sản phẩm đã làm xong, nhập kho chờ bán.
#s
?|thành phẩm, bán thành phẩm, thành phẩm bất động sản
~1551|Thành phẩm nhập kho|Phản ánh sản phẩm đã hoàn thành và nhập kho.|Ghi theo giá thành sản xuất thực tế. Khi bán, giá vốn tính theo cách tính giá xuất kho đã chọn.|Nhập kho sản phẩm hoàn thành, giá thành 500 triệu.|1551:500>154:500|Xuất bán số sản phẩm có giá thành 350 triệu.|632:350>1551:350
~1557|Thành phẩm bất động sản|Phản ánh căn hộ, nhà do doanh nghiệp làm chủ đầu tư xây để bán.|Giá gốc gồm toàn bộ chi phí liên quan trực tiếp đến đầu tư, xây dựng, kể cả hạ tầng gắn với công trình.|Hoàn thành khu nhà để bán, tổng chi phí 8.000 triệu.|1557:8000>154:8000
#n
a|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động các loại sản phẩm:
- Thành phẩm: đã xong mọi công đoạn chế biến (tự làm hoặc thuê gia công), đã kiểm nghiệm đạt tiêu chuẩn kỹ thuật và nhập kho.
- Bán thành phẩm: mới xong một hoặc một số công đoạn, trừ công đoạn cuối.
- Ủy thác xuất khẩu: chỉ bên giao ủy thác dùng TK này, bên nhận ủy thác (giữ hộ) không dùng.
b|Giá thành sản xuất|Sản phẩm do bộ phận sản xuất chính, phụ làm ra ghi theo giá thành sản xuất (giá gốc): nguyên liệu, vật liệu trực tiếp, nhân công trực tiếp, sản xuất chung và chi phí trực tiếp khác.
- Sản xuất chung biến đổi: phân bổ hết theo chi phí thực tế.
- Sản xuất chung cố định: phân bổ theo công suất bình thường, tức số lượng đạt được ở mức trung bình trong điều kiện sản xuất bình thường.
- Sản xuất cao hơn công suất bình thường: phân bổ theo chi phí thực tế phát sinh.
- Sản xuất thấp hơn: chỉ phân bổ theo công suất bình thường, phần không phân bổ ghi vào giá vốn hàng bán.
c|Khoản không tính vào giá gốc|Không tính vào giá gốc sản phẩm: chi phí nguyên liệu, vật liệu, nhân công, sản xuất khác trên mức bình thường; chi phí bảo quản (trừ phần cần cho sản xuất tiếp theo và phần quy định ở Chuẩn mực số 02); chi phí bán hàng; chi phí quản lý doanh nghiệp.
d|Thành phẩm bất động sản|Thành phẩm bất động sản do doanh nghiệp làm chủ đầu tư:
- (d1) Gồm quyền sử dụng đất, nhà hoặc nhà và quyền sử dụng đất, cơ sở hạ tầng do doanh nghiệp đầu tư xây dựng để bán.
- (d2) Giá gốc gồm toàn bộ chi phí trực tiếp đầu tư, xây dựng, kể cả hạ tầng gắn liền, để đưa vào trạng thái sẵn sàng bán.
- (d3) Chi phí phải thực tế đã phát sinh, đã có biên bản nghiệm thu khối lượng.
đ|Thuê ngoài gia công|Sản phẩm thuê ngoài gia công ghi theo giá thành thực tế: nguyên liệu, vật liệu trực tiếp, chi phí thuê gia công và chi phí trực tiếp khác.
e|Ghi sổ theo giá tạm tính|Nếu ghi sổ hằng ngày theo giá tạm tính (giá kế hoạch, định mức, giá nhập kho thống nhất...) thì cuối kỳ phải tính giá thành thực tế và hệ số chênh lệch (cả phần tồn đầu kỳ) để ra giá thực tế nhập, xuất, theo công thức ở TK 152.
g|Sổ chi tiết|Kế toán chi tiết theo từng kho, loại, nhóm, thứ sản phẩm, theo dõi cả số lượng và giá trị.
#v
02|7, 11|Giá gốc thành phẩm gồm vật liệu, nhân công trực tiếp và sản xuất chung, không gồm chi phí bán hàng, quản lý.|Nhập kho theo giá thành sản xuất. Lương bộ phận bán hàng, văn phòng không được cộng vào 155.
02|13|Giá xuất kho tính theo một trong các phương pháp cho phép.|Phương pháp chọn quyết định giá vốn ghi vào 632 khi bán.
02|19|Giá trị thuần có thể thực hiện được thấp hơn giá gốc thì lập dự phòng cho từng mặt hàng.|Thành phẩm lỗi mốt, giá bán dưới giá thành thì lập dự phòng ở TK 2294, không ghi giảm thẳng 155.
#e
*Giá bán thấp hơn giá thành|Tồn kho thành phẩm giá thành 500 triệu. Giá bán ước tính 480 triệu, chi phí bán 15 triệu.
155:500>154:500|Nhập kho theo giá thành sản xuất.
632:35>2294:35|Giá trị thuần 480 - 15 = 465 triệu. Dự phòng 500 - 465 = 35 triệu.
=Số dư 155 vẫn là 500 triệu, báo cáo có thêm dòng dự phòng âm 35 triệu.
#b
B01|141|Hàng tồn kho|Số dư Nợ TK 155, cộng cùng TK 151 đến 158
B01|142|Dự phòng giảm giá hàng tồn kho|Số dư Có chi tiết TK 2294, ghi số âm
#c
Phiếu nhập kho (01-VT), phiếu xuất kho (02-VT)
Biên bản kiểm nghiệm (03-VT)
Bảng tính giá thành sản phẩm
Biên bản tổng hợp kiểm kê (05-VT)
Biên bản nghiệm thu khối lượng (thành phẩm bất động sản)
#m
Nhập kho thành phẩm ghi Nợ, xuất bán hoặc gửi bán ghi Có.
Tự làm ra thì 155, mua về để bán thì 156.
Nhập kho theo giá thành, không theo giá bán.
Số lượng tồn phải khớp thẻ kho và kiểm kê.
@156
#g
Hàng mua về để bán lại.
#s
?|từng loại hàng hóa mua về, hàng hóa bất động sản
~1561|Giá mua hàng hóa|Phản ánh giá mua theo hóa đơn của hàng hóa mua về để bán, cộng các loại thuế không được hoàn lại.|Trừ chiết khấu thương mại và giảm giá được hưởng.|Mua hàng 660 triệu, thuế GTGT 66 triệu, chưa trả tiền.|1561:660,1331:66>331:726
~1562|Chi phí thu mua hàng hóa|Phản ánh chi phí trực tiếp để đưa hàng về kho: vận chuyển, bốc xếp, bảo hiểm, thuê kho bãi, hao hụt trong định mức.|Chi phí chung cho nhiều mặt hàng thì chọn tiêu thức phân bổ và giữ nhất quán. Phần của hàng đã bán chuyển vào giá vốn.|Trả tiền vận chuyển 40 cái hàng về kho 20 triệu.|1562:20>1111:20|Bán 25 cái, phân bổ 20 x 25 : 40 = 12,5 triệu vào giá vốn.|632:12.5>1562:12.5
~1567|Hàng hóa bất động sản|Phản ánh nhà, đất mua về để bán lại trong kỳ kinh doanh bình thường.|Nhà, đất để cho thuê ghi 217. Nhà, đất tự dùng ghi 211, 213.|Mua một căn nhà 3.000 triệu để bán lại.|1567:3000>1121:3000
#n
a|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động hàng hóa mua về để bán (trừ chứng khoán kinh doanh):
- Hàng ở kho, quầy hàng (bán buôn, bán lẻ); tài sản khác giữ để bán lại như thẻ điện thoại, quyền sử dụng dịch vụ, quyền nhận hàng hóa, phiếu quà tặng, phiếu giảm giá.
- Hàng hóa bất động sản: quyền sử dụng đất, nhà, hoặc nhà và quyền sử dụng đất, cơ sở hạ tầng mua để bán; BĐSĐT chuyển thành hàng tồn kho khi bắt đầu triển khai cho mục đích bán.
- Mua vừa để bán vừa làm nguyên vật liệu mà không phân biệt rõ thì ghi TK 152.
- Xuất nhập khẩu ủy thác: chỉ bên giao ủy thác dùng, bên nhận ủy thác không dùng. Giao dịch ngoại tệ theo TK 413.
b|Hàng không ghi vào TK 156|Không ghi vào TK 156: hàng nhận bán hộ, giữ hộ; hàng mua làm nguyên vật liệu, công cụ, dụng cụ (ghi TK 152, 153).
c|Giá gốc hàng hóa|Ghi theo giá gốc của Chuẩn mực số 02: giá mua, chi phí thu mua, thuế nhập khẩu, thuế TTĐB, thuế bảo vệ môi trường, thuế GTGT hàng nhập khẩu không được khấu trừ. Hàng phải gia công, sơ chế, tân trang, phân loại để tăng giá trị hoặc dễ bán thì cộng cả chi phí đó.
- Tính theo từng nguồn nhập, có thể theo dõi riêng giá mua và chi phí thu mua.
- Chi phí thu mua: bảo hiểm, thuê kho, bến bãi, vận chuyển, bốc xếp, bảo quản đưa về kho, hao hụt tự nhiên trong định mức.
- Chi phí thu mua liên quan nhiều mặt hàng: phân bổ theo tiêu thức phù hợp, nhất quán; nếu giá trị nhỏ có thể ghi ngay vào giá vốn hàng bán.
d|Sổ chi tiết|Kế toán chi tiết theo từng kho, từng loại, từng hàng hóa, theo dõi cả số lượng và giá trị.
#v
02|6|Giá gốc gồm giá mua, thuế không được hoàn lại, chi phí mua hàng, trừ chiết khấu thương mại và giảm giá.|Vận chuyển, bốc xếp khi mua cộng vào 156. Vận chuyển khi bán ghi vào 641.
02|13|Giá xuất tính theo đích danh, bình quân hoặc nhập trước, xuất trước.|Cùng một lô bán, mỗi phương pháp cho giá vốn và số tồn 156 khác nhau, nên phải dùng nhất quán.
02|4, 19|Cuối kỳ hàng ghi theo số thấp hơn giữa giá gốc và giá trị thuần có thể thực hiện được.|Hàng giảm giá thì giữ nguyên số dư 156 và lập dự phòng ở TK 2294.
!|Chuẩn mực số 02 còn phương pháp nhập sau, xuất trước. Thông tư 99 không cho dùng nữa.
#e
*Hai cách tính giá xuất cho hai giá vốn|Tồn 10 cái giá 20 triệu. Nhập 30 cái giá 22 triệu, thuế GTGT 66 triệu, tiền chở 20 triệu trả tiền mặt. Bán 25 cái.
156:680,133:66>331:726,111:20|Giá gốc lô nhập: 660 + 20 = 680 triệu.
632:550>156:550|Bình quân: (200 + 680) : 40 = 22 triệu một cái, 25 cái là 550 triệu.
=Nếu dùng nhập trước, xuất trước: 10 x 20 + 15 x 680 : 30 = 540 triệu. Lãi chênh nhau 10 triệu, nên phải chọn một cách và giữ nhất quán.
#b
B01|141|Hàng tồn kho|Số dư Nợ TK 156, cộng cùng TK 151 đến 158
B01|142|Dự phòng giảm giá hàng tồn kho|Số dư Có chi tiết TK 2294, ghi số âm
#c
Hóa đơn mua hàng, hóa đơn vận chuyển
Phiếu nhập kho (01-VT), phiếu xuất kho (02-VT)
Biên bản kiểm nghiệm (03-VT)
Bảng kê mua hàng (06-VT)
Thẻ quầy hàng (02-BH)
Biên bản tổng hợp kiểm kê (05-VT)
Tờ khai hải quan, chứng từ nộp thuế khâu nhập khẩu
#m
Mua nhập kho ghi Nợ, xuất bán ghi Có (Nợ 632).
Bán hàng luôn đi hai cặp bút toán: doanh thu (131/511, 3331) và giá vốn (632/156).
Kho không âm. Xuất nhiều hơn tồn là sai số lượng hoặc bán trước khi có phiếu nhập.
Đối chiếu: tồn đầu + nhập - xuất = tồn cuối, khớp với thẻ kho và kiểm kê.
@157
#g
Hàng đã gửi cho khách hoặc đại lý nhưng chưa được coi là đã bán.
#s
?|hàng gửi khách hàng, gửi đại lý, ký gửi, hàng đưa vào kho ngoại quan
#n
a|Nội dung phản ánh|Phản ánh trị giá hàng hóa, sản phẩm đã gửi cho khách, gửi đại lý, ký gửi, dịch vụ đã hoàn thành bàn giao theo hợp đồng, đơn hàng nhưng chưa được xác định là đã bán (khách chưa chấp nhận thanh toán, chưa được tính doanh thu); hàng gửi kho ngoại quan.
b|Quyền sở hữu và sổ chi tiết|Hàng vẫn thuộc quyền sở hữu của doanh nghiệp. Mở sổ chi tiết theo từng loại hàng, từng lần gửi, từ khi gửi đến khi được xác định là đã bán.
c|Chi phí chi hộ khách hàng|Không ghi vào TK này chi phí vận chuyển, bốc xếp chi hộ khách hàng. Có thể mở chi tiết theo từng loại hàng, từng khách hàng, từng cơ sở nhận đại lý.
#v
14|10, 11|Chưa chuyển giao phần lớn rủi ro và lợi ích cho người mua thì chưa ghi doanh thu.|Hàng gửi đi vẫn nằm ở TK 157. Chỉ khi đủ điều kiện mới ghi 511 và chuyển 157 sang 632.
14|4|Bên nhận đại lý chỉ ghi doanh thu là hoa hồng.|Hàng ở đại lý là hàng của bên giao: bên giao ghi 157, đại lý không ghi vào hàng tồn kho của mình.
02|3|Hàng gửi đi bán là hàng tồn kho.|Cuối kỳ TK 157 cộng vào chỉ tiêu Hàng tồn kho.
#e
*Gửi hàng cho đại lý|Giao đại lý hàng giá gốc 70 triệu. Đại lý bán được với giá 100 triệu, thuế GTGT 10 triệu.
157:70>156:70|Giao hàng: rủi ro vẫn thuộc mình, chưa có doanh thu.
131:110>511:100,3331:10|Đại lý báo đã bán.
632:70>157:70|Ghi giá vốn cùng kỳ với doanh thu.
=Hàng gửi mà cuối kỳ chưa bán thì vẫn là hàng tồn kho trên báo cáo của bên giao.
#b
B01|141|Hàng tồn kho|Số dư Nợ TK 157, cộng cùng TK 151 đến 158
B01|142|Dự phòng giảm giá hàng tồn kho|Số dư Có chi tiết TK 2294, ghi số âm
#c
Phiếu xuất kho (02-VT), phiếu xuất kho hàng gửi bán đại lý
Hợp đồng đại lý, ký gửi
Bảng thanh toán hàng đại lý, ký gửi (01-BH)
Biên bản giao nhận hàng
Hóa đơn bán hàng khi hàng đã được xác định là bán
#m
Hàng ra khỏi kho nhưng chưa bán được: ghi Nợ 157. Khi khách chấp nhận hoặc đại lý báo đã bán: ghi Có 157, Nợ 632.
Hàng gửi đi vẫn là hàng của mình nên vẫn nằm ở hàng tồn kho.
Cuối tháng đối chiếu số tồn với từng đại lý.
@158
#g
Nguyên liệu, vật tư nhập khẩu để ở kho bảo thuế, dùng sản xuất hàng xuất khẩu.
#s
?|từng loại vật tư, từng lần nhập, xuất kho bảo thuế
#n
a|Nội dung phản ánh|Phản ánh biến động và số hiện có của nguyên liệu, vật tư tại kho bảo thuế. Kho bảo thuế chỉ dành cho doanh nghiệp sản xuất hàng xuất khẩu, theo chế độ quản lý hải quan đặc biệt; việc chưa phải tính, nộp thuế nhập khẩu và thuế liên quan khi đưa vào kho theo pháp luật hải quan.
b|Phạm vi được dùng|Chỉ gồm nguyên liệu, vật tư nhập khẩu của doanh nghiệp để sản xuất hàng xuất khẩu, đã thông quan nhưng chưa nộp thuế.
c|Sổ chi tiết|Mở sổ chi tiết số lượng, giá trị từng thứ nguyên liệu, vật tư theo từng lần nhập, xuất kho bảo thuế.
#v
02|6|Giá gốc gồm giá mua, thuế không được hoàn lại và chi phí mua.|Chưa phải nộp thuế nhập khẩu thì giá ghi TK 158 chưa có thuế. Khi phải nộp mà không được hoàn thì cộng vào giá gốc.
10|8, 10|Hàng mua bằng ngoại tệ ghi theo tỷ giá ngày giao dịch, cuối kỳ không đổi.|Vật tư ở kho bảo thuế không đánh giá lại theo tỷ giá cuối kỳ.
#e
*Vật tư kho bảo thuế|Nhập khẩu vật tư 500 triệu vào kho bảo thuế, sau đó xuất 300 triệu cho sản xuất hàng xuất khẩu.
158:500>331:500|Chưa phải nộp thuế nhập khẩu, thuế GTGT nên giá gốc chỉ có giá mua.
621:300>158:300|Xuất dùng cho sản xuất.
=Còn 200 triệu là hàng tồn kho. Khoản nợ người bán bằng ngoại tệ phải đánh giá lại cuối kỳ, còn vật tư thì không.
#b
B01|141|Hàng tồn kho|Số dư Nợ TK 158, cộng cùng TK 151 đến 157
#c
Tờ khai hải quan nhập khẩu, hợp đồng ngoại thương, hóa đơn thương mại
Phiếu nhập kho (01-VT), phiếu xuất kho (02-VT) của kho bảo thuế
Sổ theo dõi, báo cáo nhập xuất tồn kho bảo thuế
Chứng từ nộp thuế khi chuyển mục đích sử dụng hoặc bán nội địa
#m
Đưa vào kho bảo thuế ghi Nợ, xuất ra ghi Có.
Chìa khóa: hàng nhập để sản xuất xuất khẩu, chưa nộp thuế. Đem bán hoặc dùng trong nước là phải tính thuế.
Đối chiếu số tồn với báo cáo nộp cơ quan hải quan.
@171
#g
Mua, bán trái phiếu Chính phủ có cam kết bán lại, mua lại theo hợp đồng.
#s
?|từng hợp đồng mua, bán lại trái phiếu
#n
a|Nội dung phản ánh|Phản ánh giao dịch mua, bán lại trái phiếu Chính phủ trong kỳ. Chỉ ghi giá trị hợp đồng mua bán lại, không ghi khoản coupon bên mua nhận hộ bên bán trong thời hạn hợp đồng.
b|Tuân thủ quy định giao dịch|Chấp hành đúng quy định về hình thức, thời hạn giao dịch và thu nhập từ trái phiếu Chính phủ trong giao dịch mua, bán lại theo cơ chế tài chính hiện hành.
c|Coupon nhận hộ bên bán|Bên mua nhận coupon của bên bán trong thời hạn giao dịch không được ghi doanh thu mà ghi là khoản phải trả, phải nộp khác.
#v
14|11|Còn chịu phần lớn rủi ro thì không coi là đã bán.|Bên bán cam kết mua lại nên không ghi giảm trái phiếu, không ghi doanh thu bán trái phiếu.
14|25|Tiền lãi ghi theo thời gian và lãi suất thực tế từng kỳ.|Chênh lệch giữa giá mua và giá bán lại là tiền lãi, phân bổ dần vào 515 (bên mua) hoặc 635 (bên bán).
!|Không có chuẩn mực riêng cho giao dịch mua bán lại trái phiếu. Cách hạch toán theo Thông tư 99.
#e
*Bên mua trái phiếu có cam kết bán lại|Mua trái phiếu Chính phủ 1.000 triệu, 3 tháng sau bán lại cho chính bên bán 1.012 triệu.
171:1000>112:1000|Bản chất là cho vay có trái phiếu bảo đảm, không ghi 121 hay 128.
171:4>515:4|Mỗi tháng phân bổ 12 : 3 = 4 triệu tiền lãi.
112:1012>171:1012|Hết hạn, nhận lại tiền.
=Bên bán làm ngược lại: ghi Có 171 khi nhận tiền, mỗi tháng ghi Nợ 635 4 triệu.
#b
B01|164|Giao dịch mua bán lại trái phiếu Chính phủ (tài sản)|Số dư Nợ TK 171 ở bên mua, hợp đồng chưa kết thúc
B01|325|Giao dịch mua bán lại trái phiếu Chính phủ (nợ phải trả)|Số dư Có TK 171 ở bên bán, hợp đồng chưa kết thúc
#c
Hợp đồng mua, bán lại trái phiếu Chính phủ
Xác nhận giao dịch, xác nhận chuyển quyền sở hữu trái phiếu
Bảng tính lãi hợp đồng
Giấy báo Nợ, báo Có của ngân hàng
#m
Bản chất là cho vay và đi vay có trái phiếu làm bảo đảm: bên mua dư Nợ (như cho vay), bên bán dư Có (như đi vay).
Hết hạn hợp đồng thì số dư phải bằng 0.
Coupon nhận hộ là tiền của bên bán, ghi TK 338 rồi trả lại.
@211
#g
Nhà xưởng, máy móc, xe và tài sản hữu hình dùng lâu dài, ghi theo nguyên giá.
#s
?|nhà cửa, vật kiến trúc; máy móc, thiết bị; phương tiện vận tải, truyền dẫn; thiết bị, dụng cụ quản lý; cây lâu năm cho sản phẩm định kỳ||Theo Thông tư 99, súc vật nuôi cho sản phẩm định kỳ theo dõi ở TK 215, không còn ở TK 211.
~2111|Nhà cửa, vật kiến trúc|Phản ánh trụ sở, nhà xưởng, kho, hàng rào, đường nội bộ.|Quyền sử dụng đất theo dõi riêng ở 213, không gộp vào giá nhà.|Nhà xưởng xây xong đưa vào sử dụng, quyết toán 5.000 triệu.|2111:5000>2412:5000
~2112|Máy móc, thiết bị|Phản ánh máy móc, thiết bị dùng cho sản xuất, kinh doanh.|Lắp đặt, chạy thử được cộng vào nguyên giá.|Mua máy dùng ngay 300 triệu, thuế GTGT 30 triệu.|2112:300,1332:30>331:330
~2113|Phương tiện vận tải, truyền dẫn|Phản ánh xe, tàu và hệ thống truyền dẫn điện, nước, thông tin.|Lệ phí trước bạ cộng vào nguyên giá.|Mua xe tải 700 triệu, thuế GTGT 70 triệu.|2113:700,1332:70>331:770|Lệ phí trước bạ phải nộp 14 triệu.|2113:14>3339:14
~2114|Thiết bị, dụng cụ quản lý|Phản ánh thiết bị dùng cho quản lý, như máy chủ, thiết bị đo lường, kiểm tra.|Món nào không đủ tiêu chuẩn giá trị thì ghi 153 hoặc 242.|Mua máy chủ 60 triệu, thuế GTGT 6 triệu.|2114:60,1332:6>331:66
~2115|Cây lâu năm|Phản ánh cây lâu năm cho sản phẩm định kỳ, như cà phê, cao su.|Tên cũ gồm cả súc vật làm việc và cho sản phẩm. Theo Thông tư 99, súc vật nuôi cho sản phẩm định kỳ chuyển sang TK 215.|Vườn cà phê bắt đầu cho thu hoạch, chi phí trồng và chăm sóc 900 triệu.|2115:900>2412:900
~2118|TSCĐ khác|Phản ánh TSCĐ hữu hình chưa xếp được vào các nhóm trên.|Vẫn phải đủ tiêu chuẩn là TSCĐ và trích khấu hao như các nhóm khác.|Mua một TSCĐ khác 40 triệu, thuế GTGT 4 triệu.|2118:40,1332:4>331:44
#n
a|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động toàn bộ TSCĐ hữu hình theo nguyên giá.
b|Khái niệm TSCĐ hữu hình|TSCĐ hữu hình là tài sản có hình thái vật chất, doanh nghiệp nắm giữ để dùng cho sản xuất, kinh doanh, phù hợp tiêu chuẩn ghi nhận.
c|Tài sản gồm nhiều bộ phận|Tài sản gồm nhiều bộ phận liên kết thành hệ thống (thời gian sử dụng mỗi bộ phận có thể khác nhau): có thể coi cả hệ thống hoặc từng bộ phận là một TSCĐ độc lập nếu thỏa mãn đồng thời 4 tiêu chuẩn:
- Chắc chắn thu được lợi ích kinh tế trong tương lai.
- Nguyên giá xác định được một cách tin cậy.
- Thời gian sử dụng ước tính trên 1 năm.
- Đủ tiêu chuẩn giá trị theo quy định hiện hành.
d|Cây lâu năm, súc vật làm việc|Cây lâu năm cho sản phẩm định kỳ và súc vật làm việc được kế toán là TSCĐ hữu hình; cách phân loại tài sản sinh học xem TK 215.
đ|Xác định nguyên giá|Ghi theo nguyên giá, theo dõi chi tiết từng TSCĐ. Nguyên giá theo nguồn hình thành:
- (đ1) Mua sắm: giá mua (trừ chiết khấu thương mại, giảm giá) + thuế không được hoàn + chi phí trực tiếp đưa vào sử dụng (chuẩn bị mặt bằng, vận chuyển, bốc xếp, lắp đặt, chạy thử trừ thu hồi sản phẩm, phế liệu, chuyên gia...). Chi phí đi vay trực tiếp được vốn hóa theo Chuẩn mực số 16. Mua bất động sản phải tách: tài sản trên đất là TSCĐ hữu hình; quyền sử dụng đất là TSCĐ vô hình hoặc chi phí chờ phân bổ.
- (đ2) Giao thầu: giá quyết toán công trình + chi phí trực tiếp + lệ phí trước bạ + chi phí đi vay đủ điều kiện vốn hóa.
- (đ2) Cây lâu năm, súc vật làm việc: toàn bộ chi phí mua, chăm sóc, nuôi trồng đến giai đoạn trưởng thành.
- (đ2) Tự xây dựng: giá trị quyết toán + chi phí trực tiếp + lệ phí trước bạ; đã dùng mà chưa quyết toán thì ghi theo giá tạm tính, điều chỉnh sau. Tự sản xuất: giá thành thực tế + chi phí đưa vào sử dụng. Cả hai được vốn hóa chi phí đi vay đủ điều kiện; không tính lãi nội bộ và chi phí lãng phí, vượt mức bình thường.
- (đ3) Trao đổi không tương tự: giá trị hợp lý của tài sản nhận về hoặc đem trao đổi, điều chỉnh tiền trả thêm hoặc thu về, cộng chi phí trực tiếp. Trao đổi tương tự (cùng công dụng, cùng lĩnh vực kinh doanh, giá trị tương đương): bằng giá trị còn lại của tài sản đem đổi, không ghi lãi, lỗ.
- (đ4) Được cấp, điều chuyển đến: giá trị còn lại trên sổ bên giao hoặc giá đánh giá của Hội đồng giao nhận, tổ chức định giá + chi phí trực tiếp. Điều chuyển giữa các đơn vị trực thuộc cùng doanh nghiệp: giữ nguyên giá, hao mòn, giá trị còn lại theo hồ sơ; chi phí điều chuyển ghi vào chi phí trong kỳ.
- (đ5) Nhận góp vốn, nhận lại vốn góp: giá trị do thành viên, cổ đông hoặc tổ chức thẩm định định giá theo pháp luật.
- (đ6) Phát hiện thừa, được tài trợ, biếu, tặng: giá trị đánh giá của Hội đồng giao nhận hoặc tổ chức định giá + chi phí trực tiếp.
- (đ7) Mua bằng ngoại tệ: theo TK 413.
e|Khi nào được đổi nguyên giá|Chỉ được thay đổi nguyên giá khi:
- Xây lắp, trang bị thêm hoặc nâng cấp làm tăng năng lực, kéo dài thời gian sử dụng.
- Thay bộ phận làm tăng thời gian sử dụng hữu ích hoặc công suất.
- Cải tiến bộ phận làm tăng đáng kể chất lượng sản phẩm.
- Áp dụng công nghệ mới làm giảm chi phí hoạt động của tài sản.
- Tháo dỡ một hoặc một số bộ phận.
- Đánh giá lại theo quyết định của Nhà nước; trường hợp khác theo pháp luật.
- Mọi trường hợp tăng, giảm phải lập hồ sơ TSCĐ (biên bản giao nhận, thanh lý...) và làm đủ thủ tục.
g|Chi phí sau ghi nhận ban đầu|Chi phí sau ghi nhận ban đầu:
- Sửa chữa, bảo dưỡng thường xuyên: vào chi phí trong kỳ.
- Bảo dưỡng định kỳ theo yêu cầu kỹ thuật (tua bin, động cơ máy bay...): vào chi phí chờ phân bổ, phân bổ dần đến kỳ bảo dưỡng tiếp theo.
- Nâng cấp, cải tạo làm tăng năng lực hoặc kéo dài thời gian sử dụng: ghi tăng nguyên giá.
h|Tài sản cho thuê vẫn khấu hao|TSCĐ cho thuê hoạt động vẫn phải trích khấu hao.
i|Sổ chi tiết|Theo dõi chi tiết theo từng đối tượng ghi TSCĐ, từng loại, địa điểm bảo quản, sử dụng, quản lý.
#v
03|6|Phải đủ 4 tiêu chuẩn: chắc chắn thu được lợi ích, nguyên giá tin cậy, dùng trên 1 năm, đủ giá trị theo quy định.|Đủ cả bốn mới ghi Nợ 211. Thiếu một thì đưa vào 153, 242 hoặc chi phí.
03|14, 17|Nguyên giá gồm giá mua, thuế không được hoàn lại và chi phí trực tiếp để đưa vào sử dụng.|Vận chuyển, lắp đặt, chạy thử cộng vào 211. Chi phí hành chính, chi phí chung không liên quan trực tiếp thì không cộng.
03|16|Mua trả chậm ghi nguyên giá theo giá trả ngay.|Lãi trả chậm không vào 211 mà ghi từng kỳ theo hạn thanh toán: Nợ 635, Có 331.
03|23, 25|Chi phí về sau chỉ tăng nguyên giá nếu chắc chắn làm tăng lợi ích kinh tế.|Nâng cấp thì ghi tăng 211. Sửa chữa, bảo dưỡng để máy chạy như cũ thì vào chi phí.
03|15|Nhà cửa mua gắn với đất phải tách riêng quyền sử dụng đất.|Phần nhà ghi 211. Phần đất ghi 213 nếu đủ điều kiện là TSCĐ vô hình.
!|Chuẩn mực số 03 xếp súc vật cho sản phẩm vào TSCĐ hữu hình. Thông tư 99 chuyển súc vật nuôi cho sản phẩm định kỳ sang TK 215, TK 211 chỉ giữ cây lâu năm và súc vật làm việc.
#e
*Tính nguyên giá máy phải lắp đặt|Giá máy 300 triệu, được chiết khấu thương mại 10 triệu. Vận chuyển 5, lắp đặt 12, chạy thử 8 triệu trả chuyển khoản. Bán phế liệu chạy thử thu 3 triệu. Giá chưa có thuế GTGT.
2411:315>331:290,112:25|Giá sau chiết khấu 290 cộng chi phí trực tiếp 25 triệu.
111:3>2411:3|Thu hồi từ chạy thử ghi giảm nguyên giá.
211:312>2411:312|Bàn giao đưa vào sử dụng.
=Nguyên giá 312 triệu. Chi phí tiệc khánh thành, lương phòng hành chính không được cộng vào.
#b
B01|222|TSCĐ hữu hình - Nguyên giá|Số dư Nợ TK 211
B01|223|TSCĐ hữu hình - Giá trị hao mòn lũy kế|Số dư Có TK 2141, ghi số âm
B01|221|Tài sản cố định hữu hình (giá trị còn lại)|Mã số 222 + Mã số 223
#c
Hóa đơn, hợp đồng mua TSCĐ, chứng từ vận chuyển, lắp đặt, lệ phí trước bạ
Biên bản giao nhận TSCĐ (01-TSCĐ)
Biên bản thanh lý TSCĐ (02-TSCĐ)
Biên bản bàn giao TSCĐ sửa chữa, nâng cấp hoàn thành (03-TSCĐ)
Biên bản đánh giá lại TSCĐ (04-TSCĐ)
Biên bản tổng hợp kiểm kê TSCĐ (05-TSCĐ)
Hồ sơ quyết toán công trình, quyết định đưa vào sử dụng
#m
Tăng tài sản ghi Nợ, giảm ghi Có, luôn theo nguyên giá, không theo giá trị còn lại.
Khi thanh lý phải ghi giảm cả nguyên giá (Có 211) lẫn hao mòn (Nợ 214), quên một bên là sổ sai.
Giá trị còn lại = nguyên giá TK 211 - hao mòn TK 2141, không bao giờ âm.
Đối chiếu tổng nguyên giá trên sổ cái với tổng các thẻ TSCĐ và kiểm kê cuối năm.
@212
#g
Tài sản doanh nghiệp đi thuê tài chính, được dùng như tài sản của mình.
#s
?|nhà cửa, vật kiến trúc; máy móc, thiết bị và từng tài sản đi thuê
~2121|TSCĐ hữu hình thuê tài chính|Phản ánh nhà, máy, xe đi thuê theo hợp đồng thuê tài chính.|Ghi cả tài sản và nợ thuê ở 3412. Hao mòn ghi 2142.|Nhận dây chuyền thuê tài chính 960 triệu.|2121:960>3412:960
~2122|TSCĐ vô hình thuê tài chính|Phản ánh tài sản vô hình đi thuê theo hợp đồng thuê tài chính.|Điều kiện ghi nhận giống tài sản hữu hình thuê tài chính.|Nhận tài sản vô hình thuê tài chính 200 triệu.|2122:200>3412:200
#n
a|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động TSCĐ thuê tài chính, dùng cho bên đi thuê: tài sản chưa thuộc quyền sở hữu nhưng doanh nghiệp có nghĩa vụ, trách nhiệm pháp lý quản lý, sử dụng như tài sản của mình.
b|Khái niệm thuê tài chính|Thuê tài chính là thuê mà bên cho thuê chuyển giao phần lớn rủi ro và lợi ích gắn với quyền sở hữu cho bên thuê; quyền sở hữu có thể chuyển giao cuối thời hạn thuê.
c|Dấu hiệu nhận biết|Phân loại căn cứ bản chất điều khoản hợp đồng. Dấu hiệu thường dẫn đến thuê tài chính:
- Chuyển giao quyền sở hữu khi hết hạn thuê.
- Bên thuê được chọn mua lại với giá ước tính thấp hơn giá trị hợp lý vào cuối hạn thuê.
- Thời hạn thuê chiếm phần lớn thời gian sử dụng kinh tế của tài sản.
- Giá trị hiện tại của tiền thuê tối thiểu chiếm phần lớn (tương đương) giá trị hợp lý.
- Tài sản chuyên dùng, chỉ bên thuê dùng được mà không cần thay đổi, sửa chữa lớn.
d|Ba điều kiện bổ sung|Cũng là thuê tài chính nếu thỏa mãn ít nhất một trong ba điều kiện:
- Bên thuê hủy hợp đồng và đền bù tổn thất cho bên cho thuê.
- Thu nhập hoặc tổn thất do thay đổi giá trị hợp lý của giá trị còn lại gắn với bên thuê.
- Bên thuê có khả năng thuê lại sau khi hết hạn với giá thấp hơn thị trường. Riêng thuê quyền sử dụng đất thường là thuê hoạt động.
đ|Xác định nguyên giá|Nguyên giá = giá trị hợp lý của tài sản thuê, hoặc giá trị hiện tại của tiền thuê tối thiểu nếu thấp hơn, cộng chi phí trực tiếp ban đầu. Thuế GTGT được khấu trừ thì không tính vào. Tính giá trị hiện tại theo lãi suất ngầm định, lãi suất ghi trong hợp đồng hoặc lãi suất biên đi vay của bên thuê.
e|Thuế GTGT không được khấu trừ|Thuế GTGT không được khấu trừ: trả một lần ngay khi ghi nhận tài sản thì tính vào nguyên giá; trả từng kỳ thì ghi vào chi phí trong kỳ cùng khoản mục với chi phí khấu hao tài sản thuê.
g|Không ghi thuê hoạt động|Không ghi vào TK này TSCĐ thuê hoạt động.
h|Giao dịch có bản chất tương tự|Giao dịch thuê có bản chất như thuê tài chính và hợp đồng tuân thủ pháp luật thì kế toán theo cùng hướng dẫn.
i|Khấu hao tài sản thuê|Bên thuê trích khấu hao theo chính sách nhất quán với tài sản cùng loại thuộc sở hữu. Không chắc chắn có quyền sở hữu khi hết hạn thuê thì khấu hao theo thời hạn thuê, nếu ngắn hơn thời gian sử dụng hữu ích.
k|Sổ chi tiết|Mở chi tiết theo từng loại, từng TSCĐ đi thuê.
#v
06|7, 9|Phân loại theo bản chất: chuyển giao phần lớn rủi ro và lợi ích thì là thuê tài chính.|Thuê tài chính ghi TK 212. Thuê hoạt động không ghi 212, tiền thuê vào chi phí theo kỳ.
06|13|Ghi tài sản và nợ thuê cùng một giá trị: giá trị hợp lý, hoặc giá trị hiện tại của tiền thuê tối thiểu nếu thấp hơn.|Ghi Nợ 212 và Có 341 theo giá trị này, không ghi theo tổng tiền thuê phải trả cả hợp đồng.
06|15|Chi phí trực tiếp ban đầu của bên thuê tính vào nguyên giá.|Chi phí đàm phán, ký hợp đồng thuê tài chính cộng vào 212.
06|17|Không chắc có quyền sở hữu khi hết hạn thì khấu hao theo thời gian ngắn hơn giữa thời hạn thuê và thời gian sử dụng.|Quyết định mức khấu hao ghi Có TK 2142 hằng kỳ.
01|23|Tài sản không thuộc sở hữu nhưng doanh nghiệp kiểm soát và thu lợi ích vẫn là tài sản.|Đây là lý do TK 212 nằm trong tài sản dù giấy tờ đứng tên bên cho thuê.
#e
*Thuê tài chính một dây chuyền|Giá trị hợp lý 1.000 triệu, giá trị hiện tại của tiền thuê tối thiểu 960 triệu. Lãi suất 10%, cuối năm đầu trả 250 triệu. Khấu hao 5 năm.
212:960>3412:960|Lấy số thấp hơn, ghi cả tài sản lẫn nợ.
635:96,3412:154>112:250|Lãi 960 x 10% = 96, phần còn lại 154 là trả gốc.
627:192>2142:192|Khấu hao năm: 960 : 5 = 192 triệu.
=Cuối năm nợ gốc còn 806 triệu. Chi phí năm đầu là 288 triệu, không phải 250 triệu tiền thuê đã trả.
#b
B01|225|TSCĐ thuê tài chính - Nguyên giá|Số dư Nợ TK 212
B01|226|TSCĐ thuê tài chính - Giá trị hao mòn lũy kế|Số dư Có TK 2142, ghi số âm
B01|224|Tài sản cố định thuê tài chính (giá trị còn lại)|Mã số 225 + Mã số 226
#c
Hợp đồng thuê tài chính, lịch thanh toán tiền thuê
Biên bản giao nhận TSCĐ (01-TSCĐ)
Hóa đơn tiền thuê, hóa đơn thuế GTGT từng kỳ
Bảng tính giá trị hiện tại khoản tiền thuê tối thiểu
Biên bản thanh lý hợp đồng thuê, chuyển quyền sở hữu
#m
Nhận tài sản thuê ghi Nợ 212 / Có 341; trả lại hoặc mua đứt thì ghi Có 212.
Chưa đứng tên nhưng vẫn là tài sản của mình trên sổ và vẫn trích khấu hao.
Mỗi kỳ trả tiền phải tách hai phần: nợ gốc (Nợ 341) và lãi thuê (Nợ 635).
Thuê văn phòng, thuê xe theo tháng thường là thuê hoạt động, không ghi vào đây.
@213
#g
Quyền sử dụng đất, phần mềm, bản quyền, bằng sáng chế dùng lâu dài.
#s
?|quyền sử dụng đất, quyền tác giả, quyền sở hữu công nghiệp, phần mềm, giấy phép
~2131|Quyền sử dụng đất|Phản ánh chi phí để có quyền sử dụng đất đủ điều kiện là TSCĐ vô hình.|Đất sử dụng lâu dài thường không khấu hao, đất có thời hạn thì khấu hao theo thời hạn. Tiền thuê đất trả hằng năm ghi vào chi phí.|Mua quyền sử dụng đất 2.000 triệu để xây văn phòng.|2131:2000>1121:2000
~2132|Quyền phát hành|Phản ánh chi phí thực tế để có quyền phát hành sách, phim, tác phẩm.|Khấu hao theo thời hạn của quyền.|Mua quyền phát hành một cuốn sách 100 triệu.|2132:100>1121:100
~2133|Bản quyền, bằng sáng chế|Phản ánh chi phí thực tế để có bản quyền tác giả, bằng sáng chế.|Tự tạo ra thì chỉ tính chi phí giai đoạn triển khai đủ điều kiện, không tính chi phí nghiên cứu.|Mua bằng sáng chế 150 triệu, chưa trả tiền.|2133:150>331:150
~2134|Nhãn hiệu, tên thương mại|Phản ánh chi phí mua nhãn hiệu, tên thương mại của bên khác.|Nhãn hiệu doanh nghiệp tự xây dựng không được ghi là tài sản, chi phí đưa vào chi phí trong kỳ.|Mua một nhãn hiệu 300 triệu.|2134:300>1121:300
~2135|Chương trình phần mềm|Phản ánh phần mềm mua hoặc tự làm, không gắn liền với phần cứng.|Phần mềm đi kèm mà máy không chạy được nếu thiếu thì tính chung vào giá máy.|Mua phần mềm kế toán 80 triệu, bỏ qua thuế GTGT.|2135:80>331:80
~2136|Giấy phép và giấy phép nhượng quyền|Phản ánh chi phí để có giấy phép hoặc quyền kinh doanh theo hợp đồng nhượng quyền.|Khấu hao theo thời hạn của giấy phép.|Trả phí nhượng quyền ban đầu 250 triệu, thời hạn 5 năm.|2136:250>1121:250
~2138|TSCĐ vô hình khác|Phản ánh tài sản vô hình chưa xếp được vào các nhóm trên.|Phải đủ điều kiện ghi nhận theo VAS 04. Chi phí quảng cáo, đào tạo không được ghi vào đây.|Mua một công thức sản xuất 60 triệu.|2138:60>1121:60
#n
a|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động TSCĐ vô hình: tài sản không có hình thái vật chất, nắm giữ để dùng trong sản xuất, kinh doanh, cung cấp dịch vụ hoặc cho thuê, phù hợp tiêu chuẩn ghi nhận.
b|Xác định nguyên giá|Nguyên giá là toàn bộ chi phí bỏ ra để có tài sản đến khi đưa vào trạng thái sẵn sàng sử dụng:
- Mua riêng biệt: giá mua (trừ chiết khấu thương mại, giảm giá) + thuế không được hoàn + chi phí trực tiếp.
- Trao đổi với tài sản không tương tự hoặc tài sản khác: giá trị hợp lý của tài sản nhận về hoặc đem đổi, điều chỉnh tiền trả thêm hoặc thu về.
- Quyền sử dụng đất: số tiền đã trả để có quyền hợp pháp (chuyển nhượng, đền bù, giải phóng, san lấp mặt bằng, lệ phí trước bạ...) hoặc giá thỏa thuận khi góp vốn; việc xác định theo pháp luật về quản lý, sử dụng, khấu hao TSCĐ.
- Được Nhà nước cấp, được tặng, biếu: giá trị hợp lý ban đầu + chi phí trực tiếp.
- Điều chuyển giữa các đơn vị trực thuộc: nguyên giá trên sổ đơn vị điều chuyển.
c|Chi phí nghiên cứu, triển khai|Chi phí nghiên cứu, triển khai:
- Giai đoạn nghiên cứu: toàn bộ vào chi phí trong kỳ.
- Giai đoạn triển khai: không đủ điều kiện thì vào chi phí; đủ điều kiện theo Chuẩn mực số 04 thì tập hợp ở TK 2412, kết thúc chuyển sang Nợ TK 213.
- Đã ghi vào chi phí kỳ trước thì không được ghi lại vào nguyên giá.
- Không tách được hai giai đoạn thì ghi toàn bộ vào chi phí trong kỳ.
d|Khấu hao|Trích khấu hao vào chi phí theo Chuẩn mực số 04. Quyền sử dụng đất chỉ khấu hao khi có thời hạn.
đ|Chi phí sau ghi nhận ban đầu|Chi phí sau ghi nhận ban đầu ghi vào chi phí trong kỳ, trừ khi thỏa mãn đồng thời 2 điều kiện thì ghi tăng nguyên giá: tạo ra lợi ích kinh tế nhiều hơn mức đánh giá ban đầu; xác định được chắc chắn và gắn với một TSCĐ vô hình cụ thể.
e|Chi phí không phải TSCĐ vô hình|Chi phí thành lập doanh nghiệp, đào tạo nhân viên, quảng cáo trước hoạt động, chi phí chuyển địa điểm: ghi vào chi phí trong kỳ.
g|Góp vốn bằng tài sản vô hình|Góp vốn bằng tài sản vô hình như quyền sở hữu trí tuệ theo quy định pháp luật.
h|Sổ chi tiết|Theo dõi chi tiết từng đối tượng trong "Sổ tài sản cố định".
#v
04|16|Phải đúng định nghĩa và đủ 4 tiêu chuẩn ghi nhận.|Phải xác định riêng được và kiểm soát được mới ghi 213. Tay nghề nhân viên, thị phần không được ghi.
04|38, 40|Giai đoạn nghiên cứu là chi phí. Giai đoạn triển khai chỉ được ghi tài sản khi đủ 7 điều kiện.|Tự làm phần mềm: phần nghiên cứu vào chi phí, phần triển khai đủ điều kiện gom ở 241 rồi mới chuyển 213.
04|42|Nhãn hiệu, danh sách khách hàng tự tạo ra không được ghi nhận.|Tự xây dựng thương hiệu thì không có số nào ghi vào 213, chi phí quảng cáo vào 641.
04|48|Chi phí thành lập, đào tạo, quảng cáo trước hoạt động ghi vào chi phí hoặc phân bổ tối đa 3 năm.|Không được gom các khoản này thành TSCĐ vô hình.
04|20|Mua nhà gắn với đất phải tách giá trị quyền sử dụng đất.|Phần quyền sử dụng đất ghi 213 khi đủ điều kiện, phần nhà ghi 211.
#e
*Tự làm phần mềm|Giai đoạn nghiên cứu tốn 60 triệu. Giai đoạn triển khai tốn 200 triệu, đủ 7 điều kiện.
642:60>112:60|Nghiên cứu là chi phí, kể cả khi sau này dự án thành công.
241:200>112:200|Triển khai đủ điều kiện thì gom lại.
213:200>241:200|Hoàn thành, đưa vào sử dụng.
=Nguyên giá 200 triệu. Không được cộng lại 60 triệu đã ghi vào chi phí.
#b
B01|228|TSCĐ vô hình - Nguyên giá|Số dư Nợ TK 213
B01|229|TSCĐ vô hình - Giá trị hao mòn lũy kế|Số dư Có TK 2143, ghi số âm
B01|227|Tài sản cố định vô hình (giá trị còn lại)|Mã số 228 + Mã số 229
#c
Hợp đồng chuyển nhượng, hóa đơn, chứng từ nộp lệ phí trước bạ
Giấy chứng nhận quyền sử dụng đất, văn bằng bảo hộ, giấy phép
Biên bản giao nhận TSCĐ (01-TSCĐ), biên bản thanh lý (02-TSCĐ)
Hợp đồng và biên bản nghiệm thu phần mềm
Hồ sơ dự án nghiên cứu, triển khai
#m
Không sờ thấy nhưng có giấy tờ chứng minh quyền: đất, phần mềm, bằng sáng chế, bản quyền.
Đất lâu dài: không khấu hao. Đất có thời hạn: khấu hao theo thời hạn.
Mua nhà đất phải tách hai phần: nhà vào 211, quyền sử dụng đất vào 213 (hoặc 242 tùy trường hợp).
Chi phí thành lập công ty không phải TSCĐ vô hình.
@214
#g
Giá trị tài sản cố định, bất động sản đầu tư đã hao mòn lũy kế.
#s
2141|Phản ánh giá trị hao mòn của TSCĐ hữu hình trong quá trình sử dụng do trích khấu hao TSCĐ và những khoản tăng, giảm hao mòn khác của TSCĐ hữu hình.|Khấu hao máy ở phân xưởng 25 triệu.|6274:25>2141:25
2142|Phản ánh giá trị hao mòn của TSCĐ thuê tài chính trong quá trình sử dụng do trích khấu hao TSCĐ thuê tài chính và những khoản tăng, giảm hao mòn khác của TSCĐ thuê tài chính.|Khấu hao dây chuyền thuê tài chính 16 triệu.|6274:16>2142:16
2143|Phản ánh giá trị hao mòn của TSCĐ vô hình trong quá trình sử dụng do trích khấu hao TSCĐ vô hình và những khoản làm tăng, giảm hao mòn khác của TSCĐ vô hình.|Khấu hao phần mềm quản lý 5 triệu.|6424:5>2143:5
2147|Tài khoản này phản ánh giá trị hao mòn bất động sản đầu tư dùng để cho thuê hoạt động của doanh nghiệp.|Khấu hao nhà cho thuê 20 triệu.|632:20>2147:20
#n
a|Nội dung phản ánh|Phản ánh tăng, giảm và số lũy kế hao mòn của TSCĐ và bất động sản đầu tư (BĐSĐT) do trích khấu hao và tăng, giảm hao mòn khác.
b|Tài sản phải trích khấu hao|Mọi TSCĐ, BĐSĐT liên quan đến sản xuất, kinh doanh hoặc cho thuê, kể cả chưa dùng, không cần dùng, không dùng được chờ thanh lý, nhượng bán, đều phải trích khấu hao, trừ khi đã khấu hao hết.
- Dùng cho sản xuất, kinh doanh: ghi vào chi phí trong kỳ. Dùng cho đầu tư xây dựng cơ bản: ghi vào chi phí đầu tư.
- Trường hợp đặc biệt không trích (TSCĐ dự trữ, dùng chung cho xã hội...) theo pháp luật hiện hành.
- Dùng cho phúc lợi: không trích vào chi phí, chỉ tính hao mòn và ghi giảm Quỹ phúc lợi đã hình thành tài sản.
c|Chọn phương pháp khấu hao|Chọn một phương pháp khấu hao theo pháp luật, phù hợp từng tài sản và cách thu hồi lợi ích kinh tế, nhằm khuyến khích sản xuất, kinh doanh, thu hồi vốn nhanh và đầy đủ. Áp dụng nhất quán; chỉ đổi khi cách thu hồi lợi ích thay đổi đáng kể.
d|Xem xét lại hằng năm|Hằng năm, nếu thời gian sử dụng dự kiến hoặc cách thu hồi lợi ích thay đổi lớn thì xem xét lại thời gian và phương pháp khấu hao, điều chỉnh chi phí khấu hao năm hiện hành và các năm sau, thuyết minh trên báo cáo tài chính.
đ|Khấu hao hết, hư hỏng, thanh lý|Đã khấu hao hết mà còn dùng: không trích tiếp. Chưa khấu hao hết mà hư hỏng, phải thanh lý:
- Tìm nguyên nhân, trách nhiệm để bồi thường.
- Giá trị còn lại chưa thu hồi được bù bằng tiền thanh lý và tiền bồi thường do lãnh đạo doanh nghiệp quyết định; phần thiếu là lỗ thanh lý, ghi vào chi phí khác.
- Doanh nghiệp Nhà nước xử lý theo chính sách tài chính riêng.
e|TSCĐ vô hình|TSCĐ vô hình: khấu hao theo thời gian phát huy hiệu quả, tính từ khi đưa vào sử dụng (theo hợp đồng, cam kết hoặc quyết định của cấp có thẩm quyền). Quyền sử dụng đất chỉ khấu hao khi xác định được thời hạn.
g|TSCĐ thuê tài chính|TSCĐ thuê tài chính: bên đi thuê trích khấu hao trong thời gian thuê, tính vào chi phí, bảo đảm thu hồi đủ vốn.
h|Bất động sản đầu tư|BĐSĐT cho thuê hoạt động phải trích khấu hao vào chi phí; có thể dựa vào bất động sản chủ sở hữu sử dụng cùng loại để ước tính thời gian, phương pháp. BĐSĐT chờ tăng giá không khấu hao mà xác định tổn thất do giảm giá trị.
#v
03|29, 32|Giá trị phải khấu hao phân bổ có hệ thống theo thời gian sử dụng hữu ích. Có 3 phương pháp: đường thẳng, số dư giảm dần, số lượng sản phẩm.|Quyết định số ghi Có 214 mỗi kỳ. Khấu hao tài sản dùng để xây tài sản khác thì vào giá trị tài sản đó.
04|54, 57|TSCĐ vô hình khấu hao tối đa 20 năm, dài hơn phải có bằng chứng tin cậy.|Áp dụng cho TK 2143, tính từ khi đưa vào sử dụng.
29|19|Thay đổi ước tính kế toán áp dụng phi hồi tố.|Đổi thời gian khấu hao thì tính lại từ năm thay đổi trở đi, không sửa số 214 của các năm trước.
17|11|Khấu hao kế toán khác khấu hao tính thuế làm phát sinh chênh lệch tạm thời.|Khấu hao kế toán nhanh hơn thuế thì xét ghi TK 243, chậm hơn thuế thì ghi TK 347.
05|22|Bất động sản đầu tư trình bày theo nguyên giá, khấu hao lũy kế và giá trị còn lại.|Khấu hao ghi Có TK 2147, đối ứng 632 khi cho thuê.
#e
*Đổi thời gian khấu hao|Máy 600 triệu khấu hao 6 năm, mỗi năm 100 triệu. Hết năm 2, xác định máy còn dùng được 5 năm nữa thay vì 4 năm.
627:80>2141:80|Từ năm 3: (600 - 200) : 5 = 80 triệu một năm.
=Đây là đổi ước tính kế toán, theo VAS 29 chỉ áp dụng từ nay về sau. Không sửa 200 triệu của hai năm trước.
#b
B01|223|Hao mòn lũy kế TSCĐ hữu hình|Số dư Có TK 2141, ghi số âm
B01|226|Hao mòn lũy kế TSCĐ thuê tài chính|Số dư Có TK 2142, ghi số âm
B01|229|Hao mòn lũy kế TSCĐ vô hình|Số dư Có TK 2143, ghi số âm
B01|242|Hao mòn lũy kế bất động sản đầu tư|Số dư Có TK 2147, ghi số âm
#c
Bảng tính và phân bổ khấu hao TSCĐ (06-TSCĐ)
Biên bản giao nhận TSCĐ (01-TSCĐ), biên bản thanh lý (02-TSCĐ)
Biên bản đánh giá lại (04-TSCĐ), kiểm kê TSCĐ (05-TSCĐ)
Quyết định thay đổi thời gian, phương pháp khấu hao
#m
Tài khoản ngược: là tài sản nhưng dư Có. Trích khấu hao ghi Có, thanh lý ghi Nợ.
Lên báo cáo là số âm trong ngoặc đơn, nằm bên tài sản, không phải nợ phải trả.
Hao mòn lũy kế không bao giờ lớn hơn nguyên giá: bằng nhau là dừng trích.
Đối chiếu số phát sinh Có với cột khấu hao trên bảng 06-TSCĐ.
@215
#g
Cây trồng, vật nuôi trong hoạt động nông nghiệp và sản phẩm lúc thu hoạch.
#s
2151|Phản ánh vật nuôi cho sản phẩm nhiều lần, như bò sữa, gà đẻ trứng. Chia thành loại chưa trưởng thành và đã trưởng thành.
21511|Tập hợp chi phí mua, chăm sóc, nuôi dưỡng cho đến khi vật nuôi trưởng thành.|Xuất thức ăn 30 triệu nuôi bò sữa chưa trưởng thành.|21511:30>152:30
21512|Phản ánh vật nuôi đã trưởng thành, sẵn sàng làm việc hoặc cho sản phẩm. Theo dõi riêng nguyên giá và khấu hao lũy kế.
215121|Phản ánh nguyên giá vật nuôi khi chuyển từ TK 21511 sang giai đoạn trưởng thành.|Bò sữa bắt đầu cho sữa, chi phí đã tập hợp 45 triệu.|215121:45>21511:45
215122|Phản ánh giá trị khấu hao đã trích của vật nuôi đã trưởng thành. Tài khoản này có số dư bên Có.|Khấu hao đàn bò mẹ 5 triệu, phân bổ cho bê mới sinh nuôi lấy thịt.|2152:5>215122:5
2152|Phản ánh vật nuôi chỉ cho sản phẩm một lần, như lợn, gà, cá nuôi lấy thịt.|Xuất thức ăn 30 triệu cho đàn lợn thịt.|2152:30>152:30
2153|Phản ánh cây trồng theo mùa vụ hoặc chỉ cho sản phẩm một lần, như lúa, ngô, cây lấy gỗ.|Xuất phân bón 12 triệu cho ruộng lúa.|2153:12>152:12
#n
1.1|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động tài sản sinh học liên quan đến hoạt động nông nghiệp (cả tài sản tạo ra từ cây lâu năm cho sản phẩm định kỳ) và sản phẩm nông nghiệp tại thời điểm thu hoạch.
- Không gồm cây lâu năm cho sản phẩm định kỳ và súc vật làm việc (thú xiếc, thú vườn thú, chó nghiệp vụ...): ghi TK 211.
- Tài sản sinh học: cây trồng, vật nuôi sống do doanh nghiệp quản lý quá trình biến đổi sinh học để thành sản phẩm nông nghiệp hoặc tài sản sinh học khác.
- Biến đổi sinh học: tăng trưởng, thoái hóa, sản xuất, sinh sản làm thay đổi số lượng hoặc chất lượng.
- Hoạt động nông nghiệp: quản lý biến đổi sinh học để thu hoạch bán, chế biến hoặc sinh ra tài sản sinh học khác (trồng trọt, chăn nuôi). Nuôi súc vật để làm việc, đánh bắt cá đại dương không phải hoạt động nông nghiệp.
- Sản phẩm nông nghiệp: thu hoạch từ tài sản sinh học (lá chè, sữa bò, trứng). Sau thu hoạch là hàng tồn kho; chế biến tiếp theo Chuẩn mực số 02.
1.2|Các loại tài sản sinh học|Các loại tài sản sinh học:
- Cây lâu năm cho sản phẩm định kỳ (chè, nho, cọ dừa, cao su...): cho sản phẩm hơn một kỳ, ít khả năng bán như sản phẩm nông nghiệp (trừ thanh lý đột ngột), thường là TSCĐ hữu hình; nhưng lá, quả, mủ chưa thu hoạch lại là tài sản sinh học.
- Cây lấy sản phẩm một lần (keo, bạch đàn, xoan đào, xà cừ...) và cây theo mùa vụ (ngô, lúa, mì, khoai, rau...).
- Súc vật nuôi lấy thịt, sản phẩm một lần và súc vật nuôi cho sản phẩm định kỳ (bò sữa, gà đẻ, cừu lấy lông, con giống...).
- Phân loại phải căn cứ đặc điểm, tính chất, cách thu hồi lợi ích, không chỉ theo tên gọi. Ví dụ: cây chè là TSCĐ, lá chưa hái là tài sản sinh học, lá đã hái là sản phẩm nông nghiệp, chè khô là sản phẩm chế biến.
1.3|Cách kế toán từng loại|Nguyên tắc kế toán từng loại:
- (1.3.1) Cây lâu năm cho sản phẩm định kỳ, súc vật làm việc: theo TK 211.
- (1.3.2a) Súc vật nuôi cho sản phẩm định kỳ: làm tương tự TSCĐ. Chi phí mua, chăm sóc đến khi trưởng thành tính vào giá gốc; trưởng thành thì bắt đầu khấu hao. Giá gốc con non, sản phẩm mới gồm chi phí chăm sóc phân bổ và khấu hao con mẹ; phương pháp phân bổ phải nhất quán và thuyết minh. Trình bày là tài sản dài hạn.
- (1.3.2b) Súc vật nuôi lấy sản phẩm một lần: toàn bộ chi phí trực tiếp tính vào giá gốc. Dự kiến thu hoạch từ 12 tháng trở xuống hoặc trong một chu kỳ kinh doanh là ngắn hạn, còn lại là dài hạn.
- (1.3.2c) Cây theo mùa vụ hoặc lấy sản phẩm một lần: chi phí trực tiếp tính vào giá gốc, khoản không làm tăng lợi ích kinh tế thì ghi vào chi phí trong kỳ. Phân ngắn hạn, dài hạn như trên.
- Cả ba nhóm a, b, c: cuối kỳ có dấu hiệu tổn thất hoặc giá trị thuần có thể thực hiện được thấp hơn giá trị ghi sổ thì phải lập dự phòng.
1.4|Chi phí không được vốn hóa|Chi phí không gắn với tài sản sinh học cụ thể, không làm tăng lợi ích kinh tế (ví dụ nghiên cứu giống mới) ghi vào chi phí trong kỳ.
1.5|Theo dõi chi tiết|Doanh nghiệp tự tổ chức quản lý, theo dõi chi tiết phù hợp đặc điểm từng loại. Doanh nghiệp nhà nước theo hướng dẫn riêng về mua sắm, khấu hao, thanh lý vườn cây lâu năm, súc vật.
1.6|Thuyết minh trên báo cáo|Thuyết minh trên báo cáo tài chính:
- (a) Mô tả tài sản sinh học chiếm từ 10% tổng giá trị trở lên và chính sách kế toán áp dụng.
- (b, c, d) Phương pháp phân bổ chi phí chăm sóc, nuôi trồng; phương pháp khấu hao; thời gian sử dụng hữu ích hoặc tỷ lệ khấu hao.
- (đ, e) Giá trị ghi sổ, khấu hao lũy kế đầu kỳ, cuối kỳ; các khoản dự phòng.
- (g, h, i) Tài sản đem thế chấp, cầm cố; cam kết đầu tư, mua; thay đổi giá trị hợp lý trừ chi phí bán nếu đo đếm được.
#v
02|4, 5|Hàng tồn kho ghi theo giá gốc, giảm xuống giá trị thuần có thể thực hiện được nếu thấp hơn.|Sản phẩm sau thu hoạch chuyển sang hàng tồn kho và theo VAS 02. TK 215 cũng lập dự phòng theo cách tương tự.
05|4|Chuẩn mực bất động sản đầu tư không áp dụng cho cây trồng, vật nuôi gắn với đất nông nghiệp.|Vườn cây, đàn vật nuôi không ghi vào TK 217 dù đất nắm giữ lâu dài.
!|Việt Nam chưa có chuẩn mực về nông nghiệp, tài sản sinh học. TK 215 là điểm mới của Thông tư 99. Chuẩn mực số 03 vẫn xếp súc vật cho sản phẩm vào TSCĐ hữu hình.
#e
*Đàn lợn nuôi lấy thịt|Xuất thức ăn 30 triệu cho đàn lợn. Cuối năm giá trị ghi sổ đàn lợn 90 triệu, giá trị thuần có thể thực hiện được 82 triệu.
2152:30>152:30|Chi phí nuôi cộng vào giá trị đàn lợn.
632:8>2295:8|Lập dự phòng phần giảm giá, theo cách tương tự hàng tồn kho.
=Trên báo cáo, đàn lợn còn 82 triệu.
#b
B01|151|Súc vật nuôi lấy sản phẩm một lần ngắn hạn|Số dư Nợ chi tiết TK 2152
B01|152|Cây trồng theo mùa vụ hoặc lấy sản phẩm một lần ngắn hạn|Số dư Nợ chi tiết TK 2153
B01|232|Súc vật cho sản phẩm định kỳ chưa trưởng thành|Số dư Nợ TK 21511
B01|234, 235|Súc vật cho sản phẩm định kỳ đã trưởng thành: nguyên giá và khấu hao lũy kế|Số dư Nợ TK 215121; số dư Có TK 215122 ghi số âm
B01|236, 237|Súc vật lấy sản phẩm một lần, cây trồng dài hạn|Số dư Nợ chi tiết TK 2152, 2153 thu hoạch sau 12 tháng
B01|153, 238|Dự phòng tổn thất tài sản sinh học ngắn hạn, dài hạn|Số dư Có chi tiết TK 2295, ghi số âm
#c
Hóa đơn mua giống, thức ăn, phân bón, thuốc
Phiếu xuất kho (02-VT), phiếu nhập kho (01-VT) khi thu hoạch
Bảng phân bổ chi phí chăm sóc, nuôi trồng
Bảng tính khấu hao, biên bản xác định giai đoạn trưởng thành
Biên bản kiểm kê, biên bản cây chết, vật nuôi chết
#m
Còn sống và đang lớn thì ở 215; thu hoạch xong chuyển sang hàng tồn kho.
Cây cho quả nhiều năm là TSCĐ (211), quả trên cây mới là 215.
Con mẹ cho sữa, cho trứng thì khấu hao như máy móc; con nuôi lấy thịt thì cộng dồn chi phí như hàng làm dở.
Đối chiếu số đầu con, diện tích thực tế với sổ theo dõi.
@217
#g
Nhà, đất giữ để cho thuê hoặc chờ tăng giá.
#s
?|từng bất động sản cho thuê hoặc chờ tăng giá
#n
1.1|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động BĐSĐT theo nguyên giá, chi tiết từng đối tượng như TSCĐ. Gồm quyền sử dụng đất, nhà hoặc một phần nhà, cả nhà và đất, cơ sở hạ tầng do chủ sở hữu hoặc bên thuê tài chính nắm giữ để cho thuê hoặc chờ tăng giá, không phải để:
- Dùng cho sản xuất, cung cấp hàng hóa, dịch vụ hoặc quản lý; hoặc
- Bán trong kỳ kinh doanh thông thường.
1.2|Khoản không ghi, điều kiện ghi nhận|Không ghi vào đây bất động sản giữ để bán hoặc xây để bán, bất động sản chủ sở hữu sử dụng, bất động sản đang xây dở. Ghi nhận khi thỏa mãn đồng thời: chắc chắn thu được lợi ích kinh tế tương lai; nguyên giá xác định đáng tin cậy.
1.3|Xác định nguyên giá|Nguyên giá là toàn bộ chi phí hoặc giá trị hợp lý của khoản đem trao đổi để có BĐSĐT:
- Mua: giá mua + chi phí trực tiếp (tư vấn, lệ phí trước bạ, giao dịch).
- Tự xây dựng: giá thành thực tế + chi phí trực tiếp đến ngày hoàn thành.
- Thuê tài chính để cho thuê hoạt động: theo Chuẩn mực số 06.
- Không tính vào nguyên giá: chi phí ban đầu không cần thiết để đưa vào hoạt động; chi phí khi mới hoạt động trước khi đạt trạng thái bình thường; chi phí nguyên liệu, lao động, nguồn lực không bình thường khi xây dựng.
1.4|Chi phí sau ghi nhận ban đầu|Chi phí sau ghi nhận ban đầu ghi vào chi phí trong kỳ, trừ khi chắc chắn làm tăng lợi ích kinh tế so với đánh giá ban đầu thì ghi tăng nguyên giá.
1.5|Khấu hao khi cho thuê|Trong thời gian cho thuê hoạt động phải trích khấu hao vào chi phí, kể cả khi ngừng cho thuê; có thể dựa vào bất động sản chủ sở hữu sử dụng cùng loại để ước tính.
- Nhận trước tiền thuê nhiều kỳ: phân bổ doanh thu theo thời gian cho thuê.
- Khấu hao và chi phí trực tiếp cho thuê (dịch vụ mua ngoài, lương nhân viên quản lý, khấu hao công trình phụ trợ): ghi vào giá vốn dịch vụ cho thuê.
1.6|Chờ tăng giá và giảm giá|BĐSĐT chờ tăng giá không khấu hao (trừ khi đang cho thuê). Có bằng chứng chắc chắn bị giảm giá và xác định được tin cậy thì ghi giảm nguyên giá, tổn thất vào giá vốn hàng bán. Khi khoản giảm giá không còn thì ghi tăng lại nguyên giá, giảm giá vốn, tối đa bằng số đã giảm và không vượt giá gốc ban đầu.
1.7|Mua về còn phải cải tạo|Mua về phải xây dựng, cải tạo, nâng cấp trước khi dùng: tập hợp ở TK 241, hoàn thành mới chuyển sang TK 217.
1.8|Chuyển mục đích sử dụng|Chỉ chuyển loại khi thay đổi mục đích sử dụng:
- BĐSĐT thành bất động sản chủ sở hữu sử dụng: khi chủ sở hữu bắt đầu sử dụng.
- BĐSĐT thành hàng tồn kho: khi bắt đầu triển khai cho mục đích bán.
- Bất động sản chủ sở hữu sử dụng thành BĐSĐT: khi ngừng sử dụng để cho thuê hoạt động.
- Hàng tồn kho thành BĐSĐT: khi bắt đầu cho thuê hoạt động.
- Bất động sản xây dựng thành BĐSĐT: khi xây xong, bàn giao để cho thuê hoặc chờ tăng giá.
- Việc chuyển không làm thay đổi giá trị ghi sổ và nguyên giá.
1.9|Quyết định bán|Quyết định bán mà không sửa chữa, cải tạo, nâng cấp thì vẫn để ở TK 217 đến khi bán, không chuyển thành hàng tồn kho.
1.10|Lãi, lỗ khi bán|Lãi, lỗ khi bán = doanh thu - chi phí trực tiếp - giá trị còn lại, trình bày theo số thuần trên báo cáo kết quả kinh doanh. Bán và thuê lại theo Chuẩn mực số 06.
- Doanh thu là giá bán chưa có thuế GTGT (phương pháp khấu trừ).
- Bán trả chậm, trả góp: doanh thu theo giá trả ngay, lãi trả chậm ghi vào doanh thu tài chính từng kỳ, theo dõi chi tiết và thuyết minh tổng lãi phải thu, đã thu, còn phải thu.
1.11|Khi nào ghi giảm|Ghi giảm khi: chuyển sang hàng tồn kho hoặc bất động sản chủ sở hữu sử dụng; bán, thanh lý; hết hạn thuê tài chính trả lại cho bên cho thuê.
#v
05|5, 7|Chỉ là bất động sản đầu tư nếu giữ để cho thuê hoặc chờ tăng giá, không phải để dùng hay để bán.|Cùng một căn nhà: tự dùng ghi 211, xây hoặc mua để bán ghi hàng tồn kho, cho thuê ghi 217.
05|15, 18|Ghi theo nguyên giá, gồm cả chi phí giao dịch trực tiếp ban đầu.|Lệ phí trước bạ, phí tư vấn luật cộng vào 217. Chi phí lao phí không bình thường thì không cộng.
05|23, 25|Chuyển loại khi đổi mục đích sử dụng, không làm đổi giá trị ghi sổ và nguyên giá.|Chuyển giữa 217 với 211 hoặc hàng tồn kho theo đúng giá trị đang ghi, không phát sinh lãi hay lỗ.
05|28|Lãi, lỗ khi bán bằng doanh thu trừ chi phí bán và giá trị còn lại.|Bán thì ghi 511 và chuyển giá trị còn lại vào 632, không qua 711, 811 như bán TSCĐ.
!|Chuẩn mực số 05 chỉ theo dõi nguyên giá và khấu hao. Thông tư 99 còn cho ghi giảm khi bất động sản chờ tăng giá bị giảm giá có bằng chứng chắc chắn, và ghi tăng lại khi hết giảm giá.
#e
*Nhà đang tự dùng chuyển sang cho thuê|Văn phòng nguyên giá 3.000 triệu, đã hao mòn 600 triệu, nay cho thuê hoạt động.
217:3000>211:3000|Chuyển nguyên giá.
2141:600>2147:600|Chuyển hao mòn lũy kế.
=Giá trị còn lại vẫn 2.400 triệu, không có lãi, lỗ, dù giá thị trường lúc đó là bao nhiêu.
#b
B01|241|Bất động sản đầu tư - Nguyên giá|Số dư Nợ TK 217, đã trừ tổn thất của BĐSĐT chờ tăng giá
B01|242|Bất động sản đầu tư - Giá trị hao mòn lũy kế|Số dư Có TK 2147, ghi số âm
B02|21|Lãi/lỗ của hoạt động bán, thanh lý bất động sản đầu tư|Khi bán: chênh lệch doanh thu với giá trị còn lại và chi phí bán
#c
Hợp đồng chuyển nhượng, hợp đồng cho thuê bất động sản
Hóa đơn mua, bán; chứng từ nộp lệ phí trước bạ
Biên bản giao nhận (01-TSCĐ), biên bản nghiệm thu công trình
Quyết định thay đổi mục đích sử dụng
Bảng tính và phân bổ khấu hao (06-TSCĐ)
Chứng thư định giá (khi có giảm giá)
#m
Hỏi một câu: giữ bất động sản để làm gì? Cho thuê hoặc chờ tăng giá là 217; tự dùng là 211, 213; để bán là 155, 156.
Cho thuê thì khấu hao, chờ tăng giá thì không.
Bán BĐSĐT vẫn qua 511 và 632, nhưng lên báo cáo chỉ hiện một số thuần ở mã số 21.
@221
#g
Vốn đầu tư vào công ty mà doanh nghiệp nắm quyền kiểm soát.
#s
?|từng công ty con
#n
a|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động khoản đầu tư vốn trực tiếp vào công ty con: đơn vị có tư cách pháp nhân, hạch toán độc lập, chịu sự kiểm soát của công ty mẹ.
b|Điều kiện kiểm soát trên 50%|Chỉ ghi khi nắm trên 50% quyền biểu quyết (trừ trường hợp ở điểm c) và có quyền chi phối chính sách tài chính, hoạt động để thu lợi ích kinh tế.
- Không còn quyền kiểm soát thì ghi giảm khoản đầu tư.
- Tạm nắm trên 50% nhưng mục đích là mua bán kiếm lời, không định thực thi quyền biểu quyết: ghi là chứng khoán kinh doanh.
c|Dưới 50% vẫn là công ty con|Nắm dưới 50% vẫn ghi TK 221 nếu có một trong các thỏa thuận:
- Nhà đầu tư khác dành cho mình hơn 50% quyền biểu quyết.
- Có quyền chi phối chính sách tài chính, hoạt động theo quy chế thỏa thuận.
- Có quyền bổ nhiệm, bãi miễn đa số thành viên Hội đồng quản trị hoặc cấp tương đương.
- Có quyền bỏ đa số phiếu tại các cuộc họp Hội đồng quản trị hoặc cấp tương đương.
d|Mua trong hợp nhất kinh doanh|Mua công ty con trong hợp nhất kinh doanh: xác định ngày mua, giá phí và ghi sổ theo Chuẩn mực số 11.
đ|Nguyên tắc chung về đầu tư|Tuân thủ nguyên tắc kế toán khoản đầu tư vào đơn vị khác của Thông tư.
e|Thanh lý, nhượng bán|Thanh lý, nhượng bán, thu hồi: ghi giảm theo tỷ lệ tương ứng. Chênh lệch giữa giá trị hợp lý tài sản thu được và giá trị ghi sổ ghi vào doanh thu tài chính (lãi) hoặc chi phí tài chính (lỗ).
g|Ý định thanh lý sau này|Có ý định thanh lý công ty con trong tương lai không được coi là kiểm soát tạm thời.
h|Quyền biểu quyết không thực chất|Nắm đa số quyền biểu quyết vẫn có thể không kiểm soát nếu quyền đó không có ý nghĩa thực chất, ví dụ bên nhận đầu tư do Chính phủ, tòa án, cơ quan quản lý, quản tài viên điều hành, giám sát (đã mở thủ tục phá sản). Phải căn cứ thực tế để đánh giá.
#v
25|9, 26|Kiểm soát khi nắm trên 50% quyền biểu quyết. Báo cáo riêng của công ty mẹ trình bày theo giá gốc.|TK 221 giữ giá gốc, công ty con lãi hay lỗ cũng không ghi tăng, giảm. Lỗ thì xét lập dự phòng ở 2292.
11|24, 29|Giá phí gồm giá trị hợp lý của khoản trao đổi cộng chi phí trực tiếp như kiểm toán, tư vấn.|Phí tư vấn, thẩm định trực tiếp cho thương vụ cộng vào 221, không đưa vào 642.
25|4, 15|Công ty mẹ phải lập báo cáo hợp nhất và loại trừ toàn bộ giao dịch nội bộ.|Trên báo cáo hợp nhất, số dư 221 bị loại trừ với vốn chủ sở hữu của công ty con.
26|20|Quan hệ có sự kiểm soát phải trình bày dù không có giao dịch.|Có số dư 221 là phải thuyết minh công ty con trong phần các bên liên quan.
#e
*Mua 60% cổ phần để kiểm soát|Giá mua 3.000 triệu, phí tư vấn trực tiếp cho thương vụ 20 triệu. Cuối năm công ty con báo lãi 500 triệu, chưa chia.
221:3020>112:3020|Giá phí gồm cả chi phí trực tiếp.
=Công ty con lãi 500 triệu thì sổ của công ty mẹ không ghi gì, vì TK 221 theo giá gốc. Phần lãi chỉ thể hiện trên báo cáo hợp nhất.
#b
B01|261|Đầu tư vào công ty con|Số dư Nợ TK 221
B01|264|Dự phòng tổn thất đầu tư vào đơn vị khác dài hạn|Số dư Có chi tiết TK 2292, ghi số âm
#c
Hợp đồng mua cổ phần, chuyển nhượng vốn góp
Biên bản góp vốn, giấy chứng nhận phần vốn góp, sổ cổ đông
Điều lệ, nghị quyết, thỏa thuận về quyền biểu quyết
Giấy báo Nợ, ủy nhiệm chi; biên bản giao nhận tài sản góp vốn
Báo cáo tài chính của công ty con
#m
Góp vốn, mua thêm ghi Nợ; bán, thu hồi ghi Có.
Bậc thang đầu tư: trên 50% và kiểm soát là 221; từ 20% đến dưới 50% là 222; còn lại là 228. Mua đi bán lại là 121.
Quyền kiểm soát quan trọng hơn tỷ lệ phần trăm.
Cổ tức nhận được ghi 515, không ghi giảm khoản đầu tư (trừ phần của giai đoạn trước ngày đầu tư).
@222
#g
Vốn góp vào công ty liên doanh, liên kết.
#s
?|từng công ty liên doanh, liên kết
#n
a|Nội dung phản ánh|Phản ánh giá trị hiện có, biến động, thu hồi vốn và lãi, lỗ từ đầu tư vào công ty liên doanh, liên kết.
- Liên doanh: các bên góp vốn có quyền đồng kiểm soát; là pháp nhân hạch toán độc lập, tổ chức kế toán riêng, tự chịu trách nhiệm về tài sản, nợ, doanh thu, chi phí; mỗi bên hưởng một phần kết quả theo hợp đồng liên doanh.
- Liên kết: nắm trực tiếp hoặc gián tiếp qua công ty con từ 20% đến dưới 50% quyền biểu quyết mà không có thỏa thuận khác.
b|Nguyên tắc chung về đầu tư|Tuân thủ nguyên tắc kế toán khoản đầu tư vào đơn vị khác của Thông tư.
c|Khi nào ghi giảm|Không còn quyền đồng kiểm soát thì ghi giảm khoản đầu tư liên doanh; không còn ảnh hưởng đáng kể thì ghi giảm khoản đầu tư liên kết.
d|Chi phí đầu tư trực tiếp|Chi phí liên quan trực tiếp đến việc đầu tư được tính vào giá phí khoản đầu tư.
đ|Thanh lý, nhượng bán|Thanh lý, nhượng bán, thu hồi: ghi giảm giá trị ghi sổ theo tỷ lệ. Chênh lệch giữa giá trị hợp lý tài sản thu được và giá trị ghi sổ ghi vào doanh thu tài chính (lãi) hoặc chi phí tài chính (lỗ).
e|Sổ chi tiết|Mở sổ chi tiết theo từng công ty, từng lần đầu tư, từng lần thanh lý, nhượng bán.
#v
07|4|Nắm từ 20% quyền biểu quyết thường được coi là có ảnh hưởng đáng kể.|Từ 20% đến dưới 50% ghi TK 222. Dưới 20% thường ghi TK 228, trừ khi có thỏa thuận khác.
07|7, 8|Báo cáo riêng của nhà đầu tư dùng phương pháp giá gốc.|TK 222 không tăng, giảm theo lãi, lỗ của bên nhận đầu tư. Lợi nhuận được chia sau ngày đầu tư vào 515, khoản khác ghi giảm 222.
07|9|Báo cáo hợp nhất dùng phương pháp vốn chủ sở hữu.|Khi hợp nhất mới điều chỉnh theo phần lãi, lỗ của công ty liên kết, làm trên báo cáo, không ghi sổ TK 222.
08|25, 26|Vốn góp liên doanh: báo cáo riêng theo giá gốc, báo cáo hợp nhất theo phương pháp vốn chủ sở hữu.|Cách làm của phần liên doanh giống phần liên kết.
#e
*Nhận cổ tức từ công ty liên kết|Mua 30% cổ phần giá 900 triệu. Nhận 15 triệu cổ tức của giai đoạn trước ngày mua, và 45 triệu của giai đoạn sau.
222:900>112:900|Có ảnh hưởng đáng kể, ghi theo giá gốc.
112:60>222:15,515:45|15 triệu là thu hồi vốn, 45 triệu mới là doanh thu.
=TK 222 còn 885 triệu.
#b
B01|262|Đầu tư vào công ty liên doanh, liên kết|Số dư Nợ TK 222
B01|264|Dự phòng tổn thất đầu tư vào đơn vị khác dài hạn|Số dư Có chi tiết TK 2292, ghi số âm
#c
Hợp đồng liên doanh, hợp đồng mua cổ phần, vốn góp
Biên bản góp vốn, biên bản đánh giá tài sản góp vốn
Giấy chứng nhận phần vốn góp, sổ cổ đông
Giấy báo Nợ, ủy nhiệm chi
Thông báo chia lợi nhuận, báo cáo tài chính của bên nhận đầu tư
#m
Liên doanh là "cùng nhau quyết", liên kết là "có tiếng nói" (từ 20% đến dưới 50%).
Phí mua ở đây cộng vào giá gốc, khác với TK 121 (phí mua ghi 635).
Đối chiếu tỷ lệ sở hữu mỗi khi công ty kia tăng vốn, vì có thể phải chuyển sang 221 hoặc 228.
@228
#g
Khoản đầu tư dài hạn khác, không có quyền kiểm soát hay ảnh hưởng đáng kể.
#s
2281|Phản ánh các khoản đầu tư công cụ vốn nhưng doanh nghiệp không có quyền kiểm soát, đồng kiểm soát hoặc có ảnh hưởng đáng kể đối với bên được đầu tư. Ngoài ra, tài khoản này còn phản ánh các khoản đầu tư vào hợp đồng BCC mà doanh nghiệp không có quyền đồng kiểm soát nhưng được hưởng lợi ích phụ thuộc vào lợi nhuận sau thuế của hợp đồng BCC.|Góp 500 triệu, chiếm 10% vốn, không có ảnh hưởng đáng kể.|2281:500>112:500
2288|Phản ánh các khoản đầu tư vào tài sản phi tài chính ngoài bất động sản đầu tư và các khoản đã được phản ánh trong các tài khoản khác liên quan đến hoạt động đầu tư. Các khoản đầu tư khác có thể gồm kim loại quý, đá quý (không sử dụng như hàng tồn kho), tranh, ảnh, tài liệu, vật phẩm khác có giá trị (ngoài những khoản được phân loại là TSCĐ)... không tham gia vào hoạt động sản xuất kinh doanh thông thường nhưng được mua với mục đích nắm giữ chờ tăng giá.|Mua tranh 80 triệu để chờ tăng giá.|2288:80>112:80
#n
a|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động các khoản đầu tư khác, ngoài công ty con, liên doanh, liên kết:
- Đầu tư vào công cụ vốn của đơn vị khác mà không kiểm soát, không đồng kiểm soát, không ảnh hưởng đáng kể; đầu tư vào hợp đồng BCC không đồng kiểm soát nhưng hưởng lợi ích theo lợi nhuận sau thuế của hợp đồng.
- Kim loại quý, đá quý không dùng làm nguyên vật liệu hoặc hàng hóa; tranh, ảnh, tài liệu, vật phẩm có giá trị không tham gia kinh doanh thông thường. Có bằng chứng chắc chắn bị giảm giá và xác định được tin cậy thì ghi giảm giá trị, tổn thất vào chi phí tài chính.
- Các khoản đầu tư khác.
b|Sổ chi tiết|Theo dõi chi tiết từng khoản theo số cổ phiếu, phần vốn góp tại bên nhận đầu tư.
c|Nguyên tắc chung về đầu tư|Tuân thủ nguyên tắc kế toán khoản đầu tư vào đơn vị khác của Thông tư.
#v
07|4|Nắm dưới 20% quyền biểu quyết thì thường không có ảnh hưởng đáng kể.|Đây là ranh giới giữa TK 228 và TK 222. Xem cả thỏa thuận giữa các bên, không chỉ xem tỷ lệ.
14|25|Cổ tức, lợi nhuận ghi nhận khi có quyền được nhận.|Được chia thì ghi Nợ 1388, Có 515, không ghi tăng 228.
25|22|Không còn là công ty con thì khoản đầu tư tính theo giá gốc tại ngày đó.|Bán bớt vốn, mất kiểm soát và không còn ảnh hưởng đáng kể thì chuyển phần còn lại từ 221 sang 228.
!|Việt Nam chưa có chuẩn mực riêng về công cụ tài chính. Dự phòng cho TK 228 làm theo Thông tư 99.
#e
*Bán bớt vốn, không còn kiểm soát|Đang có 60% một công ty, giá gốc 3.000 triệu. Bán 50% thu 2.800 triệu, còn giữ 10%, không còn ảnh hưởng đáng kể.
112:2800,2281:500>221:3000,515:300|Giá gốc phần bán 2.500 triệu, lãi 300 triệu. Phần còn lại 500 triệu chuyển sang 228.
=Phần 10% giữ lại ghi theo giá gốc 500 triệu, không đánh giá theo giá vừa bán.
#b
B01|263|Đầu tư góp vốn vào đơn vị khác|Số dư Nợ chi tiết TK 2281, gồm cả BCC có kỳ hạn còn lại trên 12 tháng
B01|125|Đầu tư ngắn hạn khác|Số dư Nợ chi tiết TK 2281: BCC có kỳ hạn còn lại không quá 12 tháng
B01|165, 274|Tài sản ngắn hạn khác, Tài sản dài hạn khác|Số dư Nợ chi tiết TK 2288
B01|126, 264|Dự phòng tổn thất đầu tư ngắn hạn khác, dài hạn|Số dư Có chi tiết TK 2292, ghi số âm
#c
Hợp đồng góp vốn, hợp đồng hợp tác kinh doanh (BCC)
Giấy chứng nhận phần vốn góp, cổ phần
Hóa đơn, hợp đồng mua vàng, đá quý, tranh, vật phẩm
Giấy báo Nợ, phiếu chi (02-TT)
Biên bản kiểm kê, chứng thư định giá
#m
Chỗ dành cho khoản đầu tư "nhỏ và dài": dưới 20%, không có tiếng nói đáng kể.
Vàng, tranh mua để cất giữ là 2288; vàng làm nguyên liệu là 152, mua bán là 156, vàng tiền tệ là 111, 112.
Theo dõi số cổ phiếu cả khi được chia cổ tức bằng cổ phiếu (tăng số lượng, không tăng giá trị).
@229
#g
Phần giá trị tài sản có khả năng bị mất, ghi giảm cho tài sản.
#s
2291|Tài khoản này phản ánh tình hình trích lập hoặc hoàn nhập khoản dự phòng giảm giá chứng khoán kinh doanh.|Cổ phiếu mua 400 triệu, cuối năm giá thị trường 375 triệu.|635:25>2291:25
2292|Tài khoản này phản ánh tình hình trích lập hoặc hoàn nhập khoản dự phòng tổn thất đầu tư vào đơn vị khác.|Công ty nhận vốn góp bị lỗ, phải lập dự phòng 40 triệu.|635:40>2292:40
2293|Tài khoản này phản ánh tình hình trích lập hoặc hoàn nhập khoản dự phòng các khoản phải thu khó đòi.|Khách nợ 120 triệu quá hạn 8 tháng, lập dự phòng 30%.|6426:36>2293:36
2294|Tài khoản này phản ánh tình hình trích lập hoặc hoàn nhập dự phòng giảm giá hàng tồn kho.|Hàng tồn giá gốc 500 triệu, giá trị thuần có thể thực hiện được 465 triệu.|632:35>2294:35
2295|Tài khoản này phản ánh tình hình trích lập hoặc hoàn nhập dự phòng tổn thất tài sản sinh học (trừ các tài sản sinh học được kế toán là tài sản cố định).|Đàn lợn giá gốc 90 triệu, giá trị thuần có thể thực hiện được 82 triệu.|632:8>2295:8
#n
1.1|Năm loại dự phòng|Phản ánh số hiện có và biến động 5 loại dự phòng tổn thất tài sản:
- (a) Giảm giá chứng khoán kinh doanh: phần tổn thất có thể xảy ra do chứng khoán giảm giá.
- (b) Tổn thất đầu tư vào đơn vị khác: bên nhận vốn bị lỗ hoặc khoản đầu tư suy giảm giá trị khiến có khả năng mất vốn; hoặc khoản đầu tư nắm giữ đến ngày đáo hạn có khả năng không thu hồi được.
- (c) Nợ phải thu khó đòi: có bằng chứng khó hoặc không thu hồi được một phần hay toàn bộ.
- (d) Giảm giá hàng tồn kho: giá trị thuần có thể thực hiện được thấp hơn giá gốc.
- (đ) Tổn thất tài sản sinh học: giá trị thuần có thể thực hiện được thấp hơn giá gốc.
1.2|Chứng khoán kinh doanh|Dự phòng giảm giá chứng khoán kinh doanh:
- (a) Trích khi có bằng chứng chắc chắn giá thị trường giảm so với giá trị ghi sổ.
- (b) Chứng khoán niêm yết hoặc xác định được giá trị hợp lý: theo giá thị trường cuối kỳ. Không xác định được: theo khoản lỗ của bên nhận đầu tư.
- (c) Trích hoặc hoàn nhập khi lập báo cáo tài chính: phải lập cao hơn số dư thì trích thêm vào chi phí tài chính, thấp hơn thì hoàn nhập, ghi giảm chi phí tài chính.
1.3|Đầu tư vào đơn vị khác|Dự phòng tổn thất đầu tư vào đơn vị khác:
- (a) Bên nhận đầu tư là công ty mẹ: căn cứ báo cáo tài chính hợp nhất; là doanh nghiệp độc lập không có công ty con: căn cứ báo cáo tài chính của chính đơn vị đó.
- Liên doanh, liên kết bị lỗ: chỉ trích nếu báo cáo tài chính không áp dụng phương pháp vốn chủ sở hữu.
- Đầu tư lâu dài khác: cổ phiếu niêm yết hoặc xác định được giá trị hợp lý thì theo giá thị trường, không xác định được thì theo khoản lỗ của bên nhận đầu tư.
- Đầu tư nắm giữ đến ngày đáo hạn: trích khi có bằng chứng có khả năng không thu hồi được.
- (c) Trích, hoàn nhập khi lập báo cáo tài chính cho từng khoản, tăng hoặc giảm chi phí tài chính.
1.4|Nợ phải thu khó đòi|Dự phòng nợ phải thu khó đòi:
- (a, b) Cuối kỳ xác định nợ quá hạn, hoặc chưa đến hạn nhưng khách phá sản, giải thể, mất tích, bỏ trốn, khó có khả năng trả; nợ từ BCC do dự án tạm dừng, kéo dài, không thể tiếp tục. Thời gian quá hạn tính theo hạn trả gốc ban đầu, không tính gia hạn.
- (c) Mức trích chung: quá hạn từ 6 tháng đến dưới 1 năm 30%; từ 1 đến dưới 2 năm 50%; từ 2 đến dưới 3 năm 70%; từ 3 năm trở lên 100%.
- (c) Nợ cước viễn thông, công nghệ thông tin, truyền hình trả sau và bán lẻ trả chậm, trả góp của cá nhân: từ 3 đến dưới 6 tháng 30%; từ 6 đến dưới 9 tháng 50%; từ 9 đến dưới 12 tháng 70%; từ 12 tháng trở lên 100%.
- (c) Nợ chưa đến hạn nhưng con nợ phá sản, bỏ trốn, bị truy tố, giam giữ, thi hành án, mắc bệnh hiểm nghèo, đã chết, vụ kiện bị đình chỉ...: tự dự kiến mức tổn thất, tối đa bằng số nợ trên sổ. Có bằng chứng hoặc phương pháp phù hợp hơn thì được áp dụng.
- (d) Trích hoặc hoàn nhập khi lập báo cáo tài chính, tăng hoặc giảm chi phí quản lý doanh nghiệp.
- (đ) Nợ kéo dài nhiều năm đã dùng mọi biện pháp mà không thu được: bán nợ hoặc xóa nợ theo pháp luật và điều lệ; vẫn theo dõi trong quản trị và thuyết minh. Sau này đòi được thì ghi TK 711.
1.5|Hàng tồn kho|Dự phòng giảm giá hàng tồn kho:
- (a, b) Trích khi giá trị thuần có thể thực hiện được thấp hơn giá gốc, để bù thiệt hại do giảm giá; thực hiện khi lập báo cáo tài chính, theo Chuẩn mực số 02.
- (c) Tính theo từng loại vật tư, hàng hóa, sản phẩm; dịch vụ dở dang tính theo từng loại có giá riêng.
- (d) Giá trị thuần có thể thực hiện được = giá bán ước tính - chi phí ước tính để hoàn thành - chi phí ước tính để bán.
- (đ) Phải lập lớn hơn số đang ghi thì trích thêm vào giá vốn hàng bán; nhỏ hơn thì hoàn nhập, ghi giảm giá vốn.
1.6|Tài sản sinh học|Dự phòng tổn thất tài sản sinh học:
- (a) Trích khi giá trị thuần có thể thực hiện được nhỏ hơn giá gốc, làm tương tự hàng tồn kho.
- (b) Căn cứ số lượng, giá gốc, giá trị thuần từng loại; chênh lệch tăng ghi vào giá vốn hàng bán, chênh lệch giảm hoàn nhập, ghi giảm giá vốn.
#v
01|8|Thận trọng: lập dự phòng nhưng không lập quá lớn, không ghi tài sản cao hơn giá trị thật.|Là gốc của toàn bộ TK 229. Lập khống dự phòng để giấu lãi cũng là sai chuẩn mực.
02|19, 24|Dự phòng hàng tồn kho bằng giá gốc trừ giá trị thuần có thể thực hiện được, tính cho từng mặt hàng.|Ghi Có 2294, Nợ 632. Năm sau cần ít hơn thì hoàn nhập, ghi giảm 632.
23|7|Khách phá sản, bán hàng dưới giá sau ngày kết thúc năm là bằng chứng để điều chỉnh.|Phải xem sự kiện đầu năm sau trước khi chốt số dự phòng của năm nay.
17|13, 15|Khoản chi phí kế toán ghi trước, thuế trừ sau làm phát sinh chênh lệch tạm thời được khấu trừ.|Dự phòng chưa được trừ khi tính thuế năm nay thì xét ghi TK 243.
!|Dự phòng ở TK 229 là khoản giảm tài sản. Dự phòng theo Chuẩn mực số 18 là nợ phải trả, ghi ở TK 352. Mức trích nợ khó đòi 30%, 50%, 70%, 100% là của Thông tư 99.
#e
*Khách hàng phá sản sau ngày 31/12|Khách nợ 120 triệu, cuối năm đã lập dự phòng 30%. Tháng 2 khách phá sản, báo cáo năm trước chưa phát hành, dự kiến không thu được đồng nào.
642:36>2293:36|Số đã lập: 120 x 30%.
642:84>2293:84|Bổ sung vào chính năm trước, vì VAS 23 coi phá sản là bằng chứng của tổn thất đã có.
=Nếu báo cáo năm trước đã phát hành thì phần 84 triệu ghi vào năm nay.
#b
B01|122|Dự phòng giảm giá chứng khoán kinh doanh|Số dư Có TK 2291, ghi số âm
B01|124, 126, 264, 266|Dự phòng các khoản đầu tư|Số dư Có chi tiết TK 2292 theo từng loại đầu tư, ghi số âm
B01|136, 216|Dự phòng phải thu khó đòi ngắn hạn, dài hạn|Số dư Có chi tiết TK 2293, ghi số âm
B01|142|Dự phòng giảm giá hàng tồn kho|Số dư Có chi tiết TK 2294, ghi số âm. Phần của sản phẩm dở dang dài hạn, phụ tùng dài hạn trừ thẳng vào mã số 251, 273
B01|153, 238|Dự phòng tổn thất tài sản sinh học ngắn hạn, dài hạn|Số dư Có chi tiết TK 2295, ghi số âm
#c
Bảng tính trích lập dự phòng từng loại
Bảng phân tích tuổi nợ, biên bản đối chiếu công nợ
Hồ sơ khách nợ phá sản, bỏ trốn, bản án, quyết định của tòa
Biên bản tổng hợp kiểm kê vật tư, hàng hóa (05-VT), bảng giá bán ước tính
Bảng giá chứng khoán cuối kỳ, báo cáo tài chính của bên nhận đầu tư
Quyết định, biên bản xử lý xóa nợ
#m
Tài khoản ngược: trích thêm ghi Có, hoàn nhập hoặc sử dụng ghi Nợ; lên báo cáo là số âm bên tài sản.
Chi phí đi theo loại: chứng khoán, đầu tư vào 635; nợ khó đòi vào 642; hàng tồn kho, tài sản sinh học vào 632.
Tuổi nợ dễ nhớ: 6 tháng, 1 năm, 2 năm, 3 năm tương ứng 30, 50, 70, 100%.
Mỗi kỳ chỉ ghi phần chênh lệch so với số đã có, không trích lại từ đầu.
@241
#g
Chi phí mua sắm, xây dựng, sửa chữa lớn chưa hoàn thành.
#s
2411|Phản ánh chi phí mua sắm TSCĐ và tình hình quyết toán chi phí mua sắm TSCĐ trong trường hợp phải qua lắp đặt, chạy thử trước khi đưa vào sử dụng (kể cả mua TSCĐ mới hoặc đã qua sử dụng). Nếu mua sắm TSCĐ về phải đầu tư, trang bị thêm mới sử dụng được thì mọi chi phí mua sắm, trang bị thêm cũng được phản ánh vào tài khoản này.|Mua máy phải lắp đặt giá 290 triệu, chưa trả tiền.|2411:290>331:290
2412|Phản ánh chi phí đầu tư xây dựng cơ bản và tình hình quyết toán vốn đầu tư xây dựng cơ bản. Tài khoản này được mở chi tiết cho từng công trình, hạng mục công trình (theo từng đối tượng tài sản hình thành qua đầu tư) và đối với mỗi đối tượng tài sản phải theo dõi chi tiết từng nội dung chi phí đầu tư xây dựng cơ bản.|Nhà thầu bàn giao phần xây nhà xưởng 600 triệu, thuế GTGT 60 triệu.|2412:600,1332:60>331:660
2413|Phản ánh chi phí sửa chữa, bảo dưỡng định kỳ TSCĐ và tình hình quyết toán chi phí sửa chữa, bảo dưỡng định kỳ TSCĐ. Trường hợp sửa chữa thường xuyên TSCĐ thì không hạch toán vào tài khoản này mà hạch toán ngay vào chi phí sản xuất, kinh doanh trong kỳ.|Bảo dưỡng định kỳ dây chuyền, xuất phụ tùng 20 triệu.|2413:20>152:20
2414|Phản ánh chi phí nâng cấp, cải tạo TSCĐ và tình hình quyết toán chi phí nâng cấp, cải tạo TSCĐ.|Thuê nâng cấp máy 90 triệu để tăng công suất, chưa trả tiền.|2414:90>331:90
#n
a|Phạm vi áp dụng|Chỉ dùng ở đơn vị không lập ban quản lý dự án, phản ánh chi phí đầu tư xây dựng cơ bản (mua sắm TSCĐ, xây dựng mới, sửa chữa, bảo dưỡng định kỳ, nâng cấp, cải tạo) và tình hình quyết toán. Làm theo giao thầu hoặc tự làm; tự làm thì ghi cả chi phí phát sinh khi xây lắp, sửa chữa.
b|Chi phí của dự án|Chi phí dự án là toàn bộ chi phí cần thiết để xây mới, sửa chữa, nâng cấp, mở rộng, trang bị lại, xác định theo pháp luật về đầu tư xây dựng.
- Chỉ vốn hóa chi phí trực tiếp, cần thiết, không thể tránh và khi quá trình đầu tư không bị gián đoạn bất thường.
- Chi phí đi vay ngoài lãi (thẩm định, kiểm toán, lập hồ sơ, thu xếp khoản vay): ghi vào chi phí tài chính, trừ khoản vay riêng đủ điều kiện vốn hóa theo Chuẩn mực số 16. Vay để đầu tư công ty con, liên doanh, liên kết thì không vốn hóa.
- Mở chi tiết theo công trình, hạng mục, từng nội dung chi phí, theo dõi lũy kế từ khởi công đến khi hoàn thành, nghiệm thu.
- Dự án không thể tiếp tục: đánh giá khả năng thu hồi, chênh lệch ghi vào kết quả kinh doanh trong kỳ.
c|Phân bổ chi phí chung|Chi phí xây lắp, thiết bị tính trực tiếp cho từng công trình. Chi phí quản lý dự án và chi phí khác: xác định riêng được thì tính trực tiếp, chi chung thì phân bổ theo tiêu thức phù hợp nhất.
d|Tạm tăng nguyên giá|Đã hoàn thành nhưng chưa duyệt quyết toán: ghi tăng nguyên giá theo giá tạm tính (chi phí thực tế và chi phí ước tính chắc chắn phải bỏ ra) để trích khấu hao, sau điều chỉnh theo giá quyết toán được duyệt.
đ|Sửa chữa thường xuyên, định kỳ|Sửa chữa thường xuyên ghi thẳng vào chi phí. Bảo dưỡng định kỳ theo yêu cầu kỹ thuật: trích trước (nếu có nghĩa vụ) hoặc đưa vào chi phí chờ phân bổ rồi phân bổ. Nâng cấp, cải tạo làm tăng năng lực, kéo dài thời gian sử dụng: ghi tăng nguyên giá.
e|Doanh nghiệp xây bất động sản|Doanh nghiệp xây bất động sản dùng TK này tập hợp chi phí xây TSCĐ hoặc BĐSĐT. Công trình nhiều mục đích vẫn tập hợp ở đây, hoàn thành thì kết chuyển theo cách sử dụng thực tế.
g|Không vốn hóa chênh lệch tỷ giá|Trong giai đoạn đầu tư xây dựng không được vốn hóa chênh lệch tỷ giá vào tài sản dở dang.
h|Dự án hủy bỏ|Dự án bị hủy bỏ hoặc tổn thất: thanh lý, thu hồi chi phí; chênh lệch ghi vào chi phí khác hoặc xác định trách nhiệm bồi thường.
i|Trồng cây lâu năm|Cây lâu năm cho sản phẩm định kỳ là TSCĐ: chi phí khai hoang, làm đất, gieo trồng, chăm sóc trước khi trưởng thành ghi TK 241; khi bắt đầu cho sản phẩm chuyển sang TK 211.
|Các tài khoản cấp 2|Bốn tài khoản cấp 2:
- 2411 Mua sắm TSCĐ: mua mới hoặc đã qua sử dụng phải lắp đặt, chạy thử, trang bị thêm mới dùng được.
- 2412 Xây dựng cơ bản: chi tiết theo công trình, hạng mục, từng nội dung chi phí.
- 2413 Sửa chữa, bảo dưỡng định kỳ TSCĐ: không gồm sửa chữa thường xuyên.
- 2414 Nâng cấp, cải tạo TSCĐ.
#v
16|7, 13|Lãi vay được vốn hóa khi đã chi tiền đầu tư, đã phát sinh lãi và việc chuẩn bị tài sản đang tiến hành.|Đủ cả ba thì lãi vay ghi Nợ 241, thiếu thì ghi Nợ 635.
16|16, 18|Tạm ngừng vốn hóa khi thi công gián đoạn bất thường, chấm dứt khi tài sản sẵn sàng sử dụng.|Công trình dừng bất thường hoặc đã xong thì lãi vay từ lúc đó chuyển về 635.
16|9, 10|Lãi đầu tư tạm thời của khoản vay riêng được trừ vào chi phí đi vay khi vốn hóa.|Gửi ngân hàng số tiền vay chưa dùng tới thì lãi ghi giảm 241, không ghi 515.
03|18|Nguyên giá tài sản tự xây là giá thành thực tế cộng lắp đặt, chạy thử.|Xong thì chuyển đúng chi phí hợp lý từ 241 sang 211, không cộng lãi nội bộ.
!|Chuẩn mực số 10 cho doanh nghiệp mới thành lập theo dõi riêng chênh lệch tỷ giá giai đoạn xây dựng rồi phân bổ dần. Theo Thông tư 99, doanh nghiệp thông thường ghi ngay vào 515, 635, không vốn hóa vào 241.
#e
*Lãi vay xây nhà xưởng|Vay riêng để xây xưởng, thời gian xây trên 12 tháng. Trong năm trả lãi vay 200 triệu, gửi tiền chưa dùng thu lãi 30 triệu. Sau ngày hoàn thành còn trả lãi 15 triệu.
241:200>112:200|Đủ điều kiện vốn hóa.
112:30>241:30|Lãi đầu tư tạm thời ghi giảm phần vốn hóa, không ghi 515.
635:15>112:15|Tài sản đã xong, dừng vốn hóa.
=Lãi vay nằm trong nguyên giá nhà xưởng là 170 triệu.
#b
B01|252|Chi phí xây dựng cơ bản dở dang|Số dư Nợ TK 241
#c
Hợp đồng xây dựng, dự toán, quyết định đầu tư
Hóa đơn khối lượng xây lắp, thiết bị, tư vấn
Biên bản nghiệm thu khối lượng, nghiệm thu hoàn thành
Hồ sơ quyết toán vốn đầu tư
Phiếu xuất kho (02-VT) nếu tự làm
Biên bản giao nhận TSCĐ (01-TSCĐ), bàn giao TSCĐ sửa chữa, nâng cấp (03-TSCĐ)
#m
"Tài sản đang làm dở": chi thêm ghi Nợ, hoàn thành ghi Có và chuyển sang 211, 213, 217 hoặc 242.
Đang ở 241 thì chưa khấu hao. Đã đưa vào sử dụng thì phải chuyển ngay theo giá tạm tính, không chờ quyết toán.
Cuối năm rà từng công trình: công trình đã dùng mà vẫn nằm ở 241 là sai.
@242
#g
Chi phí đã phát sinh nhưng dùng cho nhiều kỳ, phân bổ dần.
#s
?|từng khoản chi phí và thời gian phân bổ
#n
a|Nội dung phản ánh|Phản ánh chi phí thực tế đã phát sinh (đã trả tiền hoặc chưa) liên quan đến nhiều kỳ kế toán và việc phân bổ vào chi phí các kỳ sau.
b|Các khoản được ghi|Gồm:
- Thuê cơ sở hạ tầng, thuê hoạt động TSCĐ (quyền sử dụng đất, nhà xưởng, kho bãi, văn phòng, cửa hàng...) cho nhiều kỳ.
- Bảo hiểm (cháy nổ, trách nhiệm dân sự chủ xe, thân xe, tài sản...) và khoản trả một lần cho nhiều kỳ.
- Công cụ, dụng cụ, bao bì luân chuyển, đồ dùng cho thuê dùng nhiều kỳ.
- Sửa chữa, bảo dưỡng định kỳ TSCĐ liên quan nhiều kỳ.
- Chênh lệch giá bán nhỏ hơn giá trị còn lại của TSCĐ bán và thuê lại là thuê tài chính.
- Chênh lệch giá bán nhỏ hơn giá trị hợp lý của TSCĐ bán và thuê lại là thuê hoạt động.
- Lợi thế thương mại khi hợp nhất kinh doanh không hình thành quan hệ mẹ - con (mua tài sản thuần), trừ hợp nhất dưới sự kiểm soát chung.
- Chi phí khác không đủ điều kiện là TSCĐ, ví dụ tiền đọc tài liệu khai thác tài nguyên, khoáng sản.
c|Chọn cách phân bổ|Chọn phương pháp, tiêu thức phân bổ theo tính chất, mức độ từng loại chi phí. Ví dụ: bảo dưỡng định kỳ phân bổ đến lần bảo dưỡng sau; công cụ, dụng cụ phân bổ theo thời gian sử dụng hữu ích dự kiến.
d|Theo dõi từng khoản|Theo dõi chi tiết từng khoản: kỳ hạn, số đã phát sinh, số đã phân bổ vào từng đối tượng, số còn lại.
#v
01|6, 46|Chi phí phải phù hợp với doanh thu. Lợi ích kéo dài nhiều kỳ thì phân bổ theo hệ thống.|Là lý do có TK 242: trả trước tiền thuê 1 năm thì chia đều vào chi phí 12 tháng.
06|19|Tiền thuê hoạt động ghi vào chi phí theo đường thẳng, không phụ thuộc cách thanh toán.|Trả tiền thuê một lần cho nhiều năm thì ghi 242 rồi chia đều theo thời hạn thuê.
04|48|Chi phí thành lập, đào tạo, quảng cáo trước hoạt động phân bổ tối đa 3 năm.|Nếu chọn phân bổ các khoản này thì thời gian không được quá 3 năm.
11|53|Lợi thế thương mại phân bổ tối đa 10 năm.|Mua doanh nghiệp không hình thành quan hệ mẹ con thì lợi thế thương mại ghi 242, phân bổ không quá 10 năm.
#e
*Trả trước tiền thuê văn phòng|Trả một lần 120 triệu tiền thuê 12 tháng, thuế GTGT 12 triệu.
242:120,133:12>112:132|Lợi ích của 12 tháng, chưa ghi vào chi phí.
642:10>242:10|Mỗi tháng 120 : 12 = 10 triệu.
=Trả vào tháng 10 thì năm nay chỉ có 30 triệu chi phí, còn 90 triệu chuyển sang năm sau.
#b
B01|161|Chi phí chờ phân bổ ngắn hạn|Số dư Nợ chi tiết TK 242, thời gian phân bổ từ 12 tháng trở xuống tính từ khi phát sinh
B01|271|Chi phí chờ phân bổ dài hạn|Số dư Nợ chi tiết TK 242, thời gian phân bổ trên 12 tháng. Không tái phân loại dài hạn thành ngắn hạn
#c
Hợp đồng thuê, hợp đồng bảo hiểm
Hóa đơn, phiếu chi (02-TT), ủy nhiệm chi
Phiếu xuất kho (02-VT) công cụ, dụng cụ
Bảng phân bổ nguyên liệu, vật liệu, công cụ, dụng cụ (07-VT)
Bảng theo dõi phân bổ chi phí chờ phân bổ
Biên bản bàn giao sửa chữa hoàn thành (03-TSCĐ)
#m
Chi một lần, hưởng nhiều kỳ: phát sinh ghi Nợ, mỗi tháng phân bổ ghi Có vào 627, 641, 642.
Số dư TK 242 = tổng số còn lại trên bảng phân bổ. Lệch là quên phân bổ hoặc phân bổ hai lần.
Khoản đã hết thời gian phân bổ mà còn số dư là sai.
Ngược chiều với TK 335: 242 là đã phát sinh, tính dần; 335 là tính trước, chi sau.
@243
#g
Thuế TNDN sẽ được giảm trong tương lai do chênh lệch tạm thời hoặc lỗ chuyển sau.
#s
?|từng khoản chênh lệch tạm thời được khấu trừ
#n
a|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động tài sản thuế thu nhập hoãn lại = (chênh lệch tạm thời được khấu trừ + giá trị được khấu trừ chuyển năm sau của lỗ tính thuế và ưu đãi thuế chưa sử dụng) x thuế suất TNDN hiện hành. Nếu biết trước thuế suất thay đổi và việc hoàn nhập nằm trong thời gian thuế suất mới có hiệu lực thì dùng thuế suất mới.
b|Cơ sở tính thuế, chênh lệch tạm thời|Cơ sở tính thuế và chênh lệch tạm thời:
- Cơ sở tính thuế của tài sản: giá trị sẽ được trừ khỏi thu nhập chịu thuế khi thu hồi tài sản; thu nhập không chịu thuế thì bằng giá trị ghi sổ. Của nợ phải trả: giá trị ghi sổ trừ phần sẽ được khấu trừ khi thanh toán. Của doanh thu nhận trước: giá trị ghi sổ trừ phần không phải chịu thuế trong tương lai.
- Chênh lệch tạm thời là chênh lệch giữa giá trị ghi sổ và cơ sở tính thuế, gồm loại được khấu trừ và loại chịu thuế. Loại được khấu trừ làm phát sinh khoản được trừ khi tính thu nhập chịu thuế tương lai.
- Chênh lệch về thời gian chỉ là một trường hợp, ví dụ thuế TNDN bổ sung theo thuế tối thiểu toàn cầu giữa kỳ phát sinh và kỳ kê khai, hoặc lợi nhuận ghi kỳ này nhưng tính thuế kỳ khác.
- Có chênh lệch tạm thời không phải về thời gian, ví dụ đánh giá lại tài sản làm đổi giá trị ghi sổ mà cơ sở tính thuế không đổi.
- Không còn dùng khái niệm "chênh lệch vĩnh viễn" khi xác định thuế hoãn lại.
c|Điều kiện ghi nhận|Chỉ ghi nhận khi dự tính chắc chắn có lợi nhuận tính thuế trong tương lai để sử dụng, đối với:
- Tất cả chênh lệch tạm thời được khấu trừ, trừ loại phát sinh khi ghi nhận ban đầu tài sản, nợ phải trả từ giao dịch không phải hợp nhất kinh doanh và không ảnh hưởng đến lợi nhuận kế toán lẫn thu nhập chịu thuế.
- Lỗ tính thuế và ưu đãi thuế chưa sử dụng chuyển năm sau.
d|Bảng tính cuối năm|Cuối năm lập "Bảng xác định chênh lệch tạm thời được khấu trừ", "Bảng theo dõi chênh lệch tạm thời được khấu trừ chưa sử dụng", giá trị lỗ, ưu đãi thuế chuyển sau, làm căn cứ lập "Bảng xác định tài sản thuế thu nhập hoãn lại".
đ|Ghi theo số bù trừ|Ghi theo số bù trừ giữa phát sinh trong năm và hoàn nhập từ các năm trước:
- Phát sinh lớn hơn hoàn nhập: ghi tăng tài sản thuế hoãn lại, giảm chi phí thuế hoãn lại.
- Phát sinh nhỏ hơn hoàn nhập: ghi giảm tài sản thuế hoãn lại, tăng chi phí thuế hoãn lại.
e|Khi nào hoàn nhập|Hoàn nhập khi chênh lệch tạm thời không còn ảnh hưởng đến lợi nhuận tính thuế (đã thu hồi tài sản, thanh toán nợ), khi lỗ tính thuế, ưu đãi thuế đã sử dụng.
g|Ghi bổ sung cho năm trước|Khi lập báo cáo tài chính, nếu nay dự tính chắc chắn có lợi nhuận tính thuế thì ghi bổ sung phần các năm trước chưa ghi, làm giảm chi phí thuế hoãn lại.
h|Bù trừ khi lập báo cáo|Bù trừ với thuế thu nhập hoãn lại phải trả chỉ làm khi lập báo cáo tình hình tài chính, không bù trừ trên sổ.
#v
17|13, 21|Ghi cho chênh lệch tạm thời được khấu trừ và lỗ tính thuế khi chắc chắn có lợi nhuận tính thuế để dùng.|Không chắc có lãi trong tương lai thì không được ghi Nợ 243.
17|22|Doanh nghiệp lỗ liên tiếp thì phải có bằng chứng thuyết phục mới được ghi.|Lỗ nhiều năm là dấu hiệu không nên ghi 243 cho phần lỗ chuyển sau.
17|33, 36|Tính theo thuế suất dự tính của năm thu hồi, không chiết khấu về hiện tại.|Lấy chênh lệch tạm thời nhân với thuế suất dự tính áp dụng khi thu hồi tài sản.
17|38|Cuối năm phải xem lại, giảm xuống nếu không còn đủ lợi nhuận tính thuế để dùng.|Phần không dùng được ghi Có 243, Nợ 8212.
17|49, 51|Không xếp vào ngắn hạn. Chỉ bù trừ khi đủ điều kiện.|Luôn nằm ở tài sản dài hạn. Bù trừ với TK 347 chỉ làm trên báo cáo.
#e
*Chi phí trích trước chưa được trừ thuế|Năm nay trích trước 100 triệu, thuế chỉ cho trừ khi thực chi vào năm sau. Thuế suất dự tính 20%, chắc chắn năm sau có lãi.
243:20>8212:20|Năm nay: 100 x 20% = 20 triệu.
8212:20>243:20|Năm sau thực chi, chênh lệch đảo chiều thì hoàn nhập.
=Tổng thuế hai năm không đổi, chỉ chia đúng cho từng năm. Không chắc có lãi thì không ghi bút toán đầu.
#b
B01|272|Tài sản thuế thu nhập hoãn lại|Số dư Nợ TK 243, sau khi bù trừ với TK 347 nếu cùng đối tượng nộp thuế và cùng cơ quan thuế
#c
Bảng xác định chênh lệch tạm thời được khấu trừ
Bảng theo dõi chênh lệch tạm thời được khấu trừ chưa sử dụng
Bảng xác định tài sản thuế thu nhập hoãn lại
Tờ khai quyết toán thuế TNDN, bảng theo dõi lỗ được chuyển
#m
Nộp thuế trước, được trừ sau: đó là tài sản, dư Nợ.
Ví dụ dễ nhớ: năm nay chi phí bị loại tạm thời, sang năm được trừ, thì năm nay ghi Nợ 243 / Có 8212.
Không chắc năm sau có lãi thì không ghi.
243 và 347 là một cặp ngược nhau.
@244
#g
Tiền đem đi đặt cọc, ký quỹ, ký cược cho bên khác.
#s
?|từng khoản ký quỹ, ký cược và bên nhận
#n
a|Nội dung phản ánh|Phản ánh số tiền đem đi ký quỹ, ký cược tại doanh nghiệp, tổ chức khác. Không dùng để ghi tài sản đem cầm cố, thế chấp.
b|Thu hồi đúng hạn, dự phòng|Theo dõi chặt chẽ để thu hồi kịp thời khi hết hạn. Quá hạn chưa thu được hoặc khó thu thì được lập dự phòng tương tự nợ phải thu khó đòi.
c|Theo dõi kỳ hạn, nguyên tệ|Theo dõi chi tiết theo loại, đối tượng, kỳ hạn, nguyên tệ. Kỳ hạn còn lại từ 12 tháng trở xuống là tài sản ngắn hạn, trên 12 tháng là dài hạn.
d|Khoản có gốc ngoại tệ|Khoản có gốc ngoại tệ: khi lập báo cáo tài chính đánh giá lại theo tỷ giá mua bán chuyển khoản trung bình của ngân hàng thương mại nơi thường xuyên giao dịch, tại cuối kỳ.
đ|Thế chấp bằng giấy tờ|Cầm cố, thế chấp bằng giấy chứng nhận quyền sở hữu, sử dụng tài sản (sổ đỏ, sổ tiết kiệm...): không ghi giảm tài sản, mở sổ theo dõi chi tiết và thuyết minh trên báo cáo tài chính.
#v
21|37, 40|Tài sản phải tách ngắn hạn và dài hạn theo mốc 12 tháng.|Cọc thuê nhà 3 năm là dài hạn, đến khi còn từ 12 tháng trở xuống thì chuyển sang ngắn hạn.
10|10|Khoản mục tiền tệ có gốc ngoại tệ báo cáo theo tỷ giá cuối kỳ.|Tiền cọc nhận lại bằng ngoại tệ phải đánh giá lại cuối kỳ.
01|18|Tài sản là nguồn lực doanh nghiệp kiểm soát và thu được lợi ích trong tương lai.|Tiền cọc còn được nhận lại nên là tài sản, chưa phải chi phí. Mất cọc thì mới ghi vào chi phí khác.
#e
*Tiền cọc bằng ngoại tệ|Đặt cọc 5.000 USD, tỷ giá 26.000 đồng, hết hợp đồng được nhận lại USD. Tỷ giá cuối năm 26.400 đồng.
244:130>112:130|Tiền cọc còn quyền nhận lại, là tài sản. Tiền USD chuyển đi cũng ghi sổ theo tỷ giá 26.000.
244:2>515:2|Đánh giá lại: 5.000 x 400 đồng = 2 triệu.
=Số dư 132 triệu. Nếu thời hạn còn lại trên 12 tháng thì xếp vào tài sản dài hạn.
#b
B01|135|Phải thu ngắn hạn khác|Số dư Nợ chi tiết TK 244 có kỳ hạn còn lại từ 12 tháng trở xuống
B01|215|Phải thu dài hạn khác|Số dư Nợ chi tiết TK 244 có kỳ hạn còn lại trên 12 tháng
#c
Hợp đồng có điều khoản ký quỹ, ký cược
Phiếu chi (02-TT), ủy nhiệm chi, giấy báo Nợ
Giấy biên nhận tiền ký quỹ, ký cược
Biên bản thanh lý hợp đồng, biên bản phạt, khấu trừ tiền cọc
Phiếu thu (01-TT), giấy báo Có khi nhận lại
#m
Đem tiền đi cọc ghi Nợ 244, lấy lại ghi Có. Nhận cọc của người khác là TK 344.
Tiền cọc vẫn là của mình nên không ghi vào chi phí, trừ khi bị phạt mất cọc (Nợ 811).
Lập danh sách khoản cọc kèm ngày hết hạn, vì đây là khoản hay bị quên đòi.
@331
#g
Tiền còn nợ người bán, và tiền đã ứng trước cho người bán.
#s
?|từng người bán, từng khoản nợ và hạn thanh toán
#n
a|Nội dung phản ánh|Phản ánh nợ phải trả và tình hình thanh toán cho người bán vật tư, hàng hóa, dịch vụ, TSCĐ, BĐSĐT, khoản đầu tư tài chính theo hợp đồng; cả nợ phải trả người nhận thầu xây lắp chính, phụ.
b|Chi tiết từng người bán|Hạch toán chi tiết từng đối tượng. Trong từng đối tượng phản ánh cả tiền đã ứng trước nhưng chưa nhận được hàng, dịch vụ, khối lượng xây lắp bàn giao.
c|Ủy thác nhập khẩu|Bên giao nhập khẩu ủy thác ghi ở đây số phải trả người bán về hàng nhập khẩu qua bên nhận ủy thác, như khoản phải trả thông thường.
d|Chiết khấu, giảm giá được hưởng|Phải hạch toán rõ ràng chiết khấu thanh toán, chiết khấu thương mại, giảm giá hàng bán của người bán nếu chưa thể hiện trên hóa đơn mua hàng.
#v
01|26, 42|Nợ phải trả là nghĩa vụ hiện tại, ghi khi chắc chắn phải thanh toán và xác định được giá trị.|Nhận hàng, nhận dịch vụ là ghi Có 331, không đợi đến lúc trả tiền.
21|25, 37|Tài sản và nợ phải trả không được bù trừ, phải tách ngắn hạn và dài hạn.|Dư Có lên nợ phải trả, dư Nợ (ứng trước cho người bán) lên tài sản. Không trừ người này với người kia.
03|16|Mua trả chậm ghi giá trả ngay, phần chênh lệch là chi phí theo kỳ hạn.|Lúc mua chỉ ghi Có 331 theo giá trả ngay. Lãi trả chậm ghi thêm từng kỳ: Nợ 635, Có 331.
10|10|Khoản mục tiền tệ có gốc ngoại tệ báo cáo theo tỷ giá cuối kỳ.|Nợ người bán bằng ngoại tệ phải đánh giá lại. Khoản ứng trước cho người bán thì không.
#e
*Mua hàng trả góp|Giá trả ngay 120 triệu, thuế GTGT 12 triệu, lãi trả góp 12 triệu trong 12 tháng.
156:120,133:12>331:132|Giá hàng theo giá trả ngay, chưa ghi tiền lãi.
635:1>331:1|Mỗi tháng ghi 12 : 12 = 1 triệu tiền lãi.
=Không cộng 12 triệu lãi vào giá hàng, nếu không giá vốn sẽ cao hơn thực tế.
#b
B01|311|Phải trả người bán ngắn hạn|Số dư Có chi tiết từng người bán, còn phải trả từ 12 tháng trở xuống
B01|331|Phải trả người bán dài hạn|Số dư Có chi tiết từng người bán, còn phải trả trên 12 tháng
B01|132|Trả trước cho người bán ngắn hạn|Số dư Nợ chi tiết từng người bán, từ 12 tháng trở xuống
B01|212|Trả trước cho người bán dài hạn|Số dư Nợ chi tiết từng người bán, trên 12 tháng
#c
Hóa đơn mua hàng, hóa đơn dịch vụ
Hợp đồng, đơn đặt hàng, biên bản nghiệm thu, thanh lý
Phiếu nhập kho (01-VT)
Phiếu chi (02-TT), ủy nhiệm chi, giấy báo Nợ
Giấy đề nghị thanh toán (05-TT)
Biên bản đối chiếu, bù trừ công nợ
#m
Nợ thêm ghi Có, trả tiền hoặc ứng trước ghi Nợ.
Lưỡng tính như 131 nhưng ngược chiều: dư Có là mình còn nợ, dư Nợ là mình trả trước.
Không bù trừ người bán này với người bán kia khi lên báo cáo.
Được chiết khấu thanh toán (trả sớm) ghi 515; chiết khấu thương mại thì giảm giá hàng mua.
@332
#g
Cổ tức, lợi nhuận phải trả cho cổ đông, thành viên góp vốn.
#s
?|từng cổ đông, thành viên góp vốn
#n
a|Nội dung phản ánh|Phản ánh cổ tức, lợi nhuận phải trả (bằng tiền, tài sản phi tiền tệ) và tình hình thanh toán bằng tiền cho cổ đông, thành viên góp vốn.
b|Thời điểm ghi nhận|Ghi nhận tại thời điểm doanh nghiệp không có quyền từ chối nghĩa vụ chi trả theo pháp luật:
- Doanh nghiệp chịu điều chỉnh của pháp luật chứng khoán: theo pháp luật về chứng khoán.
- Doanh nghiệp còn lại: theo Luật Doanh nghiệp và Điều lệ.
#v
23|10, 11|Cổ tức công bố sau ngày kết thúc năm thì không ghi là nợ phải trả của năm đó.|Tháng 3 mới công bố cổ tức cho năm trước thì ngày 31/12 chưa ghi Có 332, chỉ thuyết minh.
24|11, 22|Cổ tức, lợi nhuận đã trả là luồng tiền hoạt động tài chính.|Số tiền chi trả ghi Nợ 332 lên phần hoạt động tài chính.
21|61|Phải thuyết minh cổ tức trên mỗi cổ phần đã đề nghị hoặc công bố.|Công ty cổ phần cần theo dõi số đã công bố theo từng loại cổ phần.
#e
*Cổ tức công bố sau ngày cuối năm|Tháng 4 công ty có nghĩa vụ chi trả 200 triệu cổ tức của năm trước cho cổ đông cá nhân, thuế TNCN 5%.
421:200>332:200|Ghi vào tháng 4, không ghi lùi về ngày 31/12.
332:200>112:190,3335:10|Chi trả và giữ lại thuế.
=Báo cáo ngày 31/12 không có khoản nợ này, chỉ thuyết minh nếu công bố trước ngày phát hành báo cáo.
#b
B01|313|Phải trả cổ tức, lợi nhuận|Số dư Có TK 332
#c
Nghị quyết Đại hội đồng cổ đông, Hội đồng thành viên về chia lợi nhuận
Thông báo chi trả cổ tức, danh sách cổ đông chốt quyền
Ủy nhiệm chi, phiếu chi (02-TT)
Chứng từ khấu trừ thuế TNCN từ đầu tư vốn
#m
Chốt chia ghi Có 332 (Nợ 421), trả tiền ghi Nợ 332.
Tài khoản mới của Thông tư 99, trước đây theo dõi ở 3388.
Chưa có nghị quyết, chưa chốt quyền thì chưa ghi.
Trả cho cá nhân nhớ khấu trừ thuế TNCN (3335) trước khi chuyển tiền.
@333
#g
Thuế, phí, lệ phí còn phải nộp Nhà nước.
#s
3331|Phản ánh số thuế GTGT đầu ra, số thuế GTGT của hàng nhập khẩu phải nộp, số thuế GTGT đã được khấu trừ, số thuế GTGT đã nộp và còn phải nộp vào Ngân sách Nhà nước.
33311|Dùng để phản ánh số thuế GTGT đầu ra, số thuế GTGT đầu vào đã khấu trừ, số thuế GTGT của hàng bán bị trả lại, bị giảm giá, số thuế GTGT phải nộp, đã nộp, còn phải nộp của sản phẩm, hàng hóa, dịch vụ tiêu thụ trong kỳ.|Bán hàng 100 triệu, thuế GTGT 10 triệu, chưa thu tiền.|131:110>511:100,33311:10
33312|Dùng để phản ánh số thuế GTGT của hàng nhập khẩu phải nộp, đã nộp, còn phải nộp vào Ngân sách Nhà nước.|Nhập khẩu hàng, thuế GTGT khâu nhập khẩu 55 triệu, được khấu trừ.|1331:55>33312:55
3332|Phản ánh số thuế tiêu thụ đặc biệt phải nộp, đã nộp và còn phải nộp vào Ngân sách Nhà nước.|Bán bia, giá chưa có thuế 100 triệu, thuế tiêu thụ đặc biệt 65 triệu, thuế GTGT 16,5 triệu.|131:181.5>511:100,3332:65,33311:16.5
3333|Phản ánh số thuế xuất khẩu, thuế nhập khẩu phải nộp, đã nộp và còn phải nộp vào Ngân sách Nhà nước.|Thuế nhập khẩu lô hàng hóa 50 triệu.|156:50>3333:50
3334|Phản ánh số thuế thu nhập doanh nghiệp phải nộp, đã nộp và còn phải nộp, bao gồm cả chi phí thuế thu nhập doanh nghiệp bổ sung theo quy định về thuế tối thiểu toàn cầu phải nộp, đã nộp và còn phải nộp vào NSNN.|Thuế TNDN phải nộp của năm 100 triệu.|82111:100>3334:100
3335|Phản ánh số thuế thu nhập cá nhân phải nộp, đã nộp và còn phải nộp vào Ngân sách Nhà nước.|Giữ lại 3 triệu thuế TNCN từ lương nhân viên.|334:3>3335:3
3336|Phản ánh số thuế tài nguyên phải nộp, đã nộp và còn phải nộp vào Ngân sách Nhà nước.|Thuế tài nguyên phải nộp 4 triệu.|6275:4>3336:4
3337|Phản ánh số thuế nhà đất, tiền thuê đất phải nộp, đã nộp và còn phải nộp vào Ngân sách Nhà nước.|Tiền thuê đất của văn phòng 12 triệu.|6425:12>3337:12
3338|Phản ánh số phải nộp, đã nộp và còn phải nộp về thuế bảo vệ môi trường và các loại thuế khác, như: Thuế nộp thay cho các tổ chức, cá nhân nước ngoài có hoạt động kinh doanh tại Việt Nam...
33381|Phản ánh số thuế bảo vệ môi trường phải nộp, đã nộp và còn phải nộp vào Ngân sách Nhà nước.|Bán hàng chịu thuế bảo vệ môi trường: giá chưa có thuế 100 triệu, thuế bảo vệ môi trường 5 triệu, thuế GTGT 10,5 triệu.|131:115.5>511:100,33381:5,33311:10.5
33382|Phản ánh số phải nộp, đã nộp, còn phải nộp các loại thuế khác. Doanh nghiệp được chủ động mở các TK cấp 4 chi tiết cho từng loại thuế phù hợp với yêu cầu quản lý.|Xác định một loại thuế khác phải nộp 2 triệu, tính vào chi phí quản lý.|6425:2>33382:2
3339|Phản ánh số phải nộp, đã nộp và còn phải nộp về các khoản phí, lệ phí, các khoản phải nộp khác cho Nhà nước ngoài các khoản đã ghi vào các tài khoản từ 3331 đến 3338. Tài khoản này còn phản ánh các khoản Nhà nước trợ cấp cho doanh nghiệp (nếu có) như các khoản trợ cấp, trợ giá.|Lệ phí trước bạ xe ô tô 60 triệu, cộng vào nguyên giá.|211:60>3339:60
#n
a|Nội dung phản ánh|Phản ánh thuế, phí, lệ phí và khoản khác phải nộp, đã nộp, còn phải nộp ngân sách nhà nước.
b|Tự tính, tự khai|Doanh nghiệp chủ động tính, xác định, kê khai theo luật; ghi sổ kịp thời số phải nộp, đã nộp, được khấu trừ, được hoàn.
c|Thuế gián thu không vào doanh thu|Thuế gián thu (GTGT, TTĐB, xuất khẩu, bảo vệ môi trường...) là khoản thu hộ nên không nằm trong doanh thu gộp trên báo cáo. Được chọn một trong hai cách ghi sổ:
- Tách riêng thuế ngay khi ghi doanh thu: doanh thu trên sổ không gồm thuế, khớp với báo cáo.
- Ghi doanh thu gồm thuế rồi định kỳ ghi giảm doanh thu: số trên sổ khác số trên báo cáo.
- Cách nào thì doanh thu và khoản giảm trừ doanh thu trên báo cáo cũng không gồm thuế gián thu.
d|Thuế được hoàn, được giảm|Thuế được hoàn, được giảm phải phân biệt:
- Đã nộp ở khâu mua: ghi giảm giá trị hàng mua, giá vốn hoặc chi phí khác. Riêng thuế GTGT đầu vào ghi giảm TK 133.
- Đã nộp khi nhập khẩu hàng không thuộc sở hữu (nhận gia công), tái xuất được hoàn: ghi giảm phải thu khác.
- Phải nộp khi bán hàng, sau được giảm, hoàn: ghi vào thu nhập khác.
đ|Ủy thác xuất nhập khẩu|Ủy thác xuất nhập khẩu:
- Nghĩa vụ thuế là của bên giao ủy thác; bên nhận là người cung cấp dịch vụ, nộp thuế hộ.
- TK 333 chỉ dùng ở bên giao. Bên nhận ghi thuế phải nộp hộ vào TK 3388 và khoản phải thu lại vào TK 138.
- Bên nhận bàn giao hồ sơ, thông báo thuế để bên giao ghi tăng TK 333; chứng từ nộp tiền của bên nhận là căn cứ để bên giao ghi giảm.
e|Thuế tối thiểu toàn cầu|Thuế TNDN bổ sung theo thuế tối thiểu toàn cầu: phải thuyết minh kỳ phát sinh nghĩa vụ, kỳ kê khai, tiêu thức phân bổ giữa các đơn vị hợp thành, số ước tính, chênh lệch với số kê khai thực tế. Đơn vị chịu trách nhiệm kê khai còn thuyết minh rõ nghĩa vụ của mình và của đơn vị khác.
g|Sổ chi tiết từng loại thuế|Mở sổ chi tiết từng khoản thuế, phí, lệ phí: phải nộp, đã nộp, còn phải nộp.
#v
14|4|Khoản thu hộ bên thứ ba không phải là doanh thu.|Thuế GTGT, TTĐB, xuất khẩu thu của khách là thu hộ Nhà nước: ghi Có 333, không để trong 511.
17|8|Thuế TNDN chưa nộp là nợ phải trả, nộp thừa là tài sản.|Dư Có 3334 lên nợ phải trả. Nộp thừa, dư Nợ thì lên phần tài sản.
17|50|Chỉ bù trừ thuế thu nhập hiện hành khi có quyền hợp pháp và dự định thanh toán theo số thuần.|Không tự trừ khoản nộp thừa với khoản còn nợ khi lập báo cáo.
#e
*Thuế thu hộ và thuế nộp thừa|Bán lẻ thu 110 triệu, giá đã gồm thuế GTGT 10%. Trong năm tạm nộp thuế TNDN 120 triệu, cuối năm xác định phải nộp 100 triệu.
111:110>511:100,3331:10|10 triệu là thu hộ Nhà nước, không phải doanh thu.
3334:120>112:120|Các lần tạm nộp.
8211:100>3334:100|Số phải nộp của cả năm.
=TK 3334 dư Nợ 20 triệu, trình bày ở phần tài sản, không trừ vào khoản nợ thuế khác.
#b
B01|314|Thuế và các khoản phải nộp Nhà nước ngắn hạn|Số dư Có chi tiết TK 333, phải nộp trong 12 tháng
B01|333|Thuế và các khoản phải nộp Nhà nước dài hạn|Số dư Có chi tiết TK 333, ví dụ thuế TNDN bổ sung theo thuế tối thiểu toàn cầu
B01|163|Thuế và các khoản khác phải thu Nhà nước|Số dư Nợ chi tiết TK 333 (nộp thừa)
#c
Tờ khai thuế từng loại, tờ khai quyết toán
Giấy nộp tiền vào ngân sách nhà nước, giấy báo Nợ
Hóa đơn GTGT đầu ra
Tờ khai hải quan, thông báo nộp thuế
Thông báo, quyết định của cơ quan thuế (truy thu, hoàn, giảm)
#m
Phải nộp ghi Có, đã nộp hoặc được khấu trừ ghi Nợ.
Dư Có là còn nợ thuế, dư Nợ là nộp thừa. Lên báo cáo phải tách từng loại thuế, không bù trừ.
Đối chiếu số dư từng tiểu khoản với tờ khai và với số trên tài khoản thuế điện tử.
Tiền phạt thuế và tiền chậm nộp ghi Nợ 811, không gộp vào chi phí thuế.
@334
#g
Lương, thưởng và khoản khác còn phải trả người lao động.
#s
?|nhân viên trong danh sách lao động và người lao động khác
~3341|Phải trả công nhân viên|Phản ánh tiền lương, thưởng và các khoản khác phải trả cho nhân viên của doanh nghiệp.|Lương thuộc tháng nào ghi tháng đó, dù trả sau. Các khoản trừ vào lương ghi bên Nợ.|Lương bộ phận quản lý 50 triệu.|6421:50>3341:50|Trừ bảo hiểm phần người lao động chịu 10,5%: 5,25 triệu.|3341:5.25>3383:4,3384:0.75,3386:0.5|Chuyển khoản phần còn lại 44,75 triệu.|3341:44.75>1121:44.75
~3348|Phải trả người lao động khác|Phản ánh tiền công phải trả cho người ngoài danh sách nhân viên, như lao động thời vụ, thuê khoán.|Cần có hợp đồng hoặc bảng thanh toán tiền thuê ngoài, và xem có phải khấu trừ thuế TNCN không.|Thuê bốc vác thời vụ cho phân xưởng 1,5 triệu.|6271:1.5>3348:1.5|Trả bằng tiền mặt.|3348:1.5>1111:1.5
#n
|Nội dung phản ánh|Phản ánh các khoản phải trả và tình hình thanh toán cho người lao động về tiền lương, tiền công, tiền thưởng, bảo hiểm xã hội trả theo lương và các khoản khác thuộc thu nhập của người lao động.
#v
01|3, 6|Ghi sổ theo lúc phát sinh, chi phí phù hợp với doanh thu của kỳ.|Lương tháng 12 trả vào tháng 1 vẫn phải ghi Có 334 trong tháng 12.
02|7, 11|Nhân công trực tiếp vào giá gốc sản phẩm. Lương bán hàng, quản lý thì không.|Quyết định bên Nợ khi ghi Có 334: 622, 627 vào giá thành; 641, 642 vào chi phí trong kỳ.
!|Việt Nam chưa có chuẩn mực riêng về phúc lợi cho người lao động.
#e
*Lương tháng 12 trả vào tháng 1|Lương tháng 12: công nhân sản xuất 100, bán hàng 30, quản lý 50 triệu.
622:100,641:30,642:50>334:180|Ghi trong tháng 12, dù ngày 5/1 mới trả.
334:180>112:180|Tháng 1 trả lương, chưa xét các khoản trừ vào lương.
=100 triệu đi vào giá thành sản phẩm, chỉ thành chi phí khi bán hàng. 80 triệu còn lại là chi phí ngay trong tháng 12.
#b
B01|315|Phải trả người lao động|Số dư Có chi tiết TK 334
B01|135, 215|Phải thu ngắn hạn khác, dài hạn khác|Số dư Nợ chi tiết TK 334 (trả quá số phải trả)
#c
Bảng thanh toán tiền lương (01-LĐTL)
Bảng thanh toán tiền thưởng (02-LĐTL)
Bảng thanh toán tiền làm thêm giờ (03-LĐTL)
Bảng thanh toán tiền thuê ngoài (04-LĐTL)
Hợp đồng giao khoán (05-LĐTL), biên bản nghiệm thu (06-LĐTL)
Bảng phân bổ tiền lương và các khoản trích theo lương (08-LĐTL)
Bảng chấm công, hợp đồng lao động, quy chế lương
Phiếu chi (02-TT), ủy nhiệm chi trả lương
#m
Tính lương ghi Có, trả lương và các khoản trừ vào lương ghi Nợ.
Thực lĩnh = tổng lương - bảo hiểm người lao động đóng (338) - thuế TNCN (3335) - tạm ứng (141).
Trả hết lương thì số dư bằng 0; còn dư Có đúng bằng lương tháng chưa trả.
Đối chiếu số phát sinh Có với tổng cộng trên bảng lương.
@335
#g
Chi phí đã phát sinh trong kỳ nhưng chưa có hóa đơn hoặc chưa trả.
#s
?|từng khoản trích trước: lãi vay, tiền điện, chi phí khác
#n
a|Nội dung phản ánh|Phản ánh khoản phải trả cho hàng hóa, dịch vụ đã nhận hoặc đã cung cấp cho người mua trong kỳ nhưng chưa chi trả do chưa đủ chứng từ, hồ sơ, được ghi vào chi phí kỳ báo cáo. Gồm cả lương nghỉ phép phải trả và chi phí phải trích trước:
- Chi phí trong thời gian ngừng sản xuất theo mùa, vụ có kế hoạch.
- Lãi vay trả sau, lãi trái phiếu trả khi đáo hạn.
b|Khác với dự phòng phải trả|Phân biệt chi phí phải trả (TK 335) với dự phòng phải trả (TK 352):
- Thời gian: 335 chắc chắn về thời gian thanh toán; 352 thường chưa xác định được.
- Số tiền: 335 xác định chắc chắn số phải trả; 352 ước tính được nhưng có thể chưa chắc chắn.
- Trình bày: 352 tách biệt với phải trả thương mại và phải trả khác; 335 là một phần của các khoản đó.
c|Khoản không ghi vào TK 335|Không ghi vào TK 335 mà ghi là dự phòng phải trả: bảo hành sản phẩm, hàng hóa, công trình; tái cơ cấu doanh nghiệp; dự phòng khác quy định ở TK 352.
d|Trích trước phải có căn cứ|Trích trước phải tính chặt chẽ (lập dự toán, được duyệt), có bằng chứng hợp lý, tin cậy, sát với chi phí thực tế. Nghiêm cấm trích trước nội dung không được tính vào chi phí sản xuất, kinh doanh.
đ|Quyết toán số trích trước|Phải quyết toán số trích trước với chi phí thực tế; chênh lệch điều chỉnh tăng, giảm chi phí của bộ phận liên quan.
e|Vốn hóa chi phí đi vay|Vốn hóa chi phí đi vay theo Chuẩn mực số 16. Nhà thầu không vốn hóa lãi vay khi vay để thi công công trình, tài sản cho khách hàng, kể cả khoản vay riêng.
g|Giải trình số chưa dùng|Khoản trích trước chưa sử dụng cuối năm phải giải trình trong thuyết minh báo cáo tài chính.
#v
01|3, 6|Ghi sổ theo lúc phát sinh, chi phí phù hợp với doanh thu.|Đã dùng dịch vụ trong tháng mà chưa có hóa đơn thì vẫn trích Có 335.
18|8|Khoản phải trả gần như chắc chắn về giá trị và thời gian, dự phòng thì chưa chắc chắn.|Chắc chắn phải trả thì ghi 335. Còn phải ước tính nhiều (bảo hành, tái cơ cấu) thì ghi 352.
16|6, 7|Lãi vay ghi vào chi phí khi phát sinh, trừ phần được vốn hóa.|Lãi trả sau phải trích từng kỳ: Có 335, Nợ 635 hoặc Nợ 241 nếu được vốn hóa.
17|15|Khoản trích trước mà thuế chỉ trừ khi thực chi làm phát sinh chênh lệch tạm thời được khấu trừ.|Cuối năm còn dư 335 loại này thì xét ghi TK 243.
#e
*Tiền điện tháng 12 chưa có hóa đơn|Tháng 12 đã dùng điện, ước tính 6 triệu. Tháng 1 nhận hóa đơn 6,3 triệu, thuế GTGT 0,63 triệu.
642:6>335:6|Tháng 12: trích trước theo số điện đã dùng.
335:6,642:0.3,133:0.63>331:6.93|Tháng 1: có hóa đơn, ghi thêm phần chênh lệch nhỏ.
=Không trích thì lãi tháng 12 cao hơn thực tế 6 triệu.
#b
B01|316|Chi phí phải trả ngắn hạn|Số dư Có chi tiết TK 335, thanh toán trong 12 tháng
B01|334|Chi phí phải trả dài hạn|Số dư Có chi tiết TK 335, thanh toán sau 12 tháng
#c
Dự toán chi phí trích trước được duyệt
Bảng tính trích trước (lãi vay, lương nghỉ phép, chi phí ngừng sản xuất)
Hợp đồng vay, hợp đồng dịch vụ, biên bản nghiệm thu khi chưa có hóa đơn
Hóa đơn, chứng từ chi thực tế khi quyết toán
#m
Tính trước, chi sau: trích ghi Có, chi thực tế ghi Nợ.
Chắc chắn thì 335, còn ước lượng thì 352.
Ngược chiều với 242: 335 chưa đủ hồ sơ, chưa trả mà đã tính chi phí; 242 đã phát sinh mà tính dần.
Cuối năm rà từng khoản: có hóa đơn rồi phải chuyển sang 331, không cần nữa thì hoàn lại chi phí.
@336
#g
Khoản phải trả giữa doanh nghiệp với đơn vị trực thuộc, hoặc giữa các đơn vị trực thuộc.
#s
3361|Tài khoản này chỉ mở ở đơn vị cấp dưới để phản ánh số vốn kinh doanh được doanh nghiệp cấp trên giao. Tài khoản này không phản ánh số vốn của các công ty con hoặc đơn vị có bản chất là công ty con nhận góp từ công ty mẹ.|Chi nhánh nhận 500 triệu vốn do công ty cấp.|112:500>3361:500
3362|Tài khoản này chỉ mở ở ban quản lý dự án trực thuộc doanh nghiệp là Chủ đầu tư, dùng để phản ánh khoản chênh lệch tỷ giá phát sinh phải trả doanh nghiệp.|Ban quản lý dự án chuyển khoản lãi tỷ giá 6 triệu lên chủ đầu tư.|515:6>3362:6
3363|Tài khoản này chỉ mở ở ban quản lý dự án trực thuộc doanh nghiệp là Chủ đầu tư, dùng để phản ánh khoản chi phí đi vay được vốn hóa phát sinh phải chuyển cho doanh nghiệp.|Ban quản lý dự án nhận 40 triệu lãi vay được vốn hóa do chủ đầu tư chuyển sang.|2412:40>3363:40
3368|Phản ánh tất cả các khoản phải trả khác giữa các đơn vị trực thuộc trong cùng một doanh nghiệp.|Chi nhánh được công ty trả hộ tiền điện 20 triệu, thuế GTGT 2 triệu.|6427:20,1331:2>3368:22
#n
a|Nội dung phản ánh|Phản ánh tình hình thanh toán các khoản phải trả giữa doanh nghiệp với đơn vị trực thuộc và giữa các đơn vị trực thuộc với nhau.
b|Không dùng cho công ty mẹ, con|Không ghi giao dịch giữa công ty mẹ với công ty con và giữa các công ty con.
c|Các khoản phải trả nội bộ|Gồm phải trả về vốn kinh doanh; khoản đơn vị trực thuộc phải nộp doanh nghiệp, phải trả đơn vị trực thuộc khác; khoản doanh nghiệp phải cấp cho đơn vị trực thuộc. Phát sinh từ nhận tài sản, vốn, vãng lai, chi hộ, trả hộ, lãi vay, chênh lệch tỷ giá...
d|Vốn cấp cho đơn vị trực thuộc|Doanh nghiệp quyết định đơn vị trực thuộc ghi vốn được cấp vào TK 3361 hoặc TK 411, theo phân cấp quản lý và đặc điểm hoạt động.
đ|Chi tiết từng đơn vị|Hạch toán chi tiết theo từng đơn vị và từng khoản phải trả, phải nộp.
e|Đối chiếu, bù trừ|Cuối kỳ kiểm tra, đối chiếu TK 136 và TK 336 theo từng nội dung, lập biên bản bù trừ theo từng đơn vị làm căn cứ bù trừ trên hai tài khoản. Có chênh lệch phải tìm nguyên nhân, điều chỉnh kịp thời.
#v
01|10, 12|Số liệu phải khách quan, đủ bằng chứng và không bỏ sót.|Mỗi dòng ghi 336 phải có một dòng 136 ở đơn vị kia với cùng số tiền, cùng kỳ.
!|Không có chuẩn mực riêng. VAS 25 về hợp nhất chỉ dùng giữa công ty mẹ và công ty con, không dùng cho TK 336.
#e
*Chi nhánh được công ty trả hộ|Công ty trả hộ chi nhánh tiền điện 20 triệu, thuế GTGT 2 triệu. Sổ của chi nhánh ghi:
642:20,133:2>3368:22|Chi phí thuộc chi nhánh, dù tiền do công ty trả.
3368:22>112:22|Chuyển trả công ty.
=Sổ công ty phải có 1368 dư Nợ 22 triệu trong cùng kỳ. Khi lập báo cáo chung hai số này bù trừ hết.
#b
B01|335|Phải trả nội bộ về vốn kinh doanh|Số dư Có TK 3361 (chỉ trên báo cáo của đơn vị trực thuộc)
B01|317|Phải trả nội bộ ngắn hạn|Số dư Có chi tiết TK 3362, 3363, 3368 thanh toán từ 12 tháng trở xuống
B01|336|Phải trả nội bộ dài hạn|Số dư Có chi tiết TK 3362, 3363, 3368 thanh toán trên 12 tháng
#c
Quyết định cấp vốn, điều chuyển tài sản
Biên bản giao nhận vốn, tài sản
Chứng từ chi hộ, trả hộ
Phiếu thu (01-TT), phiếu chi (02-TT), giấy báo Nợ, báo Có
Biên bản đối chiếu, bù trừ công nợ nội bộ
#m
Nhận vốn, nợ thêm ghi Có; trả, nộp ghi Nợ.
Gương soi của TK 136: 336 ở chi nhánh = 136 ở trụ sở chính.
Trên báo cáo tổng hợp toàn doanh nghiệp, hai bên triệt tiêu nhau.
Công ty mẹ và công ty con thì dùng 131, 331, 138, 338, không dùng tài khoản nội bộ.
@337
#g
Chênh lệch giữa tiền khách trả theo tiến độ và doanh thu xây dựng đã ghi.
#s
?|từng hợp đồng xây dựng
#n
a|Nội dung phản ánh|Phản ánh số tiền khách hàng phải trả theo tiến độ kế hoạch và số phải thu theo doanh thu tương ứng phần công việc đã hoàn thành do nhà thầu tự xác định của hợp đồng xây dựng dở dang.
b|Chỉ khi trả theo tiến độ kế hoạch|Chỉ áp dụng khi hợp đồng quy định thanh toán theo tiến độ kế hoạch, không áp dụng khi thanh toán theo giá trị khối lượng thực hiện được khách hàng xác nhận.
c|Căn cứ ghi sổ|Căn cứ ghi sổ:
- Bên Nợ: chứng từ xác định doanh thu phần việc đã hoàn thành do nhà thầu tự lập (không phải hóa đơn), không chờ khách xác nhận. Nhà thầu phải chọn phương pháp xác định phần hoàn thành và giao bộ phận chịu trách nhiệm.
- Bên Có: hóa đơn lập theo tiến độ thanh toán trong hợp đồng. Hóa đơn là căn cứ ghi số phải thu, không phải căn cứ ghi doanh thu.
d|Chi tiết từng hợp đồng|Theo dõi chi tiết theo từng hợp đồng xây dựng.
#v
15|22|Thanh toán theo tiến độ kế hoạch: doanh thu ghi theo phần việc nhà thầu tự xác định, không phụ thuộc hóa đơn.|Ghi doanh thu: Nợ 337, Có 511. Lập hóa đơn theo tiến độ: Nợ 131, Có 337.
15|40, 41|Doanh thu lũy kế lớn hơn tiền theo hóa đơn là phải thu, nhỏ hơn là phải trả.|Dư Nợ 337 lên tài sản, dư Có 337 lên nợ phải trả, xét riêng từng hợp đồng.
15|30|Phần việc hoàn thành xác định bằng tỷ lệ chi phí, đánh giá khối lượng hoặc cách phù hợp khác.|Cách chọn quyết định số ghi Nợ 337 mỗi kỳ.
#e
*Hợp đồng thanh toán theo tiến độ|Hợp đồng 3.000 triệu. Cuối năm nhà thầu xác định đã làm xong 40%. Hóa đơn theo tiến độ đã lập 1.000 triệu, thuế GTGT 100 triệu.
337:1200>511:1200|Doanh thu 3.000 x 40%, không theo hóa đơn.
131:1100>337:1000,3331:100|Hóa đơn lập theo tiến độ ghi trong hợp đồng.
=TK 337 dư Nợ 200 triệu: làm nhiều hơn số đã lập hóa đơn, trình bày ở phần tài sản.
#b
B01|134|Phải thu theo tiến độ hợp đồng xây dựng|Số dư Nợ chi tiết TK 337: doanh thu lũy kế lớn hơn số tiền theo tiến độ
B01|318|Phải trả theo tiến độ hợp đồng xây dựng|Số dư Có chi tiết TK 337: số tiền theo tiến độ lớn hơn doanh thu lũy kế
#c
Hợp đồng xây dựng có tiến độ thanh toán
Bảng xác định phần công việc đã hoàn thành, chứng từ doanh thu do nhà thầu lập
Hóa đơn theo tiến độ kế hoạch
Biên bản nghiệm thu công trình khi hoàn thành
#m
Làm được việc ghi Nợ 337 / Có 511; xuất hóa đơn theo tiến độ ghi Nợ 131 / Có 337.
Dư Nợ: làm nhiều hơn tiền đã đòi. Dư Có: đòi tiền nhiều hơn việc đã làm.
Xong hợp đồng thì số dư của hợp đồng đó phải bằng 0.
Hợp đồng thanh toán theo khối lượng được khách xác nhận thì không dùng tài khoản này.
@338
#g
Các khoản phải trả khác: bảo hiểm, tài sản thừa, doanh thu nhận trước.
#s
3381|Phản ánh giá trị tài sản thừa chưa xác định rõ nguyên nhân, còn chờ quyết định xử lý của cấp có thẩm quyền. Trường hợp giá trị tài sản thừa đã xác định được nguyên nhân và có biên bản xử lý thì được ghi ngay vào các tài khoản liên quan, không hạch toán qua tài khoản 338 (3381).|Kiểm kê thừa hàng hóa 5 triệu, chưa rõ nguyên nhân.|156:5>3381:5
3382|Phản ánh tình hình trích và thanh toán kinh phí công đoàn ở đơn vị.|Trích kinh phí công đoàn 2 triệu, tính vào chi phí quản lý.|6421:2>3382:2
3383|Phản ánh tình hình trích và thanh toán bảo hiểm xã hội ở đơn vị.|Trích bảo hiểm xã hội: doanh nghiệp chịu 17,5 triệu, trừ lương 8 triệu.|6421:17.5,334:8>3383:25.5
3384|Phản ánh tình hình trích và thanh toán bảo hiểm y tế ở đơn vị.|Trích bảo hiểm y tế: doanh nghiệp chịu 3 triệu, trừ lương 1,5 triệu.|6421:3,334:1.5>3384:4.5
3386|Phản ánh tình hình trích và thanh toán bảo hiểm thất nghiệp ở đơn vị.|Trích bảo hiểm thất nghiệp: doanh nghiệp chịu 1 triệu, trừ lương 1 triệu.|6421:1,334:1>3386:2
3387|Phản ánh số hiện có và tình hình tăng, giảm doanh thu chờ phân bổ của doanh nghiệp trong kỳ kế toán. Doanh thu chờ phân bổ gồm các khoản doanh thu nhận trước như: Số tiền của khách hàng đã trả trước cho một hoặc nhiều kỳ kế toán về cho thuê tài sản; Các khoản doanh thu chờ phân bổ khác như: Khoản doanh thu tương ứng với giá trị hàng hóa, dịch vụ hoặc số phải chiết khấu giảm giá cho khách hàng trong chương trình khách hàng truyền thống,... Không hạch toán vào tài khoản này các khoản: Tiền nhận trước của người mua mà doanh nghiệp chưa cung cấp sản phẩm, hàng hóa, dịch vụ; Doanh thu chưa thu được tiền của hoạt động cho thuê tài sản, cung cấp dịch vụ nhiều kỳ (doanh thu nhận trước chỉ được ghi nhận khi đã thực thu được tiền, không được ghi đối ứng TK 3387 với TK 131).|Khách trả trước 12 tháng tiền thuê nhà 120 triệu, thuế GTGT 12 triệu.|112:132>3387:120,33311:12
3388|Phản ánh các khoản phải trả khác của đơn vị ngoài nội dung các khoản phải trả đã phản ánh trên các tài khoản khác từ TK 3381 đến TK 3387.|Thu hộ đơn vị khác 8 triệu, chưa chuyển trả.|112:8>3388:8
#n
a|Nội dung phản ánh|Phản ánh các khoản phải trả, phải nộp ngoài nội dung các TK từ 331 đến 337; doanh thu nhận trước về dịch vụ cung cấp cho khách hàng; chênh lệch giá trong bán và thuê lại tài sản (thuê tài chính hoặc thuê hoạt động).
b|Các khoản phải trả khác|Nội dung:
- Tài sản thừa chưa rõ nguyên nhân, chờ xử lý; tài sản thừa phải trả cho cá nhân, tập thể theo biên bản xử lý.
- Trích và thanh toán BHXH, BHYT, BHTN, kinh phí công đoàn.
- Khấu trừ lương theo quyết định của tòa án.
- Vật tư, hàng hóa mượn tạm thời.
- Nhận vốn góp hợp đồng hợp tác kinh doanh (BCC) không hình thành pháp nhân mới.
- Khoản thu hộ phải trả lại; tiền bên nhận ủy thác nhận từ bên giao để nộp thuế xuất, nhập khẩu, thuế GTGT hàng nhập khẩu và thanh toán hộ.
- Tiền thu trước nhiều kỳ về cho thuê tài sản, cơ sở hạ tầng; doanh thu, thu nhập chưa thực hiện.
- Chênh lệch giá bán cao hơn giá trị còn lại của TSCĐ bán và thuê lại là thuê tài chính, hoặc cao hơn giá trị hợp lý nếu là thuê hoạt động.
- Tài sản được tài trợ, biếu, tặng có kèm điều kiện.
- Phải trả khác: mua bảo hiểm hưu trí tự nguyện, bảo hiểm nhân thọ, hỗ trợ khác ngoài lương cho người lao động...
#v
14|15, 17|Tiền nhận trước là nợ phải trả. Dịch vụ nhiều kỳ ghi doanh thu theo phần đã hoàn thành.|Tiền cho thuê tài sản thu trước nhiều kỳ ghi Có 3387, mỗi kỳ chuyển dần sang 511. Tiền người mua ứng trước khi chưa giao hàng, chưa làm dịch vụ thì ghi Có 131.
06|26|Doanh thu cho thuê hoạt động ghi theo đường thẳng suốt thời hạn thuê.|Khách trả tiền thuê 1 năm thì chia đều từ 3387 sang 511 cho 12 tháng.
06|33, 34|Bán và thuê lại: phần chênh lệch chưa thực hiện phải phân bổ dần.|Bán rồi thuê lại tài chính mà giá bán cao hơn giá trị còn lại thì phần cao hơn ghi 3387, không ghi ngay vào 711.
#e
*Khách trả trước tiền thuê nhà|Khách trả trước 12 tháng tiền thuê 120 triệu, thuế GTGT 12 triệu.
112:132>3387:120,3331:12|Mới nhận tiền, dịch vụ cho thuê chưa cung cấp.
3387:10>511:10|Mỗi tháng ghi 120 : 12 = 10 triệu.
=Nhận tiền vào tháng 10 thì năm nay có 30 triệu doanh thu, còn 90 triệu là nợ phải trả.
#b
B01|320|Phải trả ngắn hạn khác|Số dư Có chi tiết TK 338 (trừ 3387), thanh toán từ 12 tháng trở xuống
B01|338|Phải trả dài hạn khác|Số dư Có chi tiết TK 338 (trừ 3387), thanh toán trên 12 tháng
B01|319, 337|Doanh thu chờ phân bổ ngắn hạn, dài hạn|Số dư Có chi tiết TK 3387
B01|135, 215|Phải thu ngắn hạn khác, dài hạn khác|Số dư Nợ chi tiết TK 338 (nộp thừa, chi vượt)
#c
Bảng kê trích nộp các khoản theo lương (07-LĐTL)
Bảng phân bổ tiền lương và các khoản trích theo lương (08-LĐTL)
Thông báo đóng bảo hiểm của cơ quan BHXH, ủy nhiệm chi
Biên bản kiểm kê quỹ (08a-TT), vật tư (05-VT), biên bản xử lý tài sản thừa
Hợp đồng cho thuê thu tiền trước, bảng phân bổ doanh thu
Hợp đồng BCC, chứng từ thu hộ, chi hộ
#m
Phải trả thêm ghi Có, đã trả hoặc đã nộp ghi Nợ.
Cặp đôi: thừa chờ xử lý là 3381, thiếu chờ xử lý là 1381.
Thu tiền trước nhiều kỳ là 3387, chưa phải doanh thu, mỗi kỳ chuyển dần sang 511 hoặc 515.
Đối chiếu số dư các tiểu khoản bảo hiểm với thông báo hằng tháng của cơ quan BHXH.
@341
#g
Tiền vay và nợ thuê tài chính còn phải trả.
#s
3411|Tài khoản này phản ánh giá trị các khoản tiền đi vay, mượn bằng tiền và tình hình thanh toán các khoản tiền vay, mượn của doanh nghiệp (tài khoản này không phản ánh các khoản vay dưới hình thức phát hành trái phiếu).|Vay ngân hàng 500 triệu, tiền về tài khoản.|112:500>3411:500
3412|Tài khoản này phản ánh giá trị khoản nợ thuê tài chính và tình hình thanh toán nợ thuê tài chính của doanh nghiệp.|Nhận dây chuyền thuê tài chính trị giá 960 triệu.|212:960>3412:960
#n
a|Nội dung phản ánh|Phản ánh tiền vay mượn, nợ thuê tài chính và tình hình thanh toán. Không gồm vay bằng phát hành trái phiếu hoặc cổ phiếu ưu đãi được phân loại là nợ phải trả.
b|Kỳ hạn trả nợ|Theo dõi chi tiết kỳ hạn phải trả. Trả nợ trên 12 tháng trình bày dài hạn; từ 12 tháng trở xuống, hoặc không có quyền từ chối nghĩa vụ chi trả trong 12 tháng, trình bày ngắn hạn.
c|Chi phí của khoản vay|Chi phí trực tiếp của khoản vay ngoài lãi (thẩm định, kiểm toán, lập hồ sơ, thu xếp khoản vay...) phân bổ dần theo thời hạn vay. Vốn hóa theo Chuẩn mực số 16; vay để đầu tư công ty con, liên doanh, liên kết thì không được vốn hóa.
d|Nợ thuê tài chính|Nợ thuê tài chính ghi bên Có theo giá trị hiện tại của tiền thuê tối thiểu hoặc giá trị hợp lý của tài sản thuê.
đ|Sổ chi tiết|Hạch toán chi tiết từng đối tượng cho vay, cho nợ, từng khế ước, từng loại tài sản vay nợ, từng thời hạn.
#v
16|4, 6, 7|Chi phí đi vay gồm lãi vay, phân bổ chi phí làm thủ tục vay, chi phí thuê tài chính. Ghi vào chi phí, trừ khi được vốn hóa.|TK 341 chỉ ghi nợ gốc. Lãi ghi 635, hoặc 241 và 154 khi đủ điều kiện vốn hóa.
06|13, 16|Nợ thuê ghi bằng giá trị tài sản thuê. Mỗi lần trả tách thành gốc và lãi.|Phần gốc ghi Nợ 3412, phần lãi ghi Nợ 635. Không ghi cả số tiền thuê vào chi phí.
21|37, 44|Nợ phải tách ngắn hạn và dài hạn theo mốc 12 tháng.|Vay 5 năm thì phần gốc phải trả trong 12 tháng tới lên nợ ngắn hạn.
24|11, 22|Vay và trả gốc là hoạt động tài chính. Lãi vay đã trả là hoạt động kinh doanh.|Một lần trả nợ ngân hàng phải tách hai dòng trên báo cáo lưu chuyển tiền tệ.
10|10|Khoản mục tiền tệ có gốc ngoại tệ báo cáo theo tỷ giá cuối kỳ.|Nợ vay ngoại tệ phải đánh giá lại. Tỷ giá tăng là lỗ, ghi 635.
#e
*Vay có phí thu xếp|Vay 500 triệu trong 24 tháng, phí thu xếp 24 triệu. Lãi tháng 4 triệu.
112:500>341:500|Nhận tiền vay.
341:24>112:24|Phí thu xếp ghi giảm khoản vay lúc đầu.
635:5>112:4,341:1|Mỗi tháng: lãi 4 triệu và phân bổ phí 24 : 24 = 1 triệu.
=Chi phí đi vay mỗi tháng là 5 triệu. Hết 24 tháng, số dư 341 trở về đúng 500 triệu để trả gốc.
#b
B01|321|Vay và nợ thuê tài chính ngắn hạn|Số dư Có chi tiết TK 341, phải trả từ 12 tháng trở xuống (cả phần dài hạn đến hạn trả)
B01|339|Vay và nợ thuê tài chính dài hạn|Số dư Có chi tiết TK 341, phải trả trên 12 tháng
#c
Hợp đồng tín dụng, khế ước nhận nợ
Hợp đồng vay cá nhân, tổ chức khác
Hợp đồng thuê tài chính, lịch trả nợ
Giấy báo Có khi nhận tiền vay, giấy báo Nợ khi trả
Bảng tính lãi vay, xác nhận số dư nợ vay của ngân hàng
#m
Vay thêm ghi Có, trả gốc ghi Nợ. Trả lãi không vào đây mà ghi 635.
Số dư chỉ là nợ gốc và phải khớp giấy xác nhận dư nợ của ngân hàng.
Cuối năm nhớ tách phần gốc đến hạn trong 12 tháng tới sang ngắn hạn.
@343
#g
Nợ vay bằng cách phát hành trái phiếu.
#s
3431|Phản ánh trái phiếu không có quyền chuyển thành cổ phiếu. Theo dõi chi tiết mệnh giá, chiết khấu hoặc phụ trội, chi phí phát hành.|Phát hành trái phiếu thường thu 1.000 triệu.|112:1000>3431:1000
3432|Phản ánh phần nợ gốc của trái phiếu được quyền chuyển thành cổ phiếu. Phần quyền chọn ghi riêng ở TK 4113.|Phát hành trái phiếu chuyển đổi thu 1.000 triệu, phần nợ gốc 940 triệu.|112:1000>3432:940,4113:60
#n
1.1|Phạm vi sử dụng|Dùng cho doanh nghiệp vay vốn bằng phát hành trái phiếu (cả trái phiếu chuyển đổi): phản ánh phát hành, thanh toán, chiết khấu, phụ trội, chi phí phát hành và việc phân bổ vào chi phí hoặc vốn hóa.
1.2|Các loại lãi suất|Lãi suất danh nghĩa theo quy định pháp luật. Lãi suất thực (hiệu lực) là lãi suất làm cho giá trị hiện tại của dòng tiền phải trả bằng giá phát hành trừ chi phí giao dịch tại ngày phát hành, đã tính cả chiết khấu, phụ trội.
1.3|Trái phiếu thường|Trái phiếu thường:
- (a) Ngang giá: giá phát hành bằng mệnh giá, thường khi lãi thị trường bằng lãi danh nghĩa. Chiết khấu: thấp hơn mệnh giá, khi lãi thị trường cao hơn. Phụ trội: cao hơn mệnh giá, khi lãi thị trường thấp hơn.
- (b) Chiết khấu, phụ trội xác định ngay lúc phát hành; lãi suất thay đổi sau đó không ảnh hưởng số đã ghi.
- (c) TK 3431 phản ánh mệnh giá, chiết khấu, phụ trội, chi phí phát hành; mở sổ chi tiết theo loại, kỳ hạn, lãi suất, mệnh giá.
- (d, đ) Phân bổ dần theo đường thẳng hoặc lãi suất thực, nhất quán: chiết khấu làm tăng, phụ trội làm giảm chi phí đi vay. Phụ trội phân bổ lớn hơn lãi danh nghĩa thì phần chênh lệch ghi vào doanh thu tài chính. Khoản vốn hóa không vượt lãi thực tế và số phân bổ trong kỳ.
- (đ) Lãi suất thực: số phân bổ = giá trị ghi sổ đầu kỳ x lãi suất thực - lãi danh nghĩa. Đường thẳng: chia đều cho kỳ hạn. Lãi thả nổi: nếu cập nhật lãi suất triệt tiêu được chiết khấu, phụ trội thì phân bổ đến ngày chốt lãi tiếp theo, không triệt tiêu được thì phân bổ suốt thời gian trái phiếu.
- (e) Trả lãi khi đáo hạn: định kỳ vẫn phải tính lãi phải trả vào chi phí hoặc vốn hóa.
- (g) Trên báo cáo trình bày số thuần = mệnh giá - chiết khấu + phụ trội - chi phí phát hành, đều là phần chưa phân bổ.
- (h) Chi phí phát hành (tư vấn, bảo lãnh...) phân bổ theo kỳ hạn. Phát hành có phần không thành công thì phân chi phí theo số lượng trái phiếu: phần không thành công ghi ngay chi phí tài chính, phần thành công ghi TK 3431.
- (i) Thanh toán bằng hàng tồn kho: kế toán như bán hàng đổi hàng; bằng TSCĐ, BĐSĐT: như nhượng bán.
1.4|Trái phiếu chuyển đổi|Trái phiếu chuyển đổi:
- (a) Có thể chuyển thành cổ phiếu phổ thông của chính tổ chức phát hành theo phương án phát hành; phải đủ thủ tục, điều kiện pháp luật.
- (b, c) TK 3432 ghi phần nợ gốc, mở sổ chi tiết theo kỳ hạn, lãi suất, mệnh giá. Chỉ gồm loại chuyển thành số cổ phiếu xác định trước; loại chuyển thành số cổ phiếu không xác định hoặc cổ phiếu của tổ chức khác thì kế toán như trái phiếu thường.
- (d) Chi phí phát hành phân bổ như trái phiếu thường; phần không thành công ghi chi phí tài chính; phần thành công chia cho cấu phần nợ (TK 3432) và cấu phần vốn (TK 4113) theo tỷ lệ tiền thu được.
- (đ) Ghi nhận ban đầu phải tách hai phần. Phần nợ = giá trị hiện tại của gốc và lãi, chiết khấu theo lãi suất trái phiếu tương tự không chuyển đổi (hoặc lãi suất doanh nghiệp có thể vay). Phần vốn = tiền thu về - phần nợ, ghi vốn chủ sở hữu.
- (đ) Ví dụ của Thông tư: phát hành 10 tỷ, kỳ hạn 3 năm, lãi 10%/năm, lãi suất trái phiếu tương tự 15%: phần nợ 8.858.385.000đ, phần vốn 1.141.615.000đ.
- (e) Hằng kỳ ghi tăng nợ gốc phần chênh lệch giữa lãi theo lãi suất trái phiếu tương tự (hoặc lãi suất thực) và lãi danh nghĩa.
- (g) Đáo hạn: phần quyền chọn chuyển sang thặng dư vốn dù có chuyển đổi hay không. Không chuyển đổi: ghi giảm nợ gốc theo tiền hoàn trả. Có chuyển đổi: ghi giảm nợ gốc, tăng vốn góp theo mệnh giá cổ phiếu, chênh lệch vào thặng dư vốn.
#v
16|4, 12|Phân bổ chiết khấu, phụ trội là một phần chi phí đi vay, theo lãi suất thực tế hoặc đường thẳng.|Phát hành dưới mệnh giá thì lãi thật cao hơn lãi ghi trên trái phiếu, phần chênh lệch phân bổ dần vào 635.
16|7|Chi phí đi vay liên quan trực tiếp đến tài sản dở dang được vốn hóa khi đủ điều kiện.|Phát hành trái phiếu để xây nhà máy thì lãi, chiết khấu, phụ trội phân bổ có thể vào 241.
24|11|Tiền đi vay và trả nợ gốc là hoạt động tài chính.|Tiền thu từ phát hành và tiền trả gốc trái phiếu lên hoạt động tài chính.
!|Việc tách trái phiếu chuyển đổi thành phần nợ và phần vốn (TK 4113) theo Thông tư 99. Việt Nam chưa có chuẩn mực riêng về công cụ tài chính.
#e
*Trái phiếu bán dưới mệnh giá|Mệnh giá 10.000 triệu, 3 năm, lãi 9% một năm, thu được 9.700 triệu. Phân bổ theo đường thẳng.
112:9700>343:9700|Ghi theo số tiền thực thu.
635:1000>112:900,343:100|Mỗi năm: lãi 900 cộng phân bổ chiết khấu 300 : 3 = 100 triệu.
=Chi phí lãi thật là 1.000 triệu một năm. Đến hạn, số dư 343 đúng bằng mệnh giá 10.000 triệu.
#b
B01|321|Vay và nợ thuê tài chính ngắn hạn|Số dư Có chi tiết TK 343 còn phải trả từ 12 tháng trở xuống
B01|339|Vay và nợ thuê tài chính dài hạn|Số dư Có TK 3431, phải trả trên 12 tháng
B01|340|Trái phiếu chuyển đổi|Số dư Có chi tiết TK 3432 (phần nợ gốc)
B01|413|Quyền chọn chuyển đổi trái phiếu|Phần vốn của trái phiếu chuyển đổi, ở TK 4113
#c
Phương án, nghị quyết phát hành trái phiếu
Hợp đồng mua bán trái phiếu, sổ đăng ký người sở hữu
Hợp đồng tư vấn, bảo lãnh phát hành, hóa đơn chi phí phát hành
Bảng phân bổ chiết khấu, phụ trội, chi phí phát hành
Giấy báo Có khi thu tiền, giấy báo Nợ khi trả gốc, lãi
Đề nghị chuyển đổi trái phiếu thành cổ phiếu
#m
Phát hành ghi Có, trả gốc hoặc chuyển đổi ghi Nợ.
Bán rẻ hơn mệnh giá là chiết khấu, làm tăng chi phí lãi; bán đắt hơn là phụ trội, làm giảm chi phí lãi.
Đến ngày đáo hạn, chiết khấu, phụ trội phải phân bổ hết, giá trị ghi sổ đúng bằng mệnh giá.
Trái phiếu chuyển đổi có "hai mặt": phần nợ ở 3432, phần vốn ở 4113.
@344
#g
Tiền đặt cọc, ký quỹ, ký cược nhận của bên khác.
#s
?|từng bên ký quỹ, ký cược và hạn trả
#n
a|Nội dung phản ánh|Phản ánh tiền nhận ký quỹ, ký cược của đơn vị, cá nhân bên ngoài để bảo đảm thực hiện đúng hợp đồng kinh tế, hợp đồng đại lý...
b|Theo dõi kỳ hạn, nguyên tệ|Theo dõi chi tiết từng khoản, từng đối tượng, theo kỳ hạn và loại nguyên tệ. Kỳ hạn còn lại từ 12 tháng trở xuống, hoặc không có quyền từ chối chi trả trong 12 tháng, trình bày là nợ ngắn hạn; còn lại là nợ dài hạn.
c|Nhận thế chấp bằng giấy tờ|Nhận cầm cố, thế chấp bằng giấy chứng nhận quyền sở hữu, quyền sử dụng tài sản (sổ đỏ, sổ tiết kiệm...) thì không ghi vào TK này mà trình bày trên thuyết minh báo cáo tài chính.
#v
14|4|Doanh thu là lợi ích kinh tế doanh nghiệp được hưởng.|Tiền cọc phải trả lại nên là nợ, không phải doanh thu. Chỉ khi khách mất cọc mới ghi 711.
24|33|Tiền nhận ký quỹ, ký cược có thể không dùng được cho hoạt động kinh doanh.|Nếu số tiền này lớn và bị hạn chế sử dụng thì phải thuyết minh cùng với tiền.
21|37, 44|Nợ phải tách ngắn hạn và dài hạn theo mốc 12 tháng.|Xếp theo thời hạn còn lại phải trả cọc.
#e
*Khách đặt cọc thuê thiết bị|Nhận cọc 30 triệu tiền mặt. Khi trả thiết bị, khách bị phạt 10 triệu do làm hỏng.
111:30>344:30|Phải trả lại, là nợ phải trả.
344:30>711:10,111:20|Phần phạt là thu nhập, phần còn lại trả khách.
=Chỉ 10 triệu là thu nhập, và chỉ ghi khi đã xác định khách bị phạt.
#b
B01|320|Phải trả ngắn hạn khác|Số dư Có chi tiết TK 344, phải trả từ 12 tháng trở xuống
B01|338|Phải trả dài hạn khác|Số dư Có chi tiết TK 344, phải trả trên 12 tháng
#c
Hợp đồng có điều khoản ký quỹ, ký cược
Phiếu thu (01-TT), giấy báo Có khi nhận cọc
Phiếu chi (02-TT), ủy nhiệm chi khi trả cọc
Biên bản thanh lý hợp đồng, biên bản phạt vi phạm
#m
Nhận cọc ghi Có, trả lại cọc ghi Nợ. Đem tiền đi cọc là TK 244.
Tiền cọc là của người khác, chưa phải doanh thu. Khách vi phạm bị phạt cọc mới ghi Có 711.
Danh sách từng người đặt cọc cộng lại phải bằng số dư TK 344.
@347
#g
Thuế TNDN sẽ phải nộp trong tương lai do chênh lệch tạm thời chịu thuế.
#s
?|từng khoản chênh lệch tạm thời chịu thuế
#n
a|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động thuế thu nhập hoãn lại phải trả = chênh lệch tạm thời chịu thuế x thuế suất TNDN hiện hành. Nếu biết trước thuế suất thay đổi và việc hoàn nhập nằm trong thời gian thuế suất mới có hiệu lực thì dùng thuế suất mới.
b|Cơ sở tính thuế, chênh lệch tạm thời|Cơ sở tính thuế và chênh lệch tạm thời:
- Cơ sở tính thuế của tài sản: giá trị sẽ được trừ khỏi thu nhập chịu thuế khi thu hồi tài sản; thu nhập không chịu thuế thì bằng giá trị ghi sổ. Của nợ phải trả: giá trị ghi sổ trừ phần sẽ được khấu trừ khi thanh toán. Của doanh thu nhận trước: giá trị ghi sổ trừ phần không phải chịu thuế trong tương lai.
- Chênh lệch tạm thời là chênh lệch giữa giá trị ghi sổ và cơ sở tính thuế, gồm loại được khấu trừ và loại chịu thuế. Loại chịu thuế làm phát sinh thuế phải trả khi tính thu nhập chịu thuế tương lai.
- Chênh lệch về thời gian chỉ là một trường hợp, ví dụ lợi nhuận kế toán ghi kỳ này nhưng thu nhập chịu thuế tính ở kỳ khác.
- Có chênh lệch tạm thời không phải về thời gian, ví dụ đánh giá lại tài sản làm đổi giá trị ghi sổ mà cơ sở tính thuế không đổi.
- Không còn dùng khái niệm "chênh lệch vĩnh viễn" khi xác định thuế hoãn lại.
c|Trường hợp không ghi nhận|Ghi nhận cho tất cả chênh lệch tạm thời chịu thuế, trừ loại phát sinh từ ghi nhận ban đầu tài sản, nợ phải trả của giao dịch không ảnh hưởng đến lợi nhuận kế toán hoặc lợi nhuận tính thuế (lỗ tính thuế) tại thời điểm giao dịch.
d|Xác định cuối kỳ|Cuối kỳ phải xác định chênh lệch tạm thời chịu thuế phát sinh trong năm làm căn cứ tính số thuế hoãn lại phải trả được ghi nhận.
đ|Ghi theo số bù trừ|Ghi theo số bù trừ giữa phát sinh trong năm và hoàn nhập từ các năm trước:
- Phát sinh lớn hơn hoàn nhập: ghi bổ sung phần chênh lệch.
- Phát sinh nhỏ hơn hoàn nhập: ghi giảm (hoàn nhập) phần chênh lệch.
e|Đối ứng chi phí thuế hoãn lại|Số phát sinh trong năm không liên quan đến khoản ghi thẳng vào vốn chủ sở hữu thì ghi vào chi phí thuế TNDN hoãn lại.
g|Khi nào ghi giảm|Ghi giảm khi chênh lệch tạm thời chịu thuế không còn ảnh hưởng đến lợi nhuận tính thuế (đã thu hồi tài sản, thanh toán nợ).
h|Bù trừ khi lập báo cáo|Bù trừ với tài sản thuế thu nhập hoãn lại chỉ làm khi lập báo cáo tình hình tài chính, không bù trừ trên sổ.
#v
17|9|Phải ghi cho mọi chênh lệch tạm thời chịu thuế, trừ một số trường hợp ghi nhận ban đầu.|Khác TK 243, ghi 347 không cần chứng minh sau này có lãi.
17|11|Khấu hao tính thuế nhanh hơn khấu hao kế toán làm phát sinh thuế hoãn lại phải trả.|Các năm đầu ghi Có 347. Những năm sau khấu hao đảo chiều thì ghi giảm dần.
17|33, 36|Tính theo thuế suất dự tính của năm thanh toán, không chiết khấu về hiện tại.|Lấy chênh lệch tạm thời chịu thuế nhân với thuế suất dự tính.
17|40, 43|Thường vào chi phí thuế. Liên quan khoản ghi thẳng vào vốn chủ thì ghi vào vốn chủ.|Đối ứng thường là 8212. Trường hợp liên quan khoản ghi thẳng vốn chủ thì đối ứng 421 hoặc TK vốn liên quan.
#e
*Thuế cho khấu hao nhanh hơn kế toán|Tài sản 600 triệu. Kế toán khấu hao 6 năm, mỗi năm 100 triệu. Thuế cho khấu hao 4 năm, mỗi năm 150 triệu. Thuế suất 20%.
8212:10>347:10|Mỗi năm trong 4 năm đầu: (150 - 100) x 20% = 10 triệu.
347:20>8212:20|Năm 5 và năm 6: 100 x 20% = 20 triệu mỗi năm.
=Bốn năm đầu tích lũy 40 triệu, hai năm sau giảm hết 40 triệu, cuối cùng TK 347 bằng 0.
#b
B01|342|Thuế thu nhập hoãn lại phải trả|Số dư Có TK 347, sau khi bù trừ với TK 243 nếu cùng đối tượng nộp thuế và cùng cơ quan thuế
#c
Bảng xác định chênh lệch tạm thời chịu thuế
Bảng xác định thuế thu nhập hoãn lại phải trả
Tờ khai quyết toán thuế TNDN
Bảng so sánh khấu hao kế toán và khấu hao tính thuế
#m
Năm nay được nộp ít, năm sau phải nộp bù: đó là nợ, dư Có.
Ví dụ dễ nhớ: thuế cho khấu hao nhanh hơn kế toán thì năm nay ghi Nợ 8212 / Có 347.
Đi thành cặp với 243: 243 là trả trước, 347 là nợ lại.
@352
#g
Khoản nợ chắc có nhưng chưa biết rõ số tiền hoặc thời gian trả.
#s
3521|Tài khoản này dùng để phản ánh số dự phòng bảo hành sản phẩm, hàng hóa cho số lượng sản phẩm, hàng hóa đã xác định là tiêu thụ trong kỳ.|Dự phòng bảo hành hàng đã bán 12 triệu.|641:12>3521:12
3522|Tài khoản này dùng để phản ánh số dự phòng bảo hành công trình xây dựng đối với các công trình, hạng mục công trình xây dựng theo mức quy định của pháp luật về xây dựng trên cơ sở doanh thu dịch vụ xây dựng đã thực hiện trong kỳ.|Dự phòng bảo hành công trình đã làm 25 triệu.|641:25>3522:25
3523|Tài khoản này phản ánh số dự phòng phải trả cho hoạt động tái cơ cấu doanh nghiệp, như chi phí di dời địa điểm kinh doanh, chi phí hỗ trợ người lao động,...|Dự phòng 200 triệu để tái cơ cấu, đã đủ điều kiện ghi nhận.|6426:200>3523:200
3525|Tài khoản này phản ánh các khoản dự phòng phải trả khác theo quy định của pháp luật ngoài các khoản dự phòng đã được phản ánh nêu trên, như: dự phòng hoàn nguyên môi trường, chi phí thu dọn, khôi phục và hoàn trả mặt bằng; dự phòng trợ cấp thôi việc, mất việc làm theo quy định của pháp luật; dự phòng phải trả đối với hợp đồng có rủi ro lớn... Danh mục tài khoản của Thông tư ghi số 3525, phần hướng dẫn ghi 3524.|Dự phòng 30 triệu cho hợp đồng có rủi ro lớn.|632:30>3525:30
#n
a|Nội dung phản ánh|Phản ánh các khoản dự phòng phải trả hiện có, tình hình trích lập và sử dụng.
b|Ba điều kiện ghi nhận|Chỉ ghi nhận khi thỏa mãn các điều kiện:
- Có nghĩa vụ nợ hiện tại (pháp lý hoặc liên đới) do sự kiện đã xảy ra.
- Có thể giảm sút lợi ích kinh tế do phải thanh toán nghĩa vụ.
- Ước tính được giá trị nghĩa vụ một cách đáng tin cậy.
c|Ước tính hợp lý nhất|Giá trị ghi nhận là ước tính hợp lý nhất khoản tiền phải chi để thanh toán nghĩa vụ tại cuối kỳ. Phải thuyết minh căn cứ ước tính và thông tin đã dùng (chi phí ước tính, đánh giá của chủ sở hữu, dữ liệu lịch sử, phương pháp...).
d|Thời điểm lập, hoàn nhập|Lập tại cuối kỳ. Số cần lập lớn hơn số còn lại chưa dùng hết thì ghi thêm vào chi phí, nhỏ hơn thì hoàn nhập, ghi giảm chi phí.
- Bảo hành công trình xây dựng: lập cuối năm cho từng công trình theo doanh thu xây dựng đã thực hiện, tính vào chi phí bán hàng; lập thừa so với chi phí thực tế thì hoàn nhập vào TK 641.
đ|Dùng đúng mục đích|Chỉ chi phí liên quan đến khoản dự phòng đã lập mới được bù đắp bằng khoản dự phòng đó.
e|Không lập cho lỗ tương lai|Không lập dự phòng cho lỗ hoạt động tương lai, trừ khi liên quan đến hợp đồng có rủi ro lớn và đủ điều kiện ghi nhận.
- Hợp đồng có rủi ro lớn: chi phí bắt buộc phải trả vượt lợi ích kinh tế dự tính thu được; lập riêng cho từng hợp đồng.
- Ví dụ: cam kết bán không hủy ngang số lượng lớn hơn hàng hiện có cộng hàng có thể mua, sản xuất thêm. Xác định theo Chuẩn mực số 18, ghi vào giá vốn hàng bán.
g|Các loại thường gặp|Thường gồm: bảo hành sản phẩm, hàng hóa; bảo hành công trình xây dựng; tái cơ cấu doanh nghiệp; dự phòng khác (trợ cấp thôi việc, mất việc làm, hợp đồng có rủi ro lớn, hoàn nguyên môi trường...).
h|Tái cơ cấu doanh nghiệp|Dự phòng tái cơ cấu phải đủ điều kiện của Chuẩn mực số 18. Nghĩa vụ liên đới chỉ phát sinh khi:
- Có kế hoạch chính thức, cụ thể, ít nhất 5 nội dung: phần kinh doanh liên quan; vị trí quan trọng bị ảnh hưởng; vị trí, nhiệm vụ, số nhân viên ước tính được bồi thường thôi việc; khoản chi phí phải trả; thời điểm thực hiện.
- Đã dự tính chắc chắn đối tượng bị ảnh hưởng và bắt đầu thực hiện kế hoạch hoặc thông báo cho họ.
i|Chi phí được tính khi tái cơ cấu|Dự phòng tái cơ cấu chỉ gồm chi phí trực tiếp, vừa cần cho tái cơ cấu vừa không liên quan đến hoạt động thường xuyên. Không gồm đào tạo lại, luân chuyển nhân viên, tiếp thị, đầu tư hệ thống mới, mạng lưới phân phối.
k|Ghi vào chi phí nào|Ghi vào chi phí theo bản chất:
- Tái cơ cấu doanh nghiệp: chi phí quản lý doanh nghiệp.
- Hợp đồng có rủi ro lớn: liên quan hàng tồn kho thì vào giá vốn hàng bán, loại khác vào chi phí khác.
- Bảo hành sản phẩm, hàng hóa, công trình xây lắp: chi phí bán hàng.
l|Hoàn trả mặt bằng thuê|Thuê TSCĐ mà hợp đồng buộc sửa chữa, khôi phục tài sản về trạng thái ban đầu khi kết thúc: được trích trước dự phòng theo Chuẩn mực số 18, hạch toán tương tự dự phòng hoàn nguyên môi trường.
#v
18|11|Đủ 3 điều kiện: có nghĩa vụ hiện tại do việc đã xảy ra, có khả năng phải chi trả, ước tính được đáng tin cậy.|Thiếu một điều kiện thì không ghi Có 352, chỉ thuyết minh là nợ tiềm tàng nếu cần.
18|32, 55|Ghi theo ước tính hợp lý nhất và xem lại vào cuối năm.|Cuối năm so số cần lập với số dư 352: thiếu thì trích thêm, thừa thì hoàn nhập.
18|57, 59|Dự phòng lập cho việc nào chỉ dùng cho việc đó, không lập cho lỗ hoạt động tương lai.|Không lấy dự phòng bảo hành để bù chi phí khác. Dự kiến năm sau lỗ không phải lý do ghi 352.
18|62, 68|Hợp đồng có rủi ro lớn phải lập dự phòng. Tái cơ cấu chỉ lập khi có kế hoạch cụ thể và đã thực hiện hoặc thông báo.|Mới có ý định tái cơ cấu trong nội bộ thì chưa được ghi Có 352.
18|49|Khoản được bên khác bồi hoàn chỉ ghi khi chắc chắn nhận được, ghi thành tài sản riêng.|Bảo hiểm bồi hoàn thì ghi vào phải thu, không trừ thẳng vào số dư 352.
#e
*Bảo hành sản phẩm đã bán|Trong năm bán 1.000 máy bảo hành 1 năm. Kinh nghiệm cho thấy 5% bị lỗi, mỗi máy sửa hết 0,24 triệu.
641:12>3521:12|1.000 x 5% x 0,24 = 12 triệu, ghi cùng năm bán hàng.
3521:8>111:8|Năm sau sửa thực tế hết 8 triệu, dùng dự phòng.
3521:4>641:4|Hết hạn bảo hành, phần không dùng thì hoàn nhập.
=Đủ 3 điều kiện: đã cam kết bảo hành, có khả năng phải chi, ước tính được từ số liệu cũ.
#b
B01|322|Dự phòng phải trả ngắn hạn|Số dư Có chi tiết TK 352, dự kiến trả trong 12 tháng
B01|343|Dự phòng phải trả dài hạn|Số dư Có chi tiết TK 352, dự kiến trả sau 12 tháng
#c
Bảng tính trích lập dự phòng phải trả
Hợp đồng, phiếu bảo hành; thống kê chi phí bảo hành các năm trước
Kế hoạch tái cơ cấu được phê duyệt, thông báo cho người bị ảnh hưởng
Danh sách tính trợ cấp thôi việc, mất việc làm
Chứng từ chi thực tế khi sử dụng dự phòng
#m
Trích ghi Có, sử dụng hoặc hoàn nhập ghi Nợ.
Phân biệt nhanh: 229 giảm giá trị tài sản mình có; 352 là khoản mình sẽ phải trả; 335 là phải trả đã chắc chắn.
Đi theo loại: bảo hành vào 641, tái cơ cấu vào 642, hợp đồng rủi ro lớn vào 632 hoặc 811.
Mỗi kỳ chỉ ghi phần chênh lệch so với số còn lại.
@353
#g
Quỹ trích từ lợi nhuận sau thuế để thưởng và lo phúc lợi.
#s
3531|Phản ánh số hiện có, tình hình trích lập và chi tiêu quỹ khen thưởng của doanh nghiệp.|Trích 60 triệu lợi nhuận sau thuế vào quỹ khen thưởng.|421:60>3531:60
3532|Phản ánh số hiện có, tình hình trích lập và chi tiêu quỹ phúc lợi của doanh nghiệp.|Trích 40 triệu lợi nhuận sau thuế vào quỹ phúc lợi.|421:40>3532:40
3533|Phản ánh số hiện có, tình hình tăng, giảm quỹ phúc lợi đã hình thành TSCĐ của doanh nghiệp.|Dùng quỹ phúc lợi mua thiết bị nhà trẻ 300 triệu, chuyển phần quỹ đã thành tài sản.|3532:300>3533:300
3534|Phản ánh số hiện có, tình hình trích lập và chi tiêu Quỹ thưởng ban quản lý điều hành công ty.|Trích 50 triệu vào quỹ thưởng ban quản lý điều hành.|421:50>3534:50
#n
a|Nội dung phản ánh|Phản ánh số hiện có và biến động quỹ khen thưởng, quỹ phúc lợi, quỹ thưởng ban quản lý điều hành. Quỹ khen thưởng, phúc lợi trích từ lợi nhuận sau thuế TNDN để khen thưởng, khuyến khích vật chất, phục vụ phúc lợi công cộng, nâng cao đời sống người lao động.
b|Trích lập, sử dụng đúng quy chế|Trích lập, quản lý, sử dụng theo cơ chế tài chính hoặc pháp luật hiện hành.
c|Chi tiết từng quỹ|Hạch toán chi tiết theo từng loại quỹ.
d|Mua TSCĐ dùng cho kinh doanh|TSCĐ mua bằng quỹ phúc lợi dùng vào sản xuất, kinh doanh: ghi giảm quỹ phúc lợi, đồng thời ghi tăng vốn đầu tư của chủ sở hữu.
đ|Mua TSCĐ dùng cho phúc lợi|TSCĐ mua bằng quỹ phúc lợi dùng cho phúc lợi: chuyển từ TK 3532 sang TK 3533. Không trích khấu hao vào chi phí mà định kỳ tính hao mòn, ghi giảm TK 3533.
#v
21|72|Phải thuyết minh biến động vốn chủ sở hữu và lãi, lỗ lũy kế trong năm.|Trích quỹ: Nợ 421, Có 353. Phần làm giảm lợi nhuận phải có trong bảng biến động vốn chủ sở hữu.
01|18|Nợ phải trả là nghĩa vụ phải thanh toán từ nguồn lực của doanh nghiệp.|Quỹ này để chi cho người lao động nên nằm ở nợ phải trả, không nằm trong vốn chủ sở hữu.
!|Không có chuẩn mực riêng cho quỹ khen thưởng, phúc lợi. Trích và chi theo Thông tư 99, cơ chế tài chính và quy chế của doanh nghiệp.
#e
*Trích quỹ và thưởng nhân viên|Trích 60 triệu lợi nhuận sau thuế vào quỹ khen thưởng, sau đó thưởng 20 triệu.
421:60>3531:60|Lấy từ lợi nhuận sau thuế, không phải chi phí.
3531:20>334:20|Xác định số phải thưởng.
=Lợi nhuận trong báo cáo kết quả kinh doanh không đổi. Vốn chủ sở hữu giảm 60 triệu, nợ phải trả tăng 60 triệu.
#b
B01|323|Quỹ khen thưởng, phúc lợi|Số dư Có TK 353
#c
Nghị quyết, quyết định trích lập quỹ từ lợi nhuận sau thuế
Quyết định khen thưởng, chi phúc lợi
Bảng thanh toán tiền thưởng (02-LĐTL)
Phiếu chi (02-TT), ủy nhiệm chi, hóa đơn
Bảng tính hao mòn TSCĐ phúc lợi
#m
Trích quỹ ghi Có (Nợ 421), chi quỹ ghi Nợ.
Tiền quỹ lấy từ lãi sau thuế nên khi chi không được tính vào chi phí lần nữa.
Quỹ không được chi quá số đã trích: chi vượt làm TK 353 dư Nợ là sai.
Dù tên là "quỹ" nhưng nằm bên nợ phải trả, không phải vốn chủ sở hữu.
@356
#g
Quỹ trích trước để làm nghiên cứu, đổi mới công nghệ.
#s
3561|Phản ánh số hiện có và tình hình trích lập, chi tiêu quỹ phát triển khoa học và công nghệ.|Trích quỹ 300 triệu vào chi phí quản lý.|642:300>3561:300
3562|Phản ánh số hiện có, tình hình tăng, giảm quỹ phát triển khoa học và công nghệ đã hình thành TSCĐ, hàng tồn kho, đầu tư tài chính,... Tùy theo đặc điểm hoạt động và yêu cầu quản lý, doanh nghiệp có thể mở tài khoản 3562 thành các tài khoản chi tiết để theo dõi từng loại tài sản trong Quỹ phát triển khoa học và công nghệ đã hình thành tài sản.|Dùng quỹ mua thiết bị nghiên cứu 100 triệu, chuyển phần quỹ đã thành tài sản.|3561:100>3562:100
#n
a|Nội dung phản ánh|Phản ánh số hiện có và biến động Quỹ phát triển khoa học và công nghệ, sử dụng theo pháp luật về khoa học, công nghệ và đổi mới sáng tạo.
b|Trích vào chi phí quản lý|Trích quỹ được ghi vào chi phí quản lý doanh nghiệp. Trích lập, sử dụng phải theo đúng pháp luật.
c|Chạy thử, sản xuất thử|Dùng quỹ mua TSCĐ phải lắp đặt, chạy thử, nghiên cứu, sản xuất thử: tiền bán sản phẩm sản xuất thử được bù trừ với chi phí sản xuất thử.
- Thu cao hơn chi phí: ghi giảm nguyên giá TSCĐ hình thành từ quỹ.
- Thu thấp hơn chi phí: ghi tăng nguyên giá TSCĐ hình thành từ quỹ.
d|Báo cáo, quyết toán quỹ|Định kỳ lập báo cáo trích, sử dụng, quyết toán quỹ và nộp cơ quan có thẩm quyền theo quy định.
#v
04|38, 40|Chi phí nghiên cứu là chi phí. Chi phí triển khai chỉ thành tài sản khi đủ 7 điều kiện.|Dùng quỹ cho nghiên cứu thì ghi giảm 3561. Tạo ra được TSCĐ thì ghi 213 và chuyển 3561 sang 3562.
03|29|Khấu hao phân bổ theo thời gian sử dụng hữu ích.|TSCĐ mua từ quỹ dùng cho nghiên cứu thì hao mòn ghi giảm 3562, không ghi vào chi phí lần nữa.
!|Không có chuẩn mực riêng cho quỹ này. Trích và dùng theo Thông tư 99 và pháp luật về khoa học, công nghệ.
#e
*Mua thiết bị nghiên cứu bằng quỹ|Trích quỹ 300 triệu. Mua thiết bị nghiên cứu 100 triệu từ quỹ, khấu hao 5 năm. Bỏ qua thuế GTGT.
642:300>3561:300|Trích quỹ vào chi phí quản lý.
211:100>112:100|Mua thiết bị.
3561:100>3562:100|Chuyển phần quỹ đã thành tài sản.
3562:20>214:20|Mỗi năm ghi hao mòn, trừ vào quỹ.
=Chi phí chỉ ghi một lần khi trích quỹ, hao mòn sau đó không vào chi phí nữa.
#b
B01|344|Quỹ phát triển khoa học và công nghệ|Số dư Có TK 356
#c
Quyết định trích lập, quy chế quản lý quỹ
Hồ sơ đề tài, dự án khoa học, công nghệ, biên bản nghiệm thu
Hóa đơn, phiếu chi (02-TT), ủy nhiệm chi
Báo cáo trích, sử dụng, quyết toán quỹ
#m
Khác với các quỹ còn lại: trích trước thuế, vào chi phí (Nợ 642 / Có 356).
Đã chi bằng quỹ thì không ghi vào chi phí lần nữa.
Theo dõi thời hạn sử dụng quỹ theo luật thuế TNDN, dùng không hết hoặc sai mục đích có thể bị truy thu thuế.
@357
#g
Quỹ để giữ giá mặt hàng được Nhà nước cho lập quỹ bình ổn.
#s
?|từng mặt hàng được trích quỹ bình ổn giá
#n
a|Nội dung phản ánh|Phản ánh số hiện có và biến động Quỹ bình ổn giá; trích lập, quản lý, sử dụng theo pháp luật. Doanh nghiệp được bổ sung tên quỹ cho phù hợp ngành nghề, lĩnh vực.
b|Trích lập, quyết toán đúng luật|Phải trích lập, quản lý, sử dụng và quyết toán quỹ đúng quy định của pháp luật.
c|Ghi vào giá vốn|Khi trích lập tính vào giá vốn hàng bán; khi sử dụng để bình ổn giá thì ghi giảm giá vốn hàng bán.
#v
01|18|Nợ phải trả là nghĩa vụ hiện tại của doanh nghiệp.|Tiền quỹ chỉ được dùng để bình ổn giá, không phải lãi của doanh nghiệp, nên trình bày ở nợ phải trả.
!|Không có chuẩn mực riêng cho quỹ bình ổn giá. Trích lập, sử dụng theo pháp luật về giá và Thông tư 99.
#e
*Trích và dùng quỹ bình ổn|Trong kỳ trích quỹ 50 triệu, sau đó dùng 30 triệu để giữ giá bán.
632:50>357:50|Trích quỹ tính vào giá vốn.
357:30>632:30|Dùng quỹ thì ghi giảm giá vốn.
=Còn 20 triệu là nợ phải trả, chỉ được dùng để bình ổn giá.
#b
B01|324|Quỹ bình ổn giá|Số dư Có TK 357
#c
Văn bản của cơ quan nhà nước về mức trích, mức chi sử dụng quỹ
Bảng tính trích lập, sử dụng quỹ theo sản lượng bán
Sao kê tài khoản tiền gửi của quỹ
Báo cáo quyết toán quỹ
#m
Trích ghi Có (Nợ 632), sử dụng ghi Nợ (Có 632).
Chỉ gặp ở ngành có quỹ bình ổn giá theo luật, điển hình là xăng dầu.
Số dư quỹ phải khớp báo cáo gửi cơ quan quản lý.
@411
#g
Vốn chủ sở hữu đã thực góp vào doanh nghiệp.
#s
4111|Tài khoản này phản ánh khoản vốn đã thực tế góp của các chủ sở hữu. Đối với các công ty cổ phần thì vốn góp từ phát hành cổ phiếu được ghi vào tài khoản này theo mệnh giá. Đối với các loại hình doanh nghiệp khác, tài khoản này phản ánh khoản vốn thực góp của chủ sở hữu theo Điều lệ công ty. Doanh nghiệp mở chi tiết các tài khoản theo yêu cầu quản lý của doanh nghiệp. Đối với công ty cổ phần, tài khoản 4111 - Vốn góp của chủ sở hữu có 2 tài khoản cấp 3.
41111|Tài khoản này phản ánh tổng mệnh giá của cổ phiếu phổ thông có quyền biểu quyết.|Phát hành cổ phiếu phổ thông theo mệnh giá 1.000 triệu.|112:1000>41111:1000
41112|Tài khoản này phản ánh tổng mệnh giá của cổ phiếu ưu đãi. Doanh nghiệp phải theo dõi chi tiết cổ phiếu ưu đãi thành 2 nhóm chính: Nhóm được phân loại và trình bày là vốn chủ sở hữu và nhóm được phân loại và trình bày là nợ phải trả trên Báo cáo tình hình tài chính.|Phát hành cổ phiếu ưu đãi theo mệnh giá 200 triệu, thuộc loại vốn chủ sở hữu.|112:200>41112:200
4112|Tài khoản này phản ánh phần chênh lệch giữa giá phát hành và mệnh giá cổ phiếu; Chênh lệch giữa giá mua lại và giá bán tái phát hành của cổ phiếu mua lại của chính mình được bán; Chênh lệch giữa giá trị vốn góp thực nhận với giá trị vốn theo Điều lệ của doanh nghiệp (thuộc các loại hình doanh nghiệp khác không phải công ty cổ phần); Giá trị quyền chọn chuyển đổi trái phiếu sang cổ phiếu tại thời điểm đáo hạn trái phiếu chuyển đổi; Các chi phí liên quan trực tiếp đến phát hành cổ phiếu trừ trường hợp nếu phát hành cổ phiếu không thành công thì chi phí phát hành cổ phiếu không thành công phải được hạch toán vào chi phí tài chính trong kỳ. Tài khoản này có thể có số dư Có hoặc số dư Nợ.|Bán cổ phiếu phổ thông mệnh giá 1.000 triệu với giá 1.500 triệu.|112:1500>41111:1000,4112:500
4113|Tài khoản này chỉ sử dụng tại bên phát hành trái phiếu chuyển đổi, dùng để phản ánh cấu phần vốn (quyền chọn cổ phiếu) của trái phiếu chuyển đổi tại thời điểm báo cáo.|Trái phiếu chuyển đổi đáo hạn, quyền chọn 60 triệu chuyển sang thặng dư vốn.|4113:60>4112:60
4118|Tài khoản này phản ánh số vốn đầu tư của chủ sở hữu tăng do bổ sung từ kết quả hoạt động kinh doanh hoặc tài sản được hỗ trợ, tài trợ, biếu, tặng được ghi tăng vốn đầu tư của chủ sở hữu theo cơ chế tài chính hoặc quyết định của cấp có thẩm quyền; chênh lệch (nếu có) giữa giá phí để thực hiện giao dịch sáp nhập với giá trị ghi sổ của tài sản thuần trên Báo cáo tài chính riêng của doanh nghiệp bị sáp nhập trong trường hợp sáp nhập doanh nghiệp được thực hiện giữa các bên dưới sự kiểm soát chung; chênh lệch do đánh giá lại tài sản được phép ghi tăng, giảm vốn đầu tư của chủ sở hữu...|Dùng quỹ đầu tư phát triển 150 triệu bổ sung vốn, chưa đổi giấy đăng ký doanh nghiệp.|414:150>4118:150
#n
a|Nội dung phản ánh|Phản ánh vốn do chủ sở hữu đầu tư hiện có và tình hình tăng, giảm; công ty con ghi vốn được công ty mẹ đầu tư. Đơn vị trực thuộc có thể dùng để ghi vốn được cấp trên cấp, nếu không ghi vào TK 3361.
b|Các nguồn hình thành|Gồm: vốn góp ban đầu và góp bổ sung; bổ sung từ các quỹ thuộc vốn chủ sở hữu, lợi nhuận sau thuế; cấu phần vốn của trái phiếu chuyển đổi; viện trợ không hoàn lại và khoản khác được cơ quan có thẩm quyền cho ghi tăng vốn.
c|Chỉ ghi số thực góp|Chỉ ghi theo số vốn thực tế đã góp, không ghi theo số cam kết, số phải thu của chủ sở hữu.
d|Chi tiết nguồn và người góp|Hạch toán chi tiết theo từng nguồn hình thành (vốn góp, thặng dư vốn, vốn khác, quyền chọn chuyển đổi trái phiếu) và từng tổ chức, cá nhân góp vốn.
đ|Khi nào vốn giảm|Vốn giảm khi: trả lại vốn cho chủ sở hữu; điều chuyển vốn cho doanh nghiệp khác; phát hành cổ phiếu thấp hơn mệnh giá; hủy bỏ cổ phiếu quỹ, cổ phiếu mua lại của chính mình; giải thể, chấm dứt hoạt động; trường hợp khác theo pháp luật.
e|Góp vốn bằng ngoại tệ|Góp vốn bằng ngoại tệ:
- Xác định góp thừa, thiếu, đủ so với vốn điều lệ theo pháp luật về đầu tư.
- Quy đổi theo tỷ giá giao dịch thực tế tại từng thời điểm thực góp.
- Không được đánh giá lại số dư Có TK 411 về vốn góp bằng ngoại tệ.
g|Góp vốn bằng tài sản|Góp vốn bằng tài sản phi tiền tệ: phải định giá theo pháp luật doanh nghiệp, nghiêm cấm khai khống vốn điều lệ, không góp đủ vốn đã đăng ký, cố ý định giá sai. Tài sản vô hình (thương hiệu, nhãn hiệu, tên thương mại, quyền khai thác, phát triển dự án...) theo pháp luật doanh nghiệp và sở hữu trí tuệ.
h|Công ty cổ phần|Công ty cổ phần ghi theo giá thực tế phát hành, tách hai chỉ tiêu:
- Vốn góp theo mệnh giá, chi tiết cổ phiếu phổ thông có quyền biểu quyết và cổ phiếu ưu đãi.
- Cổ phiếu ưu đãi là nợ phải trả nếu có một trong các điều khoản: bên phát hành bắt buộc mua lại, không thể từ chối (ghi rõ trong hồ sơ phát hành); bắt buộc trả cổ tức cố định không phụ thuộc kết quả kinh doanh; chuyển thành cổ phiếu phổ thông nhưng không quy định tỷ lệ hoặc số lượng xác định mà theo giá thị trường.
- Cổ phiếu ưu đãi không có bản chất trên là vốn chủ sở hữu.
- Thặng dư vốn: chênh lệch giữa giá phát hành và mệnh giá (cả khi tái phát hành cổ phiếu mua lại), có thể dương hoặc âm.
i|Loại hình doanh nghiệp khác|Doanh nghiệp khác: vốn thực góp theo Điều lệ ghi vào vốn góp của chủ sở hữu; chênh lệch giữa giá trị thực nhận và vốn theo Điều lệ ghi vào thặng dư vốn.
k|Chi phí phát hành cổ phiếu|Chi phí phát hành cổ phiếu: phần của số cổ phiếu không phát hành được ghi vào chi phí tài chính; phần phát hành thành công ghi vào thặng dư vốn.
l|Quyền chọn chuyển đổi trái phiếu|Quyền chọn chuyển đổi trái phiếu:
- Phát sinh khi phát hành trái phiếu chuyển thành số cổ phiếu xác định sẵn trong phương án.
- Giá trị = tổng tiền thu về - cấu phần nợ của trái phiếu (xem TK 343).
- Ghi riêng trong vốn chủ sở hữu; khi đáo hạn chuyển sang thặng dư vốn.
m|Sử dụng vốn theo luật|Việc sử dụng vốn đầu tư của chủ sở hữu, các quỹ, nguồn thuộc vốn chủ sở hữu theo quy định của pháp luật.
#v
01|18, 29|Vốn chủ sở hữu bằng tài sản trừ nợ phải trả. Thặng dư vốn là chênh lệch giữa giá phát hành và mệnh giá.|Bán cổ phiếu mệnh giá 10.000 với giá 15.000 thì ghi 4111 là 10.000, 4112 là 5.000.
14|4|Khoản góp vốn của chủ sở hữu không phải là doanh thu.|Chủ góp thêm tiền thì ghi Có 411, không ghi 511 hay 711.
21|72, 73|Phải thuyết minh biến động từng loại vốn, số cổ phiếu, mệnh giá.|Cần theo dõi chi tiết TK 411 theo nguồn vốn và người góp để lập thuyết minh.
24|11|Nhận góp vốn, trả lại vốn bằng tiền là hoạt động tài chính.|Góp vốn bằng máy móc, nhà đất thì không lên báo cáo lưu chuyển tiền tệ.
#e
*Phát hành cổ phiếu cao hơn mệnh giá|Phát hành 1 triệu cổ phiếu, mệnh giá 10.000 đồng, giá bán 15.000 đồng.
112:15000>4111:10000,4112:5000|Mệnh giá vào vốn góp, phần cao hơn vào thặng dư vốn.
=Vốn chủ sở hữu tăng 15.000 triệu nhưng không có đồng doanh thu nào. Tiền thu lên phần hoạt động tài chính.
#b
B01|411|Vốn góp của chủ sở hữu|Số dư Có TK 4111 (411a: cổ phiếu phổ thông có quyền biểu quyết; 411b: cổ phiếu ưu đãi là vốn)
B01|412|Thặng dư vốn|Số dư Có TK 4112, dư Nợ thì ghi số âm
B01|413|Quyền chọn chuyển đổi trái phiếu|Số dư Có chi tiết TK 4113
B01|414|Vốn khác của chủ sở hữu|Số dư Có TK 4118
B01|341|Cổ phiếu ưu đãi (nợ phải trả)|Số dư Có chi tiết TK 41112, loại được phân loại là nợ phải trả
#c
Giấy chứng nhận đăng ký doanh nghiệp, Điều lệ, danh sách thành viên, sổ cổ đông
Biên bản góp vốn, giấy chứng nhận phần vốn góp
Giấy báo Có, phiếu thu (01-TT) khi góp tiền
Biên bản định giá, giao nhận tài sản góp vốn (01-TSCĐ)
Nghị quyết tăng, giảm vốn; hồ sơ phát hành cổ phiếu
#m
Góp vào ghi Có, rút hoặc giảm ghi Nợ.
Ghi theo tiền thực góp, không theo con số trên giấy phép. Đăng ký 5 tỷ mà mới góp 2 tỷ thì TK 411 là 2 tỷ.
Đối chiếu số dư từng thành viên với sổ thành viên, sổ cổ đông và chứng từ góp vốn.
Vốn góp bằng ngoại tệ giữ nguyên tỷ giá ngày góp, cuối năm không đánh giá lại.
@412
#g
Chênh lệch khi đánh giá lại tài sản theo quyết định của Nhà nước.
#s
?|từng tài sản và quyết định đánh giá lại
#n
a|Nội dung phản ánh|Phản ánh chênh lệch do đánh giá lại tài sản hiện có và tình hình xử lý. Tài sản có thể là TSCĐ, BĐSĐT, công cụ, dụng cụ, sản phẩm, hàng hóa, sản phẩm dở dang...
b|Khi nào được ghi|Chỉ ghi khi có quyết định của Nhà nước về đánh giá lại tài sản hoặc trường hợp khác theo pháp luật.
c|Không dùng khi góp vốn|Không ghi chênh lệch khi đưa tài sản đi góp vốn vào đơn vị khác hoặc tổ chức lại doanh nghiệp: lãi ghi TK 711, lỗ ghi TK 811.
d|Giá trị xác định lại|Giá trị tài sản được xác định lại theo pháp luật liên quan.
đ|Xử lý chênh lệch|Số chênh lệch được hạch toán và xử lý theo pháp luật hiện hành.
#v
01|5|Tài sản ghi theo giá gốc và không được tự thay đổi.|Giá đất, giá nhà tăng không phải lý do để ghi tăng tài sản và ghi Có 412.
03|28|Đánh giá lại theo quy định của Nhà nước thì điều chỉnh cả nguyên giá, khấu hao lũy kế và giá trị còn lại.|Phần chênh lệch ghi vào 412, sau đó xử lý theo quyết định của cấp có thẩm quyền.
01|29|Chênh lệch đánh giá lại tài sản thuộc vốn chủ sở hữu.|Số dư 412 nằm trong vốn chủ sở hữu, chưa phải lãi hay lỗ của kỳ.
#e
*Đánh giá lại theo quyết định của Nhà nước|Nhà xưởng được đánh giá lại: nguyên giá tăng 200 triệu, hao mòn tăng 80 triệu.
211:200>214:80,412:120|Điều chỉnh cả nguyên giá và hao mòn. Giá trị còn lại tăng 120 triệu.
=120 triệu nằm trong vốn chủ sở hữu, chờ xử lý theo quyết định của cơ quan có thẩm quyền, không phải lãi.
#b
B01|416|Chênh lệch đánh giá lại tài sản|Số dư Có TK 412, dư Nợ thì ghi số âm
#c
Quyết định của Nhà nước về đánh giá lại tài sản
Biên bản đánh giá lại TSCĐ (04-TSCĐ)
Biên bản kiểm kê, chứng thư thẩm định giá
Quyết định xử lý chênh lệch đánh giá lại
#m
Đánh giá tăng ghi Có, đánh giá giảm ghi Nợ.
Doanh nghiệp thông thường gần như không dùng: không được tự ý đánh giá lại tài sản cho đẹp sổ.
Đem tài sản đi góp vốn thì chênh lệch vào 711 hoặc 811, không vào 412.
@413
#g
Lãi, lỗ tỷ giá được treo lại trước khi hoạt động. Chỉ một số doanh nghiệp Nhà nước có công trình trọng điểm quốc gia được dùng.
#s
?|từng nguồn phát sinh chênh lệch tỷ giá||Theo Thông tư 99, doanh nghiệp thông thường ghi thẳng chênh lệch vào 515 hoặc 635, không dùng TK 413.
~4131|Chênh lệch tỷ giá do đánh giá lại các khoản mục tiền tệ có gốc ngoại tệ|Trước đây tập hợp chênh lệch đánh giá lại cuối kỳ rồi chuyển sang 515 hoặc 635.|Theo Thông tư 99, doanh nghiệp thông thường không còn qua bước này mà ghi thẳng 515, 635.
~4132|Chênh lệch tỷ giá hối đoái trong giai đoạn trước hoạt động|Phản ánh chênh lệch tỷ giá được treo lại trong giai đoạn trước khi hoạt động.|Chỉ dành cho doanh nghiệp Nhà nước nắm 100% vốn có công trình trọng điểm quốc gia. Khi hoạt động thì phân bổ thẳng vào 515, 635.|Doanh nghiệp thuộc diện trên đánh giá lại nợ vay USD, lỗ 10 triệu.|4132:10>3411:10|Khi đã hoạt động, phân bổ 2 triệu tiền lỗ.|635:2>4132:2
#n
1.1|Khi nào phát sinh|Chênh lệch tỷ giá phát sinh khi trao đổi thực tế hoặc quy đổi cùng một lượng ngoại tệ theo tỷ giá khác nhau, chủ yếu từ:
- Mua bán, trao đổi, thanh toán bằng ngoại tệ trong kỳ.
- Đánh giá lại khoản mục tiền tệ có gốc ngoại tệ cuối kỳ.
- Chuyển đổi báo cáo tài chính lập bằng ngoại tệ sang Đồng Việt Nam.
1.2|Các loại tỷ giá|Ghi sổ, lập báo cáo theo một đơn vị tiền tệ thống nhất, quy đổi theo tỷ giá giao dịch thực tế hoặc tỷ giá ghi sổ tùy nghiệp vụ. Nghĩa vụ thuế về giao dịch ngoại tệ theo pháp luật thuế.
- (1.2.1) Tỷ giá giao dịch thực tế: tỷ giá mua bán chuyển khoản trung bình của ngân hàng thương mại thường xuyên giao dịch, hoặc tỷ giá xấp xỉ lệch không quá +/-1% (trung bình ngày, tuần, tháng) và không ảnh hưởng trọng yếu đến báo cáo.
- (1.2.1) Ngân hàng không công bố tỷ giá loại ngoại tệ đó: được dùng tiền tệ trung gian, áp dụng nhất quán, thuyết minh căn cứ chọn và cách quy đổi.
- (1.2.2) Tỷ giá ghi sổ: thực tế đích danh (tỷ giá lúc phát sinh hoặc đã đánh giá lại cuối kỳ trước của từng đối tượng) hoặc bình quân gia quyền (giá trị quy đổi chia cho nguyên tệ đầu kỳ và tăng trong kỳ, tính cuối kỳ hoặc từng lần thanh toán).
- (1.2.2) Theo dõi cả nguyên tệ và giá trị quy đổi, tính riêng cho từng loại tiền, tài sản, từng đối tượng công nợ, từng loại nguyên tệ.
1.3|Khoản mục tiền tệ có gốc ngoại tệ|Khoản mục tiền tệ có gốc ngoại tệ là tài sản thu hồi hoặc nợ phải trả bằng ngoại tệ:
- (a) Tiền mặt, tiền gửi, tiền đang chuyển, tiền gửi có kỳ hạn, đầu tư tài chính thu hồi bằng ngoại tệ.
- (b) Nợ phải thu, phải trả, trừ: trả trước cho người bán, chi phí chờ phân bổ, người mua trả trước, doanh thu nhận trước. Có bằng chứng chắc chắn không giao được hàng, phải trả lại ngoại tệ thì vẫn là khoản mục tiền tệ.
- (c) Cho vay, cho mượn, đi vay, đi mượn được thu hồi hoặc phải hoàn trả bằng ngoại tệ.
- (d) Đặt cọc, ký quỹ, ký cược được nhận lại hoặc phải hoàn trả bằng ngoại tệ.
1.4|Tỷ giá cho giao dịch trong kỳ|Áp dụng tỷ giá cho giao dịch trong kỳ:
- (1.4.1) Mua, bán ngoại tệ: tỷ giá ký trong hợp đồng với ngân hàng.
- (1.4.2) Tỷ giá giao dịch thực tế: doanh thu, thu nhập, chi phí, tài sản, vốn chủ sở hữu; bên Nợ tiền, phải thu, phải trả khi trả trước người bán; bên Có phải trả, phải thu khi nhận trước của người mua.
- (1.4.2) Phần đã nhận trước, trả trước, chi phí chờ phân bổ: dùng tỷ giá tại thời điểm nhận trước, trả trước. Được dùng tỷ giá giao dịch thực tế cho cả hai bên Nợ, Có của mọi khoản mục tiền tệ.
- (1.4.3) Có thể chọn tỷ giá ghi sổ cho: bên Có tiền, phải thu, ký quỹ, chi phí chờ phân bổ; bên Nợ phải trả; tất toán khoản nhận trước (Nợ phải thu), ứng trước (Có phải trả).
- (1.4.4) Mọi chênh lệch phát sinh trong kỳ ghi ngay vào doanh thu tài chính (lãi) hoặc chi phí tài chính (lỗ).
- (1.4.5) Thuyết minh rõ chính sách tỷ giá và áp dụng nhất quán.
1.5|Đánh giá lại cuối kỳ|Đánh giá lại cuối kỳ:
- (1.5.1) Đánh giá lại mọi khoản mục tiền tệ có gốc ngoại tệ theo tỷ giá mua bán chuyển khoản trung bình của ngân hàng thường xuyên giao dịch; riêng tiền gửi không kỳ hạn theo ngân hàng nơi mở tài khoản. Không đánh giá lại phần nợ phải thu đã lập dự phòng khó đòi.
- (1.5.2) Chênh lệch ghi vào doanh thu hoặc chi phí tài chính, trình bày số thuần giữa lãi và lỗ trên báo cáo kết quả kinh doanh.
- (1.5.2) Doanh nghiệp Nhà nước nắm 100% vốn có dự án, công trình trọng điểm quốc gia gắn với ổn định vĩ mô, an ninh, quốc phòng: nếu được treo chênh lệch giai đoạn trước hoạt động thì tập hợp trên TK 413, khi hoạt động phân bổ thẳng vào chi phí hoặc doanh thu tài chính, không qua TK 242, TK 3387.
- (1.5.3) Thuyết minh rõ tỷ giá đánh giá lại, áp dụng nhất quán.
- (1.5.4) Không được vốn hóa chênh lệch tỷ giá vào tài sản dở dang.
#v
10|8, 9|Giao dịch ngoại tệ ghi theo tỷ giá ngày giao dịch, được dùng tỷ giá xấp xỉ.|Là căn cứ để quy đổi mọi bút toán ngoại tệ khi phát sinh.
10|10|Khoản mục tiền tệ theo tỷ giá cuối kỳ. Khoản mục phi tiền tệ giữ tỷ giá ngày giao dịch.|Tiền, công nợ ngoại tệ phải đánh giá lại, ghi thẳng 515 hoặc 635. Chỉ doanh nghiệp Nhà nước được treo lại mới ghi 413. Hàng tồn kho, TSCĐ không đánh giá lại.
10|13|Chênh lệch ghi vào kỳ có thay đổi tỷ giá.|Nợ ngoại tệ kéo dài qua nhiều năm thì mỗi năm ghi phần chênh lệch của năm đó.
24|21|Chênh lệch tỷ giá chưa thực hiện không phải là luồng tiền.|Phải trình bày riêng ảnh hưởng tỷ giá để khớp số tiền đầu kỳ với cuối kỳ.
!|Chuẩn mực số 10 cho doanh nghiệp mới thành lập để riêng chênh lệch tỷ giá giai đoạn xây dựng rồi phân bổ dần. Thông tư 99 chỉ cho cách này với doanh nghiệp Nhà nước nắm 100% vốn có công trình trọng điểm quốc gia. Doanh nghiệp khác ghi ngay vào 515, 635.
#e
*Doanh nghiệp thông thường đánh giá lại cuối kỳ|Phải thu 10.000 USD và phải trả 8.000 USD, đều ghi sổ theo tỷ giá 26.000 đồng. Tỷ giá cuối năm 26.400 đồng.
131:4>515:4|Phải thu tăng: 10.000 x 400 đồng = 4 triệu lãi.
635:3.2>331:3.2|Phải trả tăng: 8.000 x 400 đồng = 3,2 triệu lỗ.
=Ghi thẳng 515, 635, không qua TK 413. Báo cáo trình bày số thuần là lãi 0,8 triệu.
#b
B01|417|Chênh lệch tỷ giá hối đoái|Số dư Có TK 413, dư Nợ thì ghi số âm
B02|22 hoặc 23|Doanh thu hoạt động tài chính hoặc Chi phí tài chính|Lãi hoặc lỗ thuần do đánh giá lại cuối kỳ
#c
Hợp đồng mua bán ngoại tệ, giấy báo Nợ, báo Có ngoại tệ
Bảng tỷ giá của ngân hàng tại ngày giao dịch và cuối kỳ
Bảng tính chênh lệch tỷ giá, bảng đánh giá lại cuối kỳ
Sao kê tài khoản ngoại tệ, biên bản đối chiếu công nợ ngoại tệ
#m
Doanh nghiệp thông thường ghi lãi tỷ giá thẳng vào 515, lỗ vào 635, không dùng TK 413. Trường hợp được treo lại thì lãi ghi Có 413, lỗ ghi Nợ 413.
Tài sản ngoại tệ: tỷ giá tăng là lãi. Nợ ngoại tệ: tỷ giá tăng là lỗ.
Trả trước, nhận trước tiền hàng thì không đánh giá lại; tiền, công nợ còn lại thì có.
Đối chiếu: nguyên tệ trên sổ x tỷ giá cuối kỳ = số dư sau đánh giá lại.
@414
#g
Phần lợi nhuận sau thuế giữ lại để mở rộng kinh doanh.
#s
?|từng lần trích và mục đích dùng quỹ
#n
a|Nội dung phản ánh|Phản ánh số hiện có và tình hình tăng, giảm quỹ đầu tư phát triển.
b|Nguồn trích, mục đích dùng|Trích từ lợi nhuận sau thuế chưa phân phối, dùng để mở rộng quy mô sản xuất, kinh doanh hoặc đầu tư chiều sâu.
c|Theo cơ chế tài chính|Trích và sử dụng theo cơ chế tài chính của từng loại doanh nghiệp hoặc quyết định của chủ sở hữu.
#v
01|29|Các quỹ trích từ lợi nhuận sau thuế thuộc vốn chủ sở hữu.|Trích quỹ chỉ chuyển từ 421 sang 414, tổng vốn chủ sở hữu không đổi, không phát sinh chi phí.
21|72|Phải thuyết minh biến động vốn chủ sở hữu.|Số trích và số dùng trong năm phải lên bảng biến động vốn chủ sở hữu.
#e
*Trích quỹ rồi bổ sung vốn|Trích 200 triệu lợi nhuận sau thuế vào quỹ, sau đó dùng 150 triệu bổ sung vốn góp.
421:200>414:200|Chuyển trong nội bộ vốn chủ sở hữu.
414:150>4118:150|Dùng quỹ bổ sung vốn, chưa đổi giấy đăng ký doanh nghiệp.
4118:150>4111:150|Có giấy đăng ký doanh nghiệp mới, chuyển thành vốn góp.
=Tổng vốn chủ sở hữu trước và sau không đổi. Các bút toán này đều phải lên bảng biến động vốn.
#b
B01|418|Quỹ đầu tư phát triển|Số dư Có TK 414
#c
Nghị quyết, quyết định phân phối lợi nhuận, trích quỹ
Quyết định sử dụng quỹ, bổ sung vốn
Hồ sơ đầu tư, mua sắm tài sản bằng quỹ
#m
Trích ghi Có (Nợ 421), sử dụng bổ sung vốn ghi Nợ (Có 411).
Quỹ là nguồn vốn trên sổ, không phải một két tiền riêng.
Chú ý số hiệu dễ nhầm: TK 414 lên mã số 418, TK 418 lên mã số 419.
@418
#g
Các quỹ khác trích từ lợi nhuận sau thuế, thuộc vốn chủ sở hữu.
#s
?|từng loại quỹ theo điều lệ
#n
|Nội dung phản ánh|Phản ánh số hiện có và tình hình tăng, giảm các quỹ khác thuộc vốn chủ sở hữu, hình thành từ lợi nhuận sau thuế chưa phân phối. Trích và sử dụng theo cơ chế tài chính của từng loại doanh nghiệp hoặc quyết định của chủ sở hữu.
#v
01|29|Các quỹ trích từ lợi nhuận sau thuế thuộc vốn chủ sở hữu.|Trích quỹ: Nợ 421, Có 418. Không ghi vào chi phí.
21|72|Phải thuyết minh biến động vốn chủ sở hữu.|Số trích và số dùng trong năm phải lên bảng biến động vốn chủ sở hữu.
#e
*Trích quỹ khác thuộc vốn chủ|Trích 50 triệu lợi nhuận sau thuế vào quỹ khác theo điều lệ, sau đó chi 10 triệu từ quỹ.
421:50>418:50|Chuyển trong vốn chủ sở hữu, không phát sinh chi phí.
418:10>112:10|Chi từ quỹ, vốn chủ sở hữu giảm.
=Báo cáo kết quả kinh doanh không có khoản nào trong hai bút toán này.
#b
B01|419|Quỹ khác thuộc vốn chủ sở hữu|Số dư Có TK 418
#c
Nghị quyết, quyết định phân phối lợi nhuận, trích quỹ
Quy chế quản lý quỹ, quyết định chi quỹ
Phiếu chi (02-TT), ủy nhiệm chi
#m
Trích ghi Có (Nợ 421), chi ghi Nợ.
Quỹ nào có tài khoản riêng thì ghi riêng (353, 356, 357, 414), còn lại mới vào 418.
Mỗi quỹ mở sổ riêng, tổng các quỹ bằng số dư TK 418.
@419
#g
Cổ phiếu do chính công ty phát hành rồi mua lại.
#s
?|từng đợt mua lại và loại cổ phiếu
#n
a|Nội dung phản ánh|Phản ánh giá trị hiện có và biến động cổ phiếu quỹ hoặc cổ phiếu do công ty cổ phần đã phát hành và mua lại. Việc mua lại để hủy bỏ, bán ra, tái phát hành hoặc làm cổ phiếu thưởng theo pháp luật hiện hành.
b|Ghi theo giá mua lại|Ghi theo giá thực tế mua lại: giá mua lại và chi phí trực tiếp (giao dịch, thông tin...).
c|Trình bày số âm|Cuối kỳ trình bày số âm trên báo cáo tình hình tài chính để ghi giảm vốn đầu tư của chủ sở hữu.
d|Không ghi cổ phiếu công ty khác|Không ghi cổ phiếu mua của công ty cổ phần khác để đầu tư.
đ|Bán ra, tái phát hành|Được phép bán ra, tái phát hành hoặc làm cổ phiếu thưởng: giá vốn tính theo bình quân gia quyền.
#v
14|4|Giao dịch góp vốn với cổ đông không phải là doanh thu.|Bán lại cao hơn hay thấp hơn giá mua đều ghi vào 4112, không ghi 515, 635.
30|8|Lãi trên cổ phiếu tính trên số cổ phiếu phổ thông bình quân đang lưu hành.|Cổ phiếu đã mua lại không còn lưu hành nên bị trừ ra khi tính lãi trên cổ phiếu.
24|11|Mua lại cổ phiếu của mình là hoạt động tài chính.|Tiền chi mua lại không xếp vào hoạt động đầu tư.
#e
*Mua lại rồi bán ra cổ phiếu của mình|Mua lại cổ phiếu của chính công ty hết 120 triệu, sau đó bán ra 150 triệu.
419:120>112:120|Ghi theo giá mua, trình bày số âm trong vốn chủ.
112:150>419:120,4112:30|Chênh lệch 30 triệu vào thặng dư vốn.
=30 triệu không phải lãi, không ghi 515. Đây là giao dịch với chủ sở hữu.
#b
B01|415|Cổ phiếu mua lại của chính mình|Số dư Nợ TK 419, luôn ghi số âm trong vốn chủ sở hữu
#c
Nghị quyết mua lại, tái phát hành, hủy bỏ cổ phiếu
Báo cáo giao dịch, xác nhận của công ty chứng khoán
Giấy báo Nợ, báo Có
Hồ sơ giảm vốn điều lệ khi hủy cổ phiếu
#m
Mua lại ghi Nợ, bán ra hoặc hủy ghi Có.
Tài khoản đầu 4 nhưng dư Nợ: mua lại cổ phiếu của mình là trả bớt vốn, nên vốn giảm.
Bán lại lãi hay lỗ đều vào thặng dư vốn (4112), không vào 515, 635.
@421
#g
Lãi chưa chia hoặc lỗ chưa xử lý, sau thuế TNDN.
#s
4211|Phản ánh kết quả hoạt động kinh doanh, tình hình phân chia lợi nhuận hoặc xử lý lỗ thuộc các năm trước. Tài khoản 4211 còn dùng để phản ánh số điều chỉnh tăng hoặc giảm số dư đầu năm của TK 4211 khi áp dụng hồi tố do thay đổi chính sách kế toán và điều chỉnh hồi tố các sai sót trọng yếu của năm trước, năm nay mới phát hiện. Đầu năm sau, kế toán kết chuyển số dư đầu năm từ TK 4212 - Lợi nhuận sau thuế chưa phân phối năm nay sang TK 4211 - Lợi nhuận sau thuế chưa phân phối lũy kế đến cuối năm trước.|Đầu năm chuyển 80 triệu lãi của năm trước sang.|4212:80>4211:80
4212|Phản ánh kết quả kinh doanh, tình hình phân chia lợi nhuận và xử lý lỗ của năm nay.|Cuối năm kết chuyển lãi sau thuế 80 triệu.|911:80>4212:80
#n
a|Nội dung phản ánh|Phản ánh lãi, lỗ sau thuế TNDN và tình hình phân chia lợi nhuận, xử lý lỗ theo pháp luật.
b|Phân chia đúng quy định|Phân chia lợi nhuận phải rõ ràng, rành mạch, đúng cơ chế tài chính và pháp luật.
c|Chi tiết từng năm|Hạch toán chi tiết theo từng năm (năm trước, năm nay) và từng nội dung phân chia (trích quỹ, bổ sung vốn, chia cổ tức, lợi nhuận).
d|Điều chỉnh hồi tố|Áp dụng hồi tố do đổi chính sách kế toán hoặc sửa sai sót trọng yếu năm trước: điều chỉnh số dư đầu năm TK 4211 và chỉ tiêu tương ứng trên báo cáo tình hình tài chính, theo Chuẩn mực số 29 và số 17.
đ|Cân nhắc khoản phi tiền tệ|Khi phân phối phải cân nhắc khoản phi tiền tệ trong lợi nhuận có thể ảnh hưởng luồng tiền và khả năng chi trả:
- Lãi do đánh giá lại tài sản góp vốn, khoản mục tiền tệ có gốc ngoại tệ, công cụ tài chính.
- Khoản phi tiền tệ khác.
e|Cổ tức cổ phiếu ưu đãi|Cổ tức ưu đãi theo bản chất cổ phiếu ưu đãi:
- Phân loại là nợ phải trả: không ghi cổ tức từ lợi nhuận sau thuế.
- Phân loại là vốn chủ sở hữu: kế toán như cổ tức cổ phiếu phổ thông.
g|Theo dõi lỗ tính thuế|Theo dõi trong quản trị nội bộ số lỗ tính thuế (từ chi phí được trừ) và số lỗ không tính thuế (từ chi phí không được trừ). Khi chuyển lỗ chỉ được chuyển phần lỗ tính thuế.
#v
29|23, 27|Sai sót trọng yếu của năm trước phải điều chỉnh hồi tố, không đưa vào kết quả năm nay.|Phát hiện sai trọng yếu năm trước thì sửa số dư đầu năm 4211, không ghi vào 711, 811 năm nay.
29|11|Đổi chính sách kế toán áp dụng hồi tố thì điều chỉnh số dư đầu kỳ.|Phần ảnh hưởng đến các năm trước cũng sửa vào 4211.
23|10|Cổ tức công bố sau ngày kết thúc năm không phải là nợ của năm đó.|Chưa công bố thì lợi nhuận vẫn nằm ở 421, chưa chuyển sang 332.
30|8, 10|Lãi cơ bản trên cổ phiếu lấy lợi nhuận sau thuế của cổ đông phổ thông chia cho số cổ phiếu bình quân.|Công ty có cổ phiếu niêm yết phải trừ cổ tức ưu đãi khỏi lợi nhuận khi tính chỉ tiêu này.
#e
*Phát hiện sai sót trọng yếu của năm trước|Năm trước quên trích khấu hao 100 triệu của bộ phận quản lý. Khoản này được trừ thuế, thuế suất 20%.
4211:80,3334:20>2141:100|Giảm lợi nhuận năm trước 80 triệu, giảm thuế phải nộp 20 triệu.
=Không ghi 642 hay 811 của năm nay. Số liệu so sánh trên báo cáo phải sửa lại. Hồ sơ thuế năm trước cần khai bổ sung.
#b
B01|420|Lợi nhuận sau thuế chưa phân phối|Số dư Có TK 421, lỗ thì ghi số âm
B01|420a|Lũy kế đến cuối kỳ trước|Số dư TK 4211
B01|420b|Kỳ này|Số dư TK 4212
#c
Bảng tính, chứng từ kết chuyển lãi, lỗ cuối kỳ
Báo cáo kết quả hoạt động kinh doanh
Nghị quyết phân phối lợi nhuận, chia cổ tức
Tờ khai quyết toán thuế TNDN, bảng theo dõi chuyển lỗ
#m
Lãi ghi Có, lỗ và chia lợi nhuận ghi Nợ.
Lưỡng tính: dư Có là còn lãi, dư Nợ là đang lỗ; cả hai đều nằm bên vốn, lỗ ghi số âm.
Đầu năm mới chuyển 4212 sang 4211.
Đối chiếu: phát sinh kết chuyển trong năm phải bằng mã số 60 trên báo cáo kết quả kinh doanh.
@511
#g
Tiền bán hàng, làm dịch vụ đã đủ điều kiện ghi nhận trong kỳ, chưa trừ các khoản giảm trừ.
#s
?|bán hàng hóa, bán sản phẩm, cung cấp dịch vụ, bán bất động sản đầu tư
~5111|Doanh thu bán hàng hóa|Phản ánh doanh thu bán hàng mua về để bán lại.|Ghi theo giá chưa có thuế GTGT, khi đã chuyển giao hàng cho khách.|Bán hàng hóa 100 triệu, thuế GTGT 10 triệu, chưa thu tiền.|131:110>5111:100,33311:10
~5112|Doanh thu bán các thành phẩm|Phản ánh doanh thu bán sản phẩm do doanh nghiệp tự sản xuất.|Giá vốn đi kèm lấy từ TK 155 hoặc 154.|Bán thành phẩm 300 triệu, thuế GTGT 30 triệu, thu qua ngân hàng.|1121:330>5112:300,33311:30
~5113|Doanh thu cung cấp dịch vụ|Phản ánh doanh thu dịch vụ, như tư vấn, vận tải, dịch vụ kế toán.|Dịch vụ làm qua nhiều kỳ thì ghi theo phần việc đã hoàn thành.|Nghiệm thu 40% hợp đồng tư vấn 500 triệu, thuế GTGT 10%.|131:220>5113:200,33311:20
~5114|Doanh thu trợ cấp, trợ giá|Phản ánh khoản Nhà nước trợ cấp, trợ giá khi doanh nghiệp cung cấp hàng hóa, dịch vụ theo yêu cầu của Nhà nước.|Ghi khi được hưởng theo quy định, đối ứng TK 3339, không đợi nhận tiền.|Có quyết định trợ giá 30 triệu.|3339:30>5114:30|Nhận tiền trợ giá qua ngân hàng.|1121:30>3339:30
~5117|Doanh thu kinh doanh bất động sản đầu tư|Phản ánh tiền cho thuê và tiền bán bất động sản đầu tư.|Tiền thuê nhận trước nhiều kỳ thì ghi 3387 rồi chuyển dần sang.|Tiền cho thuê nhà tháng này 20 triệu, thuế GTGT 2 triệu.|131:22>5117:20,33311:2
~5118|Doanh thu khác|Phản ánh doanh thu không thuộc các nhóm trên, như bán vật liệu thừa, phế liệu.|Khác TK 711: thanh lý TSCĐ, tiền phạt được hưởng ghi 711, không ghi ở đây.|Bán vật liệu thừa 5 triệu, thuế GTGT 0,5 triệu, thu tiền mặt.|1111:5.5>5118:5,33311:0.5
#n
1.1|Các loại doanh thu|Phản ánh doanh thu trong kỳ, gồm:
- (a) Bán hàng: hàng hóa, sản phẩm, BĐSĐT, quyền nhận hàng hóa, sử dụng dịch vụ của đơn vị khác...
- (b) Cung cấp dịch vụ, cả cho thuê hoạt động tài sản.
- (c) Trợ cấp, trợ giá của Nhà nước.
- (d) Doanh thu khác.
1.2|Điều kiện ghi nhận|Điều kiện ghi nhận, phải thỏa mãn đồng thời:
- (a) Bán hàng, 5 điều kiện: đã chuyển giao phần lớn rủi ro và lợi ích của quyền sở hữu; không còn quyền quản lý như người sở hữu hoặc quyền kiểm soát hàng; doanh thu xác định tương đối chắc chắn; đã hoặc sẽ thu được lợi ích kinh tế; xác định được chi phí liên quan.
- (b) Dịch vụ, 4 điều kiện: doanh thu xác định tương đối chắc chắn (người mua có quyền trả lại thì chỉ ghi khi điều kiện trả lại không còn); đã hoặc sẽ thu được lợi ích kinh tế; xác định được phần việc đã hoàn thành; xác định được chi phí phát sinh và chi phí để hoàn thành.
1.3|Hợp đồng nhiều giao dịch|Hợp đồng gồm nhiều giao dịch phải nhận biết từng giao dịch:
- Bán hàng kèm dịch vụ sau bán (ngoài bảo hành thông thường): ghi riêng hai loại doanh thu.
- Bên bán chịu trách nhiệm lắp đặt: chỉ ghi doanh thu sau khi lắp đặt xong.
- Tặng miễn phí, chiết khấu cho khách hàng truyền thống: xét mình là chủ thể cung cấp hay chỉ là trung gian, đại lý để xác định thời điểm ghi doanh thu.
- Là chủ thể nếu kiểm soát hàng hóa, dịch vụ trước khi giao; không nhất thiết phải kiểm soát nếu chỉ sở hữu, sử dụng về pháp lý trong thời gian ngắn trước khi chuyển giao.
- Là đại lý nếu chỉ sắp xếp để bên thứ ba cung cấp, không kiểm soát một trong các yếu tố giá bán, chất lượng: doanh thu là hoa hồng hoặc số tiền được hưởng.
1.4|Giảm trừ phát sinh sau|Doanh thu thuần có thể thấp hơn ban đầu do chiết khấu thương mại, giảm giá, hàng trả lại. Hàng bán kỳ trước, kỳ sau mới phát sinh giảm trừ:
- Trước thời điểm phát hành báo cáo tài chính: là sự kiện cần điều chỉnh, ghi giảm doanh thu của kỳ lập báo cáo.
- Sau thời điểm phát hành báo cáo tài chính: ghi giảm doanh thu của kỳ phát sinh.
1.5|Các trường hợp cụ thể|Xác định doanh thu trong các trường hợp cụ thể:
- (1.5.1) Không gồm thuế gián thu (GTGT cả phương pháp trực tiếp, TTĐB, xuất khẩu, bảo vệ môi trường). Không tách ngay được thì ghi cả thuế rồi định kỳ ghi giảm; trên báo cáo, doanh thu và khoản giảm trừ đều không gồm thuế.
- (1.5.2) Đã thu tiền mà chưa giao hàng, chưa cung cấp dịch vụ: ghi Có TK 131, khi giao mới ghi TK 511.
- (1.5.3) Khuyến mại không kèm điều kiện mua hàng: giá trị hàng tặng vào chi phí bán hàng. Khuyến mại kèm điều kiện mua: phân bổ tiền thu cho cả hàng bán và hàng tặng, giá trị hàng tặng vào giá vốn. Căn cứ bản chất cam kết, thông lệ, danh mục kinh doanh để hạch toán phù hợp.
- (1.5.4) Bằng ngoại tệ: tỷ giá giao dịch thực tế lúc phát sinh; phần đã nhận ứng trước theo tỷ giá lúc nhận.
- (1.5.5a) Chủ đầu tư bán bất động sản: không ghi theo tiến độ thu tiền hay chuẩn mực hợp đồng xây dựng, phải đủ 5 điều kiện (đã hoàn thành toàn bộ, bàn giao và chuyển giao rủi ro, lợi ích; không còn quyền quản lý, kiểm soát; doanh thu tương đối chắc chắn; đã hoặc sẽ thu lợi ích; xác định được chi phí).
- (1.5.5b) Khách tự chọn hoàn thiện nội thất, doanh nghiệp làm theo thiết kế, yêu cầu của khách: được ghi doanh thu khi bàn giao phần thô, phải có hợp đồng hoàn thiện riêng và biên bản bàn giao thô.
- (1.5.5c) Phân lô bán nền: đã giao nền, hợp đồng không hủy ngang, đủ 4 điều kiện (chuyển giao rủi ro, lợi ích; doanh thu tương đối chắc chắn; xác định được chi phí; đã hoặc chắc chắn thu được lợi ích), không phụ thuộc đã có giấy chứng nhận hay chưa.
- (1.5.5d) Căn hộ du lịch, văn phòng kết hợp lưu trú: căn cứ bản chất điều khoản để tách phần bán, phần thuê, phần tài chính và thuyết minh chính sách, bản chất hợp đồng, cách hạch toán.
- (1.5.6, 1.5.7) Ủy thác xuất nhập khẩu: doanh thu là phí ủy thác. Nhận gia công: là tiền gia công, không gồm giá trị vật tư nhận gia công.
- (1.5.8) Bán trả chậm, trả góp: theo giá bán trả tiền ngay.
- (1.5.9) Quản lý dự án bằng vốn ngân sách, trái phiếu Chính phủ, địa phương: kinh phí được chi trả là thu hộ, chi hộ. Theo hợp đồng tư vấn: là doanh thu dịch vụ. Doanh nghiệp dự án chỉ thay mặt nhà đầu tư: kinh phí nhận được là khoản phải trả khác.
- (1.5.10a) Chương trình khách hàng truyền thống phải đủ điều kiện: khách tích điểm để đổi hàng hoặc giảm giá; xác định được giá trị hợp lý phần sẽ tặng, giảm; có thời hạn cụ thể, hết hạn thì hết nghĩa vụ; đổi xong bị trừ điểm; do người bán hoặc bên thứ ba thực hiện.
- (1.5.10b) Doanh thu = tiền thu - giá trị hợp lý phần tặng, giảm; phần đó ghi doanh thu chờ phân bổ. Hết hạn mà khách không đủ điều kiện thì chuyển vào doanh thu.
- (1.5.10b) Khách đủ điều kiện: người bán tự thực hiện thì ghi doanh thu khi khách nhận; bên thứ ba thực hiện không phải đại lý thì chuyển hết vào doanh thu, có tính đại lý thì chỉ ghi phần chênh lệch, tiền trả bên thứ ba là thanh toán nợ. Ước tính lệch thực tế thì cuối kỳ điều chỉnh doanh thu.
- (1.5.11a) Hợp đồng xây dựng: doanh thu ban đầu cộng, trừ khoản thay đổi, tiền thưởng, thanh toán khác nếu xác định tin cậy. Doanh thu tăng, giảm do thay đổi yêu cầu, trượt giá, chậm tiến độ, kém chất lượng, khối lượng thay đổi. Tiền thưởng: chắc chắn đạt mức yêu cầu và xác định tin cậy. Thanh toán khác: khách chấp thuận bồi thường và xác định tin cậy.
- (1.5.11b) Thanh toán theo tiến độ kế hoạch: ghi theo phần việc nhà thầu tự xác định, không phụ thuộc hóa đơn. Thanh toán theo khối lượng thực tế: ghi theo phần khách xác nhận, phản ánh trên hóa đơn.
- (1.5.11c) Không ước tính được kết quả một cách tin cậy: doanh thu chỉ bằng chi phí đã phát sinh có khả năng được hoàn trả tương đối chắc chắn; chi phí ghi khi đã phát sinh.
- (1.5.12) Cho thuê nhận tiền trước nhiều kỳ: phân bổ theo thời hạn thuê. Hợp đồng nhiều cấu phần thì tách từng phần và thuyết minh.
- (1.5.13) Sản phẩm, dịch vụ được Nhà nước trợ cấp, trợ giá: doanh thu là khoản được hưởng.
- (1.5.14) Bán kèm thiết bị thay thế phòng hỏng: phân bổ doanh thu cho cả hai, giá trị thiết bị thay thế vào giá vốn.
- (1.5.15) Không ghi TK 511: hàng xuất cho bên ngoài gia công; hàng gửi đại lý, ký gửi chưa bán; tiền bán sản phẩm sản xuất thử; doanh thu tài chính; thu nhập khác.
#v
14|10|Bán hàng ghi doanh thu khi đủ 5 điều kiện, gồm chuyển giao rủi ro, doanh thu chắc chắn và xác định được chi phí.|Xuất hóa đơn hay thu tiền chưa đủ để ghi Có 511. Phải xét hàng đã thực sự chuyển giao chưa.
14|16, 17|Dịch vụ nhiều kỳ ghi theo phần việc đã hoàn thành.|Hợp đồng 12 tháng đã làm 3 tháng thì chỉ ghi 511 phần của 3 tháng.
14|5, 7|Doanh thu ghi theo giá trị hợp lý. Tiền thu sau thì quy về giá trị hiện tại.|Bán trả góp: ghi 511 theo giá trả ngay, phần lãi ghi từng kỳ vào 515.
14|4, 8|Tiền thu hộ và trao đổi hàng tương tự nhau không phải là doanh thu.|Đại lý chỉ ghi 511 phần hoa hồng. Đổi hàng cùng bản chất, giá trị thì không ghi 511.
15|22|Hợp đồng xây dựng ghi doanh thu theo phần việc hoàn thành.|Khách trả theo tiến độ kế hoạch thì đối ứng 337, theo khối lượng được xác nhận thì đối ứng 131.
06|26|Cho thuê hoạt động ghi doanh thu theo đường thẳng.|Thu tiền thuê một lần thì chia đều vào 511 các kỳ.
#e
*Dịch vụ làm trong nhiều kỳ|Hợp đồng tư vấn 500 triệu. Cuối năm nghiệm thu 40% khối lượng, chi phí của phần này 120 triệu. Thuế GTGT 10%.
131:220>511:200,3331:20|Doanh thu 500 x 40% = 200 triệu.
632:120>154:120|Giá vốn của đúng phần việc đó.
=Khách đã trả bao nhiêu không làm thay đổi con số 200 triệu.
#b
B02|01|Doanh thu bán hàng và cung cấp dịch vụ|Phát sinh Có TK 511, không gồm thuế gián thu và doanh thu bán BĐSĐT
B02|10|Doanh thu thuần về bán hàng và cung cấp dịch vụ|Mã số 01 - Mã số 02 (các khoản giảm trừ, TK 521)
B02|21|Lãi/lỗ của hoạt động bán, thanh lý bất động sản đầu tư|Chi tiết TK 511 phần bán BĐSĐT, trừ TK 632 tương ứng
#c
Hóa đơn GTGT, hóa đơn bán hàng
Hợp đồng, đơn đặt hàng
Phiếu xuất kho (02-VT), biên bản giao nhận hàng
Biên bản nghiệm thu dịch vụ, khối lượng, bàn giao bất động sản
Bảng thanh toán hàng đại lý, ký gửi (01-BH)
Thẻ quầy hàng (02-BH), bảng kê bán lẻ
Phiếu thu (01-TT), giấy báo Có
#m
Bán được ghi Có, giảm trừ và kết chuyển ghi Nợ. Cuối kỳ số dư bằng 0.
Câu hỏi quyết định là "đã giao hàng, xong dịch vụ chưa", không phải "đã thu tiền chưa" hay "đã xuất hóa đơn chưa".
Doanh thu luôn là giá chưa thuế GTGT (phương pháp khấu trừ).
Đối chiếu doanh thu trên sổ với doanh thu trên tờ khai GTGT; lệch thì phải giải thích được.
@515
#g
Lãi tiền gửi, lãi cho vay, cổ tức được chia, lãi tỷ giá.
#s
?|tiền lãi, cổ tức, lãi tỷ giá, lãi bán chứng khoán
#n
a|Các loại doanh thu tài chính|Phản ánh doanh thu tiền lãi, cổ tức, lợi nhuận được chia và doanh thu tài chính khác:
- Tiền lãi: cho vay, tiền gửi, bán trả chậm, trả góp, trái phiếu, tín phiếu; chiết khấu thanh toán được hưởng; chênh lệch giá mua, bán lại trái phiếu Chính phủ; mua lại trước hạn trái phiếu đã phát hành thấp hơn giá trị ghi sổ; lãi dồn tích phải trả của trái phiếu (nếu có) đến lúc mua lại.
- Cổ tức, lợi nhuận được chia bằng tiền hoặc tài sản phi tiền tệ của giai đoạn sau ngày đầu tư (giai đoạn trước thì giảm giá gốc khoản đầu tư; lãi dồn tích trước ngày mua do doanh nghiệp ước tính từ thông tin của bên nhận đầu tư).
- Lãi mua, bán chứng khoán; lãi chuyển nhượng vốn ở công ty con, liên doanh, liên kết, đầu tư khác.
- Thu nhập từ hoạt động đầu tư khác.
- Lãi tỷ giá phát sinh, đánh giá lại, bán ngoại tệ.
- Doanh thu tài chính khác.
b|Nhượng bán khoản đầu tư|Nhượng bán khoản đầu tư: doanh thu là phần giá bán lớn hơn giá vốn (giá trị ghi sổ). Nhận tài sản phi tiền tệ thì giá bán theo giá trị hợp lý.
c|Mua, bán ngoại tệ|Mua, bán ngoại tệ: doanh thu là chênh lệch lãi giữa giá bán và giá mua.
d|Lãi tiền gửi khi vốn hóa|Lãi tiền gửi không gồm lãi từ đầu tư tạm thời khoản vay riêng để xây dựng, sản xuất tài sản dở dang (được giảm trừ vào chi phí đi vay khi vốn hóa).
đ|Lãi cho vay, trả chậm|Lãi cho vay, bán trả chậm, trả góp chỉ ghi khi chắc chắn thu được và khoản gốc không phải lập dự phòng.
e|Lãi trước và sau ngày mua|Lãi từ cổ phiếu, trái phiếu: chỉ phần của giai đoạn sau ngày mua ghi doanh thu, phần trước ngày mua ghi giảm giá gốc khoản đầu tư.
g|Cổ tức bằng cổ phiếu|Nhận cổ tức bằng cổ phiếu, hoặc bên nhận đầu tư dùng vốn khác, quỹ, lợi nhuận để tăng vốn điều lệ: công ty cổ phần chỉ theo dõi số cổ phiếu tăng, doanh nghiệp khác chỉ theo dõi giá trị phần vốn tăng trên thuyết minh; không ghi doanh thu, không tăng giá trị đầu tư, trừ doanh nghiệp nhà nước có quy định khác.
#v
14|24, 25|Tiền lãi ghi theo thời gian và lãi suất thực tế. Cổ tức ghi khi có quyền được nhận.|Cuối kỳ phải ghi lãi dồn tích vào 515 dù ngân hàng chưa trả.
14|27|Lãi dồn tích trước ngày mua khoản đầu tư không phải doanh thu của người mua.|Lãi của thời gian trước ngày mua ghi giảm giá trị khoản đầu tư, không ghi 515.
16|10|Lãi đầu tư tạm thời của khoản vay riêng để xây dựng được trừ vào chi phí đi vay vốn hóa.|Khoản lãi này ghi giảm 241, không ghi 515.
10|13|Lãi, lỗ tỷ giá ghi vào kỳ có thay đổi tỷ giá.|Lãi tỷ giá ghi Có 515, gồm cả lãi do đánh giá lại cuối kỳ.
07|7|Theo giá gốc, chỉ phần lợi nhuận được chia sau ngày đầu tư mới là thu nhập.|Lợi nhuận của giai đoạn trước ngày đầu tư ghi giảm TK 222, không ghi 515.
#e
*Mua trái phiếu đã có sẵn tiền lãi|Mua trái phiếu 1.030 triệu, trong đó 30 triệu là lãi đã tích lũy trước ngày mua. Đến kỳ nhận 90 triệu tiền lãi.
1282:1030>112:1030|Giá mua gồm cả phần lãi của người bán.
112:90>1282:30,515:60|30 triệu là thu hồi giá mua, chỉ 60 triệu là doanh thu.
=TK 1282 còn 1.000 triệu. Ghi cả 90 triệu vào 515 là sai VAS 14.
#b
B02|22|Doanh thu hoạt động tài chính|Số kết chuyển TK 515 sang TK 911. Lãi, lỗ đánh giá lại ngoại tệ cuối kỳ trình bày số thuần
#c
Giấy báo Có, thông báo lãi tiền gửi, sao kê ngân hàng
Hợp đồng cho vay, bảng tính lãi
Thông báo chia cổ tức, lợi nhuận
Hợp đồng chuyển nhượng vốn, xác nhận giao dịch chứng khoán
Hợp đồng bán ngoại tệ, bảng tính chênh lệch tỷ giá
#m
"Tiền đẻ ra tiền" thì vào 515: lãi, cổ tức, chênh lệch đầu tư, tỷ giá. Phát sinh ghi Có, kết chuyển ghi Nợ, cuối kỳ bằng 0.
Bán cổ phiếu, vốn góp chỉ ghi phần lãi, không ghi cả giá bán.
Được chiết khấu thanh toán vì trả sớm là 515; mình cho khách chiết khấu thanh toán là 635.
Đối chiếu lãi tiền gửi với sao kê cả năm.
@521
#g
Chiết khấu thương mại, giảm giá, hàng bán bị trả lại.
#s
?|chiết khấu thương mại, giảm giá hàng bán, hàng bán bị trả lại
~5211|Chiết khấu thương mại|Phản ánh khoản giảm giá cho khách mua số lượng lớn.|Đã trừ ngay trên hóa đơn bán hàng thì doanh thu ghi theo giá đã giảm, không ghi 521. Chiết khấu thanh toán do trả sớm ghi 635.|Cuối kỳ khách đạt mức mua, được giảm 10 triệu, thuế GTGT 1 triệu.|5211:10,33311:1>131:11
~5212|Hàng bán bị trả lại|Phản ánh doanh thu của hàng khách trả lại do sai loại, kém chất lượng, vi phạm hợp đồng.|Phải ghi đồng thời hai việc: giảm doanh thu và nhập lại kho, giảm giá vốn.|Khách trả lại hàng giá bán 30 triệu, thuế GTGT 3 triệu.|5212:30,33311:3>131:33|Nhập lại kho hàng có giá vốn 21 triệu.|156:21>632:21
~5213|Giảm giá hàng bán|Phản ánh khoản giảm cho khách vì hàng kém phẩm chất, sai quy cách nhưng khách vẫn nhận.|Chỉ giảm doanh thu, không giảm giá vốn vì hàng không trả về.|Giảm giá lô hàng lỗi 5 triệu, thuế GTGT 0,5 triệu.|5213:5,33311:0.5>131:5.5
#n
a|Các khoản giảm trừ|Phản ánh các khoản giảm trừ doanh thu: chiết khấu thương mại, giảm giá hàng bán, hàng bán bị trả lại. Không ghi thuế được giảm trừ vào doanh thu, như thuế GTGT theo phương pháp trực tiếp.
b|Kỳ điều chỉnh giảm|Điều chỉnh giảm doanh thu:
- Phát sinh cùng kỳ tiêu thụ: giảm doanh thu kỳ phát sinh.
- Hàng bán kỳ trước, phát sinh trước khi phát hành báo cáo tài chính: giảm doanh thu của kỳ lập báo cáo (kỳ trước).
- Phát sinh sau khi phát hành báo cáo tài chính: giảm doanh thu kỳ phát sinh (kỳ sau).
c|Chiết khấu thương mại|Chiết khấu thương mại là giảm giá cho khách mua khối lượng hoặc giá trị lớn:
- Hóa đơn đã thể hiện giá sau chiết khấu: không dùng TK 521, ghi doanh thu theo giá đã trừ.
- Chưa thể hiện trên hóa đơn: ghi doanh thu theo giá chưa trừ và theo dõi riêng ở TK 521. Thường gặp khi mua nhiều lần mới đủ mức và số chiết khấu lớn hơn hóa đơn cuối; hoặc cuối kỳ nhà sản xuất mới biết số nhà phân phối đã bán.
d|Giảm giá hàng bán|Giảm giá hàng bán là giảm cho khách do hàng kém, mất phẩm chất, sai quy cách:
- Hóa đơn đã thể hiện giá đã giảm: không dùng TK 521.
- Chỉ ghi khoản giảm giá chấp thuận sau khi đã bán và phát hành hóa đơn.
đ|Hàng bán bị trả lại|Hàng bán bị trả lại: giá trị hàng khách trả do vi phạm cam kết, hợp đồng, hàng kém, mất phẩm chất, không đúng chủng loại, quy cách.
e|Chi tiết và kết chuyển|Theo dõi chi tiết theo từng khách hàng, từng loại hàng bán. Cuối kỳ kết chuyển toàn bộ sang TK 511 để xác định doanh thu thuần.
#v
14|3, 6|Doanh thu xác định sau khi trừ chiết khấu thương mại, giảm giá và hàng bán bị trả lại.|Ghi Nợ 521 trong kỳ, cuối kỳ chuyển sang 511 để ra doanh thu thuần.
23|6|Sự kiện sau ngày kết thúc năm cung cấp bằng chứng cho năm đó thì phải điều chỉnh báo cáo.|Hàng bán năm trước bị trả lại trước ngày phát hành báo cáo thì ghi giảm doanh thu năm trước.
21|56|Báo cáo kết quả kinh doanh phải có dòng các khoản giảm trừ.|Theo dõi riêng TK 521 để lấy số cho dòng này.
!|Chuẩn mực số 14 trừ cả chiết khấu thanh toán khi xác định doanh thu. Thông tư 99 ghi chiết khấu thanh toán cho khách vào chi phí tài chính 635, không ghi vào 521.
#e
*Khách trả lại hàng|Khách trả lại hàng đã mua: giá bán 30 triệu, thuế GTGT 3 triệu, giá vốn 21 triệu.
521:30,3331:3>131:33|Ghi giảm doanh thu và công nợ.
156:21>632:21|Nhập lại kho, ghi giảm giá vốn.
511:30>521:30|Cuối kỳ kết chuyển để ra doanh thu thuần.
=Hàng bán năm trước bị trả lại trước ngày phát hành báo cáo thì các bút toán này thuộc về năm trước.
#b
B02|02|Các khoản giảm trừ doanh thu|Số phát sinh Nợ TK 511 đối ứng Có TK 521
#c
Hóa đơn điều chỉnh, hóa đơn thay thế, hóa đơn trả lại hàng
Hợp đồng, chính sách chiết khấu, bảng tính doanh số
Biên bản giảm giá, biên bản trả lại hàng
Phiếu nhập kho (01-VT) hàng bị trả lại
#m
Ngược chiều với 511: phát sinh ghi Nợ, cuối kỳ kết chuyển ghi Có sang 511, số dư bằng 0.
Đã giảm ngay trên hóa đơn thì không dùng 521.
Hàng bị trả lại phải làm hai việc: giảm doanh thu (Nợ 521) và nhập lại kho, giảm giá vốn (Nợ 156 / Có 632).
Chiết khấu thương mại (mua nhiều) là 521; chiết khấu thanh toán (trả sớm) là 635.
@621
#g
Nguyên liệu, vật liệu dùng trực tiếp để làm ra sản phẩm.
#s
?|từng sản phẩm, công trình, đơn hàng
#n
a|Nội dung phản ánh|Phản ánh chi phí nguyên liệu, vật liệu dùng trực tiếp để sản xuất sản phẩm, thực hiện dịch vụ.
b|Vật liệu chính và phụ|Chỉ ghi nguyên liệu, vật liệu chính và phụ dùng trực tiếp trong kỳ, tính theo giá thực tế khi xuất dùng.
c|Tập hợp theo đối tượng|Trong kỳ tập hợp vào bên Nợ theo từng đối tượng nếu xác định được rõ khi xuất; không xác định được thì tập hợp chung.
d|Kết chuyển cuối kỳ|Cuối kỳ kết chuyển (nếu đã tập hợp riêng) hoặc phân bổ rồi kết chuyển (nếu tập hợp chung) vào TK 154 để tính giá thành. Tiêu thức phân bổ phải phù hợp đặc điểm sản xuất và yêu cầu quản lý.
đ|Thuế GTGT đầu vào|Thuế GTGT đầu vào được khấu trừ thì giá trị vật liệu không gồm thuế, không được khấu trừ thì gồm cả thuế.
e|Phần vượt mức bình thường|Phần vượt trên mức bình thường không tính vào giá thành mà kết chuyển ngay vào TK 632.
#v
02|7, 11|Vật liệu vượt mức bình thường không tính vào giá gốc sản phẩm.|Cuối kỳ phần trong mức chuyển 154, phần vượt mức chuyển thẳng 632.
02|13|Giá xuất tính theo phương pháp doanh nghiệp đã chọn.|Phương pháp tính giá xuất của TK 152 quyết định số ghi Nợ 621.
15|17|Vật liệu dùng cho công trình là chi phí trực tiếp của hợp đồng xây dựng.|Nhà thầu mở chi tiết 621 theo từng công trình, hợp đồng.
#e
*Vật liệu vượt định mức|Xuất 155 triệu vật liệu để sản xuất, trong đó 5 triệu vượt trên mức bình thường.
621:155>152:155|Tập hợp theo thực tế xuất dùng.
154:150,632:5>621:155|Chỉ phần bình thường vào giá thành.
=5 triệu lãng phí là chi phí ngay trong kỳ, không nằm chờ trong hàng tồn kho.
#b
B01|141|Hàng tồn kho|Gián tiếp: qua TK 154, 155 với phần chưa bán
B02|11|Giá vốn hàng bán|Gián tiếp: khi sản phẩm đã bán, hoặc phần vượt mức bình thường vào thẳng TK 632
#c
Phiếu xuất kho (02-VT), lệnh sản xuất, phiếu đề nghị lĩnh vật tư
Bảng phân bổ nguyên liệu, vật liệu, công cụ, dụng cụ (07-VT)
Bảng kê chi tiết vật tư còn lại cuối kỳ (04-VT)
Hóa đơn mua hàng (mua đưa thẳng vào sản xuất)
Định mức tiêu hao vật tư
#m
Xuất dùng ghi Nợ, dùng không hết nhập lại hoặc kết chuyển ghi Có. Cuối kỳ số dư bằng 0.
Vật liệu nằm trong sản phẩm là 621; dầu mỡ, vật tư phục vụ máy và phân xưởng là 627.
So thực tế với định mức: phần vượt đẩy sang 632, không đưa vào giá thành.
Tài khoản này không có dòng riêng trên báo cáo tài chính.
@622
#g
Lương và khoản theo lương của công nhân trực tiếp sản xuất.
#s
?|từng sản phẩm, công trình, đơn hàng
#n
a|Nội dung phản ánh|Phản ánh chi phí nhân công trực tiếp trong công nghiệp, xây lắp, nông, lâm, ngư nghiệp, dịch vụ. Gồm lương, tiền công, phụ cấp, các khoản trích theo lương (BHXH, BHYT, KPCĐ, BHTN) của lao động trực tiếp, cả lao động thuê ngoài theo từng loại công việc.
b|Không gồm lương quản lý, bán hàng|Không ghi lương, phụ cấp của nhân viên quản lý phân xưởng, quản lý doanh nghiệp, bán hàng.
c|Riêng ngành xây lắp|Riêng xây lắp, không ghi vào đây lương, phụ cấp của công nhân điều khiển, phục vụ máy thi công và khoản trích bảo hiểm, kinh phí công đoàn của công nhân trực tiếp xây lắp, điều khiển, phục vụ máy, nhân viên phân xưởng.
d|Chi tiết theo đối tượng|Mở chi tiết theo đối tượng tập hợp chi phí.
đ|Phần vượt mức bình thường|Phần vượt trên mức bình thường không tính vào giá thành mà kết chuyển ngay vào TK 632.
#v
02|7, 11|Nhân công trực tiếp là chi phí chế biến, phần trên mức bình thường thì không.|Phần bình thường chuyển 154, phần vượt mức chuyển thẳng 632.
15|17|Nhân công tại công trường là chi phí trực tiếp của hợp đồng.|Nhà thầu tập hợp 622 theo từng công trình.
#e
*Lương trong thời gian ngừng máy|Lương công nhân trực tiếp 100 triệu, trong đó 8 triệu là tiền lương ngừng việc vượt mức bình thường.
622:100>334:100|Tập hợp lương phải trả.
154:92,632:8>622:100|Phần vượt mức không vào giá thành.
=Giá thành chỉ có 92 triệu nhân công, 8 triệu vào chi phí trong kỳ.
#b
B01|141|Hàng tồn kho|Gián tiếp: qua TK 154, 155 với phần chưa bán
B02|11|Giá vốn hàng bán|Gián tiếp: khi sản phẩm, dịch vụ đã bán, hoặc phần vượt mức bình thường vào thẳng TK 632
#c
Bảng thanh toán tiền lương (01-LĐTL), làm thêm giờ (03-LĐTL), thuê ngoài (04-LĐTL)
Bảng phân bổ tiền lương và các khoản trích theo lương (08-LĐTL)
Hợp đồng giao khoán (05-LĐTL), biên bản nghiệm thu giao khoán (06-LĐTL)
Bảng chấm công, phiếu theo dõi sản lượng
#m
Tính lương ghi Nợ 622 / Có 334, 338; cuối kỳ kết chuyển sang 154, số dư bằng 0.
Hỏi: người này trực tiếp làm ra sản phẩm không? Có là 622, quản đốc là 627, bán hàng 641, văn phòng 642.
Xây lắp nhớ ngoại lệ: lương thợ vào 622 nhưng bảo hiểm của thợ vào 627.
Tổng phân bổ vào 622, 623, 627, 641, 642 phải bằng tổng bảng lương.
@623
#g
Chi phí xe, máy thi công của nhà thầu xây lắp.
#s
6231|Dùng để phản ánh lương chính, lương phụ, phụ cấp lương phải trả cho công nhân trực tiếp điều khiển xe, máy thi công, phục vụ máy thi công như: Vận chuyển, cung cấp nhiên liệu, vật liệu... cho xe, máy thi công. Tài khoản này không phản ánh khoản trích bảo hiểm xã hội, bảo hiểm y tế, kinh phí công đoàn theo quy định hiện hành được tính trên lương của công nhân sử dụng xe, máy thi công. Các khoản trích này được phản ánh vào Tài khoản 627 - Chi phí sản xuất chung.|Lương lái máy thi công 18 triệu.|6231:18>334:18
6232|Dùng để phản ánh chi phí nhiên liệu (xăng, dầu, mỡ...), vật liệu khác phục vụ xe, máy thi công.|Xuất dầu chạy máy thi công 12 triệu.|6232:12>152:12
6233|Dùng để phản ánh công cụ, dụng cụ lao động liên quan tới hoạt động của xe, máy thi công.|Xuất dụng cụ dùng cho máy thi công 3 triệu.|6233:3>153:3
6234|Dùng để phản ánh chi phí khấu hao xe, máy thi công sử dụng vào hoạt động xây lắp công trình.|Khấu hao máy thi công 15 triệu.|6234:15>2141:15
6237|Dùng để phản ánh chi phí dịch vụ mua ngoài như thuê ngoài sửa chữa xe, máy thi công; tiền mua bảo hiểm xe, máy thi công; chi phí điện, nước, tiền thuê TSCĐ, chi phí trả cho nhà thầu phụ...|Thuê ngoài sửa máy thi công 8 triệu, thuế GTGT 0,8 triệu.|6237:8,1331:0.8>331:8.8
6238|Dùng để phản ánh các chi phí bằng tiền phục vụ cho hoạt động của xe, máy thi công.|Chi tiền mặt 2 triệu phục vụ máy thi công.|6238:2>111:2
#n
a|Khi nào dùng TK 623|Tập hợp và phân bổ chi phí xe, máy thi công phục vụ trực tiếp xây lắp khi thi công hỗn hợp, vừa thủ công vừa bằng máy.
b|Thi công hoàn toàn bằng máy|Thi công hoàn toàn bằng máy thì không dùng TK 623 mà ghi thẳng vào TK 621, 622, 627.
c|Bảo hiểm và phần vượt mức|Không ghi khoản trích BHXH, BHYT, KPCĐ, BHTN tính trên lương công nhân sử dụng máy. Phần chi phí vượt mức bình thường không tính vào giá thành mà kết chuyển ngay vào TK 632.
#v
15|17|Khấu hao máy, chi phí vận chuyển, thuê máy là chi phí trực tiếp của hợp đồng xây dựng.|Tập hợp hoặc phân bổ 623 cho từng công trình.
02|11|Chi phí trên mức bình thường không tính vào giá gốc.|Phần chi phí máy vượt mức bình thường chuyển thẳng 632.
#e
*Máy dùng chung cho hai công trình|Lương lái máy 18 triệu, dầu 12 triệu. Máy chạy công trình A 60 giờ, công trình B 40 giờ.
623:30>334:18,152:12|Tập hợp chi phí máy trong tháng.
154:30>623:30|Kết chuyển: A 30 x 60% = 18 triệu, B 12 triệu.
=Mỗi hợp đồng chịu đúng phần chi phí trực tiếp của mình, làm căn cứ tính lãi, lỗ từng công trình.
#b
B01|141|Hàng tồn kho|Gián tiếp: qua TK 154 với công trình dở dang
B02|11|Giá vốn hàng bán|Gián tiếp: khi công trình đã bàn giao, hoặc phần vượt mức bình thường vào thẳng TK 632
#c
Nhật trình, phiếu theo dõi ca xe, máy thi công
Phiếu xuất kho (02-VT) nhiên liệu, hóa đơn xăng dầu
Bảng thanh toán tiền lương (01-LĐTL) thợ lái, phục vụ máy
Bảng tính và phân bổ khấu hao (06-TSCĐ)
Hợp đồng, hóa đơn thuê máy
#m
Chỉ dành cho doanh nghiệp xây lắp thi công hỗn hợp.
Gom vào ghi Nợ, phân bổ cho từng công trình theo số ca máy ghi Có, cuối kỳ bằng 0.
Lương thợ lái máy vào 623 nhưng bảo hiểm của họ vào 627.
Đối chiếu nhiên liệu xuất dùng với số ca máy trên nhật trình.
@627
#g
Chi phí chung của phân xưởng, đội sản xuất.
#s
6271|Phản ánh các khoản tiền lương, các khoản phụ cấp phải trả cho nhân viên quản lý phân xưởng, bộ phận sản xuất; Tiền ăn giữa ca của nhân viên quản lý phân xưởng, bộ phận sản xuất; Khoản trích bảo hiểm xã hội, bảo hiểm y tế, kinh phí công đoàn, bảo hiểm thất nghiệp,... được tính theo tỷ lệ quy định hiện hành trên tiền lương phải trả cho nhân viên phân xưởng, bộ phận, tổ, đội sản xuất...|Lương quản đốc phân xưởng 20 triệu.|6271:20>334:20
6272|Phản ánh chi phí nguyên liệu, vật liệu xuất dùng cho phân xưởng, như vật liệu dùng để sửa chữa, bảo dưỡng TSCĐ, công cụ, dụng cụ thuộc phân xưởng quản lý và sử dụng, chi phí lán trại tạm thời...|Xuất vật liệu bảo dưỡng máy ở phân xưởng 6 triệu.|6272:6>152:6
6273|Phản ánh chi phí về công cụ, dụng cụ xuất dùng cho hoạt động quản lý của phân xưởng, bộ phận, tổ, đội sản xuất...|Xuất dụng cụ cho phân xưởng 4 triệu, dùng một lần.|6273:4>153:4
6274|Phản ánh chi phí khấu hao TSCĐ dùng trực tiếp cho hoạt động sản xuất sản phẩm, thực hiện dịch vụ và TSCĐ dùng chung cho hoạt động của phân xưởng, bộ phận, tổ, đội sản xuất...|Khấu hao máy ở phân xưởng 25 triệu.|6274:25>2141:25
6275|Phản ánh các khoản chi phí thuế, phí, lệ phí liên quan trực tiếp đến phân xưởng, bộ phận, tổ, đội sản xuất,... phục vụ cho sản xuất sản phẩm, thực hiện dịch vụ như: tiền thuê đất, thuế tài nguyên, phí bảo vệ môi trường...|Tiền thuê đất của phân xưởng 9 triệu.|6275:9>3337:9
6277|Phản ánh các chi phí dịch vụ mua ngoài phục vụ cho hoạt động của phân xưởng, bộ phận sản xuất như: Chi phí sửa chữa, chi phí thuê ngoài, chi phí điện, nước, điện thoại, tiền thuê TSCĐ, chi phí trả cho nhà thầu phụ (đối với doanh nghiệp xây lắp).|Tiền điện phân xưởng 10 triệu, thuế GTGT 1 triệu.|6277:10,1331:1>331:11
6278|Phản ánh các chi phí bằng tiền ngoài các chi phí đã kể trên phục vụ cho hoạt động của phân xưởng, bộ phận, tổ, đội sản xuất.|Chi tiền mặt 3 triệu cho việc chung của phân xưởng.|6278:3>111:3
#n
a|Nội dung phản ánh|Phản ánh chi phí phục vụ sản xuất, kinh doanh chung ở phân xưởng, bộ phận, đội, công trường: lương nhân viên quản lý phân xưởng, khấu hao TSCĐ dùng trực tiếp để sản xuất, khoản trích BHXH, BHYT, KPCĐ, BHTN của nhân viên phân xưởng, chi phí trực tiếp khác.
b|Riêng ngành xây lắp|Riêng xây lắp gồm cả: khoản trích bảo hiểm, kinh phí công đoàn của công nhân xây lắp, sử dụng máy thi công, nhân viên quản lý đội; khấu hao TSCĐ của bộ phận sản xuất; chi phí đi vay được vốn hóa vào tài sản đang sản xuất dở dang; chi phí khác của đội.
c|Ngành được dùng|Chỉ dùng ở doanh nghiệp sản xuất công nghiệp, nông, lâm, ngư nghiệp, xây dựng cơ bản, giao thông, bưu điện, du lịch, dịch vụ.
d|Chi tiết theo phân xưởng|Hạch toán chi tiết theo từng phân xưởng, bộ phận, tổ, đội.
đ|Tách cố định và biến đổi|Tách chi phí cố định và biến đổi:
- Cố định (bảo dưỡng máy, nhà xưởng, quản lý hành chính phân xưởng): phân bổ theo công suất bình thường, là số lượng đạt mức trung bình trong điều kiện sản xuất bình thường.
- Sản xuất cao hơn công suất bình thường: phân bổ theo chi phí thực tế.
- Sản xuất thấp hơn: chỉ phân bổ theo công suất bình thường, phần còn lại ghi vào giá vốn hàng bán.
- Biến đổi (vật liệu, nhân công gián tiếp): phân bổ hết theo chi phí thực tế.
e|Phân bổ nhiều sản phẩm|Một quy trình ra nhiều loại sản phẩm mà không tách được chi phí: phân bổ theo tiêu thức phù hợp, nhất quán giữa các kỳ.
g|Kết chuyển cuối kỳ|Cuối kỳ tính toán, phân bổ, kết chuyển vào bên Nợ TK 154.
h|Không dùng cho thương mại|Không dùng cho hoạt động kinh doanh thương mại.
#v
02|7, 8|Phần biến đổi tính hết theo chi phí thực tế. Phần cố định tính theo công suất bình thường.|Phải tách 627 thành cố định và biến đổi. Sản xuất dưới công suất thì phần cố định thừa vào 632.
02|9|Một quy trình ra nhiều sản phẩm thì phân bổ theo tiêu thức phù hợp, nhất quán.|Tiêu thức chia 627 cho từng sản phẩm không được đổi tùy ý giữa các kỳ.
03|29|Khấu hao vào chi phí, trừ khi tính vào giá trị tài sản khác.|Khấu hao máy móc phân xưởng ghi Nợ 627, qua đó nằm trong giá thành.
15|18|Chi phí chung của nhiều hợp đồng xây dựng phân bổ theo mức hoạt động bình thường.|Nhà thầu chia 627 cho các công trình theo cách hợp lý, thống nhất.
#e
*Phân bổ cho hai sản phẩm|Sản xuất chung 90 triệu, phân bổ theo giờ máy. Sản phẩm A 200 giờ, sản phẩm B 100 giờ. Xưởng chạy đủ công suất.
154:90>627:90|A: 90 x 200 : 300 = 60 triệu. B: 30 triệu.
=Kỳ sau vẫn phải dùng giờ máy. Đổi sang tiêu thức khác mà không có lý do là vi phạm tính nhất quán.
#b
B01|141|Hàng tồn kho|Gián tiếp: qua TK 154, 155 với phần chưa bán
B02|11|Giá vốn hàng bán|Gián tiếp: khi sản phẩm đã bán; phần cố định không phân bổ được vào thẳng TK 632
#c
Bảng tính và phân bổ khấu hao TSCĐ (06-TSCĐ)
Bảng phân bổ tiền lương và các khoản trích theo lương (08-LĐTL)
Bảng phân bổ nguyên liệu, vật liệu, công cụ, dụng cụ (07-VT)
Hóa đơn điện, nước, sửa chữa của phân xưởng
Bảng phân bổ chi phí sản xuất chung
#m
Mọi chi phí trong phân xưởng không phải 621, 622 thì vào 627. Phát sinh ghi Nợ, phân bổ ghi Có, cuối kỳ bằng 0.
Ranh giới là cổng phân xưởng: trong là 627, ngoài là 641 hoặc 642.
Nhà máy chạy dưới công suất thì phần định phí dư vào 632, không dồn vào giá thành.
Công ty thương mại không có tài khoản này.
@632
#g
Giá vốn của hàng hóa, sản phẩm, dịch vụ đã bán.
#s
?|giá vốn hàng hóa, sản phẩm, dịch vụ, bất động sản đầu tư
#n
a|Nội dung phản ánh|Phản ánh giá vốn của sản phẩm, hàng hóa, dịch vụ, tài sản sinh học (trừ cây lâu năm cho sản phẩm định kỳ, súc vật làm việc là TSCĐ), BĐSĐT; giá thành sản phẩm xây lắp bán trong kỳ; và chi phí kinh doanh BĐSĐT (khấu hao, sửa chữa, cho thuê hoạt động, bán).
b|Dự phòng giảm giá hàng tồn kho|Dự phòng giảm giá hàng tồn kho tính theo số lượng tồn và phần giá trị thuần có thể thực hiện được nhỏ hơn giá gốc. Loại trừ hàng đã ký hợp đồng tiêu thụ (giá trị thuần không thấp hơn giá trị ghi sổ) chưa giao nếu chắc chắn khách không bỏ hợp đồng.
c|Hợp đồng có rủi ro lớn|Dự phòng hợp đồng có rủi ro lớn liên quan đến bán hàng tồn kho ghi vào giá vốn.
d|Hao hụt, mất mát|Hàng tồn kho hao hụt, mất mát tính ngay vào giá vốn sau khi trừ bồi thường (nếu có).
đ|Chi phí vượt mức bình thường|Chi phí nguyên vật liệu trực tiếp vượt mức bình thường, nhân công trực tiếp, sản xuất chung cố định không phân bổ vào giá thành: tính ngay vào giá vốn (sau khi trừ bồi thường), kể cả khi sản phẩm chưa bán.
e|Thuế được hoàn khi xuất bán|Thuế nhập khẩu, TTĐB, bảo vệ môi trường đã tính vào giá hàng mua mà được hoàn khi xuất bán: ghi giảm giá vốn.
g|Chi phí thuế không cho trừ|Chi phí không được trừ khi tính thuế TNDN nhưng đủ hóa đơn, chứng từ và hạch toán đúng: không ghi giảm chi phí kế toán, chỉ điều chỉnh khi quyết toán thuế TNDN.
#v
02|24, 25|Bán hàng thì giá gốc của hàng ghi vào chi phí cùng kỳ với doanh thu.|Có bút toán 511 thì phải có bút toán 632 trong cùng kỳ.
02|24|Tính vào chi phí: dự phòng tăng thêm, hao hụt sau khi trừ bồi thường, sản xuất chung không phân bổ.|Vì vậy 632 còn có các khoản không đi kèm doanh thu. Hoàn nhập dự phòng thì ghi giảm 632.
14|15|Doanh thu và chi phí của cùng một giao dịch ghi đồng thời.|Chưa đủ điều kiện ghi 511 thì cũng chưa ghi 632, hàng vẫn ở 157.
18|62|Hợp đồng có rủi ro lớn phải lập dự phòng.|Hợp đồng bán chắc chắn lỗ, liên quan hàng tồn kho: Nợ 632, Có 352.
#e
*Các khoản cùng vào giá vốn|Bán lô hàng giá gốc 140 triệu. Cuối năm lập thêm dự phòng 35 triệu, hao hụt kho doanh nghiệp chịu 3 triệu.
632:140>156:140|Cùng kỳ với doanh thu của lô hàng.
632:35>2294:35|Dự phòng tăng thêm so với năm trước.
632:3>1381:3|Hao hụt sau khi trừ bồi thường.
=Giá vốn 178 triệu, cao hơn giá gốc hàng đã bán 38 triệu. Đọc lãi gộp phải biết điều này.
#b
B02|11|Giá vốn hàng bán|Số phát sinh Có TK 632 đối ứng Nợ TK 911, không gồm giá trị còn lại, chi phí bán BĐSĐT
B02|21|Lãi/lỗ của hoạt động bán, thanh lý bất động sản đầu tư|Chi tiết TK 632 phần bán BĐSĐT, trừ vào doanh thu tương ứng
#c
Phiếu xuất kho (02-VT)
Bảng tính giá xuất kho, bảng tính giá thành
Bảng thanh toán hàng đại lý, ký gửi (01-BH)
Biên bản nghiệm thu công trình, dịch vụ
Biên bản tổng hợp kiểm kê (05-VT), biên bản xử lý hao hụt
Bảng tính dự phòng giảm giá hàng tồn kho
#m
Đi đôi với 511: có doanh thu thì phải có giá vốn, thiếu một vế là lãi sai.
Phát sinh ghi Nợ, hàng trả lại, hoàn nhập dự phòng và kết chuyển ghi Có, cuối kỳ bằng 0.
Tính lãi gộp từng mặt hàng: âm bất thường thì kiểm tra lại giá xuất kho.
Kiểm tra: tồn đầu + nhập - tồn cuối = xuất, khớp với giá vốn (nếu không xuất cho việc khác).
@635
#g
Lãi vay, lỗ đầu tư, lỗ tỷ giá, chiết khấu thanh toán cho khách.
#s
?|lãi vay, lỗ tỷ giá, lỗ bán chứng khoán, dự phòng đầu tư
#n
a|Các loại chi phí tài chính|Phản ánh chi phí, lỗ của hoạt động tài chính: đầu tư tài chính; chi phí mua chứng khoán kinh doanh; chi phí đi vay không được vốn hóa; lỗ chuyển nhượng, chi phí giao dịch bán khoản đầu tư; mua lại trước hạn trái phiếu đã phát hành cao hơn giá trị ghi sổ; dự phòng giảm giá chứng khoán kinh doanh, tổn thất đầu tư; lỗ tỷ giá khi bán ngoại tệ, đánh giá lại cuối kỳ; chiết khấu thanh toán cho người mua...
b|Chi tiết và khoản không ghi|Hạch toán chi tiết từng nội dung. Không ghi vào TK 635: chi phí sản xuất, cung cấp dịch vụ; bán hàng; quản lý doanh nghiệp; kinh doanh bất động sản; đầu tư xây dựng cơ bản; khoản được trang trải bằng nguồn kinh phí khác; chi phí khác.
c|Phân bổ chi phí đi vay|Chi phí phát hành trái phiếu, chi phí đi vay phân bổ dần theo kỳ hạn, ghi vào chi phí tài chính nếu phục vụ sản xuất, kinh doanh thông thường.
d|Lãi trái phiếu chuyển đổi|Lãi trái phiếu chuyển đổi = nợ gốc đầu kỳ x lãi suất trái phiếu tương tự không chuyển đổi, hoặc lãi suất đi vay phổ biến tại thời điểm phát hành (xem TK 343).
đ|Cổ tức ưu đãi là nợ|Cổ phiếu ưu đãi được phân loại là nợ phải trả thì cổ tức ưu đãi về bản chất là lãi vay, ghi vào chi phí tài chính.
#v
16|6, 7|Chi phí đi vay vào chi phí khi phát sinh, trừ phần được vốn hóa.|Phải xét vốn hóa trước. Phần đủ điều kiện vào 241 hoặc 154, còn lại vào 635.
16|4|Chi phí đi vay gồm lãi, phân bổ chiết khấu, phụ trội, chi phí thủ tục vay, chi phí thuê tài chính.|Phí thu xếp khoản vay phân bổ dần vào 635, không ghi vào 642.
10|13|Lỗ tỷ giá ghi vào kỳ có thay đổi tỷ giá.|Lỗ khi thanh toán và khi đánh giá lại cuối kỳ đều ghi Nợ 635.
03|16|Mua trả chậm: phần cao hơn giá trả ngay là chi phí theo kỳ hạn.|Lãi mua trả góp ghi từng kỳ: Nợ 635, Có 331. Không cộng vào nguyên giá hay giá hàng.
!|Chuẩn mực số 14 trừ chiết khấu thanh toán vào doanh thu. Thông tư 99 ghi khoản này vào 635.
#e
*Trả lãi khoản vay thường và vay xây dựng|Trong tháng trả lãi vay 22 triệu: 4 triệu vay vốn lưu động, 18 triệu vay xây nhà xưởng đủ điều kiện vốn hóa.
635:4,241:18>112:22|Tách theo mục đích khoản vay.
=Ghi cả 22 triệu vào 635 thì lãi kỳ này thấp đi 18 triệu và nguyên giá nhà xưởng thiếu 18 triệu.
#b
B02|23|Chi phí tài chính|Số phát sinh Có TK 635 đối ứng Nợ TK 911. Lãi, lỗ đánh giá lại ngoại tệ cuối kỳ trình bày số thuần
B02|24|Trong đó: Chi phí đi vay|Chi tiết TK 635 phần chi phí đi vay
#c
Giấy báo Nợ thu lãi, bảng tính lãi vay
Hợp đồng vay, chứng từ phí thu xếp khoản vay
Hợp đồng chuyển nhượng vốn, xác nhận giao dịch chứng khoán
Bảng tính chênh lệch tỷ giá, bảng tính dự phòng đầu tư
Hợp đồng, biên bản chiết khấu thanh toán
#m
Mặt trái của 515: lãi vay, lỗ đầu tư, lỗ tỷ giá, dự phòng đầu tư. Phát sinh ghi Nợ, cuối kỳ bằng 0.
Trả nợ vay: gốc vào Nợ 341, chỉ lãi vào 635.
Lãi vay xây dựng tài sản dở dang đủ điều kiện vốn hóa thì vào 241, 627, không vào 635.
Đối chiếu lãi vay cả năm với sao kê và bảng tính lãi của ngân hàng.
@641
#g
Chi phí để bán hàng, giao hàng, bảo hành, quảng cáo.
#s
6411|Phản ánh các khoản phải trả cho nhân viên bán hàng, nhân viên đóng gói, vận chuyển, bảo quản sản phẩm, hàng hóa,... bao gồm tiền lương, tiền ăn giữa ca, tiền công và các khoản trích bảo hiểm xã hội, bảo hiểm y tế, kinh phí công đoàn, bảo hiểm thất nghiệp, các khoản khen thưởng, phúc lợi cho nhân viên bộ phận bán hàng trong trường hợp doanh nghiệp không chỉ từ nguồn quỹ khen thưởng, phúc lợi mà hạch toán trực tiếp vào chi phí sản xuất kinh doanh trong kỳ...|Lương nhân viên bán hàng 30 triệu.|6411:30>334:30
6412|Phản ánh các chi phí vật liệu, bao bì xuất dùng cho việc giữ gìn, tiêu thụ sản phẩm, hàng hóa, dịch vụ, như chi phí vật liệu đóng gói sản phẩm, hàng hóa, chi phí vật liệu, nhiên liệu dùng cho bảo quản, bốc vác, vận chuyển sản phẩm, hàng hóa trong quá trình tiêu thụ, vật liệu dùng cho sửa chữa, bảo quản TSCĐ,... cho bộ phận bán hàng.|Xuất bao bì đóng gói hàng bán 5 triệu.|6412:5>152:5
6413|Phản ánh chi phí về công cụ, dụng cụ phục vụ cho quá trình tiêu thụ sản phẩm, hàng hóa như dụng cụ đo lường, phương tiện tính toán, phương tiện làm việc...|Xuất dụng cụ cho cửa hàng 3 triệu, dùng một lần.|6413:3>153:3
6414|Phản ánh chi phí khấu hao TSCĐ ở bộ phận bảo quản, bán hàng, như nhà kho, cửa hàng, bến bãi, phương tiện bốc dỡ, vận chuyển, phương tiện tính toán, đo lường, kiểm nghiệm chất lượng...|Khấu hao xe giao hàng 10 triệu.|6414:10>2141:10
6415|Phản ánh các khoản chi phí thuế, phí, lệ phí liên quan trực tiếp đến bộ phận bán hàng như: tiền thuê đất...|Tiền thuê đất của cửa hàng 6 triệu.|6415:6>3337:6
6417|Phản ánh các chi phí dịch vụ mua ngoài phục vụ cho bán hàng như chi phí thuê ngoài sửa chữa TSCĐ phục vụ trực tiếp cho khâu bán hàng, tiền thuê kho, thuê bãi, tiền thuê bốc vác, vận chuyển sản phẩm, hàng hóa đi bán, tiền trả hoa hồng cho đại lý bán hàng, cho đơn vị nhận ủy thác xuất khẩu...|Thuê xe chở hàng đi bán 5 triệu, thuế GTGT 0,5 triệu.|6417:5,1331:0.5>112:5.5
6418|Phản ánh các chi phí bằng tiền khác phát sinh trong khâu bán hàng ngoài các chi phí đã kể trên như chi phí tiếp khách ở bộ phận bán hàng, chi phí giới thiệu sản phẩm, hàng hóa, quảng cáo, chào hàng, chi phí hội nghị khách hàng...|Chi tiền mặt 7 triệu tổ chức hội nghị khách hàng.|6418:7>111:7
#n
a|Nội dung phản ánh|Phản ánh chi phí thực tế khi bán sản phẩm, hàng hóa, cung cấp dịch vụ: lương, phụ cấp, BHXH, BHYT, KPCĐ, BHTN của nhân viên bán hàng; chào hàng, giới thiệu, quảng cáo, hoa hồng; bảo quản, đóng gói, vận chuyển; bảo hành sản phẩm, công trình xây dựng; sửa chữa TSCĐ của bộ phận bán hàng...
b|Chi phí thuế không cho trừ|Chi phí không được trừ khi tính thuế TNDN nhưng đủ hóa đơn, chứng từ và hạch toán đúng: không ghi giảm chi phí kế toán, chỉ điều chỉnh khi quyết toán thuế TNDN.
c|Chi phí để có hợp đồng|Chi phí tăng thêm để có được hợp đồng với khách hàng thì phân bổ cho từng kỳ.
d|Chi tiết theo nội dung|Mở chi tiết theo nội dung: nhân viên, vật liệu, bao bì, dụng cụ, đồ dùng, khấu hao, dịch vụ mua ngoài, bằng tiền khác; có thể mở thêm. Cuối kỳ kết chuyển vào bên Nợ TK 911.
#v
02|11|Chi phí bán hàng không được tính vào giá gốc hàng tồn kho.|Lương nhân viên bán hàng, cước giao hàng cho khách vào 641, không cộng vào 155, 156.
14|15|Chi phí của giao dịch, kể cả bảo hành, ghi cùng kỳ với doanh thu.|Bán hàng có bảo hành thì trích dự phòng ngay kỳ bán: Nợ 641, Có 352.
04|42|Nhãn hiệu tự tạo ra không được ghi là tài sản.|Quảng cáo xây dựng thương hiệu ghi 641, không treo thành TSCĐ vô hình.
#e
*Giao hàng, quảng cáo và bảo hành|Trong tháng: cước giao hàng cho khách 5 triệu, quảng cáo thương hiệu 40 triệu, dự phòng bảo hành 12 triệu. Bỏ qua thuế GTGT.
641:45>112:45|Cước giao hàng không cộng vào giá hàng, quảng cáo không ghi thành TSCĐ vô hình.
641:12>3521:12|Chi phí bảo hành ghi cùng kỳ bán hàng.
=Cả 57 triệu là chi phí của kỳ, không nằm lại trong hàng tồn kho hay tài sản.
#b
B02|25|Chi phí bán hàng|Số phát sinh Có TK 641 đối ứng Nợ TK 911
#c
Hóa đơn quảng cáo, vận chuyển, thuê cửa hàng
Bảng phân bổ tiền lương và các khoản trích theo lương (08-LĐTL)
Bảng tính và phân bổ khấu hao (06-TSCĐ), phân bổ công cụ, dụng cụ (07-VT)
Hợp đồng, bảng tính hoa hồng bán hàng
Phiếu chi (02-TT), giấy đề nghị thanh toán (05-TT)
Bảng tính dự phòng bảo hành
#m
Chi để bán được hàng thì vào 641: từ lúc hàng sẵn sàng bán đến khi giao khách.
Phát sinh ghi Nợ, kết chuyển ghi Có, cuối kỳ bằng 0.
Cước chở hàng mua về là 156 (giá gốc); cước chở hàng đi bán là 641.
Khoản bị loại khi tính thuế vẫn để trên sổ, đánh dấu riêng để điều chỉnh trên tờ khai quyết toán.
@642
#g
Chi phí quản lý chung của doanh nghiệp.
#s
6421|Phản ánh các khoản phải trả cho cán bộ nhân viên quản lý doanh nghiệp, như tiền lương, các khoản phụ cấp, bảo hiểm xã hội, bảo hiểm y tế, kinh phí công đoàn, bảo hiểm thất nghiệp,... của Ban Giám đốc, nhân viên quản lý ở các phòng, ban của doanh nghiệp, các khoản khen thưởng, phúc lợi cho nhân viên quản lý trong trường hợp doanh nghiệp không chỉ từ nguồn quỹ khen thưởng, phúc lợi mà hạch toán trực tiếp vào chi phí sản xuất kinh doanh trong kỳ.|Lương ban giám đốc và phòng kế toán 50 triệu.|6421:50>334:50
6422|Phản ánh chi phí vật liệu xuất dùng cho công tác quản lý doanh nghiệp như văn phòng phẩm... vật liệu sử dụng cho việc sửa chữa TSCĐ, công cụ, dụng cụ...|Xuất vật liệu dùng cho văn phòng 2 triệu.|6422:2>152:2
6423|Phản ánh chi phí dụng cụ, đồ dùng văn phòng, phương tiện làm việc dùng cho công tác quản lý.|Xuất đồ dùng văn phòng 3 triệu, dùng một lần.|6423:3>153:3
6424|Phản ánh chi phí khấu hao TSCĐ dùng chung cho công tác quản lý doanh nghiệp như: Nhà cửa làm việc của các phòng ban, kho tàng, vật kiến trúc, phương tiện vận tải truyền dẫn, máy móc thiết bị quản lý dùng trên văn phòng...|Khấu hao nhà văn phòng 12 triệu.|6424:12>2141:12
6425|Phản ánh chi phí về thuế, phí và lệ phí như: lệ phí môn bài, tiền thuê đất,... và các khoản thuế, phí, lệ phí khác.|Tiền thuê đất của văn phòng 12 triệu.|6425:12>3337:12
6426|Phản ánh các khoản dự phòng nợ phải thu khó đòi, dự phòng tái cơ cấu doanh nghiệp...|Dự phòng nợ phải thu khó đòi 36 triệu.|6426:36>2293:36
6427|Phản ánh các chi phí dịch vụ mua ngoài phục vụ cho công tác quản lý doanh nghiệp như chi phí thuê TSCĐ, chi phí điện, nước...|Tiền điện văn phòng 6 triệu, thuế GTGT 0,6 triệu.|6427:6,1331:0.6>331:6.6
6428|Phản ánh các chi phí khác thuộc quản lý chung của doanh nghiệp, ngoài các chi phí đã kể trên, như: Chi phí hội nghị, tiếp khách ở bộ phận quản lý, công tác phí, tàu xe, khoản chi cho lao động nữ...|Quyết toán công tác phí 4 triệu từ tiền tạm ứng.|6428:4>141:4
#n
a|Nội dung phản ánh|Phản ánh chi phí quản lý chung: lương, phụ cấp, BHXH, BHYT, KPCĐ, BHTN của nhân viên quản lý; vật liệu văn phòng, công cụ lao động, khấu hao TSCĐ quản lý; tiền thuê đất của bộ phận quản lý, lệ phí môn bài; dự phòng nợ phải thu khó đòi, tái cơ cấu doanh nghiệp; dịch vụ mua ngoài (điện, nước, điện thoại, fax, bảo hiểm tài sản, cháy nổ...); bằng tiền khác (tiếp khách, hội nghị khách hàng...).
b|Chi phí thuế không cho trừ|Chi phí không được trừ khi tính thuế TNDN nhưng đủ hóa đơn, chứng từ và hạch toán đúng: không ghi giảm chi phí kế toán, chỉ điều chỉnh khi quyết toán thuế TNDN.
c|Chi tiết theo nội dung|Mở chi tiết theo từng nội dung chi phí; có thể mở thêm tài khoản cấp 2 theo yêu cầu quản lý. Cuối kỳ kết chuyển vào bên Nợ TK 911.
#v
02|11|Chi phí quản lý không được tính vào giá gốc hàng tồn kho.|Lương văn phòng, chi phí hành chính vào 642, không đưa vào 627 hay giá thành.
01|8|Thận trọng: phải lập dự phòng cho khoản có thể mất.|Dự phòng nợ phải thu khó đòi ghi Nợ 642, Có 2293. Hoàn nhập thì ghi giảm 642.
04|38, 48|Nghiên cứu, thành lập, đào tạo là chi phí, không phải TSCĐ vô hình.|Ghi vào 642 ngay, hoặc qua 242 phân bổ tối đa 3 năm.
18|75|Dự phòng tái cơ cấu chỉ gồm chi phí trực tiếp của tái cơ cấu.|Nợ 642, Có 352. Đào tạo lại nhân viên, tiếp thị thì không được tính vào dự phòng này.
#e
*Nợ khó đòi và đào tạo nhân viên|Khoản phải thu 120 triệu quá hạn 15 tháng, chi 10 triệu đào tạo nhân viên.
642:60>2293:60|Quá hạn từ 1 năm đến dưới 2 năm: 120 x 50%.
642:10>112:10|Đào tạo không phải TSCĐ vô hình.
=Doanh thu đã ghi của khoản nợ vẫn giữ nguyên, phần khó thu là chi phí.
#b
B02|26|Chi phí quản lý doanh nghiệp|Số phát sinh Có TK 642 đối ứng Nợ TK 911
#c
Hóa đơn điện, nước, internet, văn phòng phẩm, tiếp khách
Bảng phân bổ tiền lương và các khoản trích theo lương (08-LĐTL)
Bảng tính và phân bổ khấu hao (06-TSCĐ), phân bổ công cụ, dụng cụ (07-VT)
Phiếu chi (02-TT), giấy đề nghị thanh toán (05-TT), giấy thanh toán tạm ứng (04-TT)
Bảng tính dự phòng phải thu khó đòi
Quyết định công tác, chứng từ đi lại, lưu trú
#m
Chi phí của văn phòng, bộ máy chung thì vào 642. Phát sinh ghi Nợ, cuối kỳ bằng 0.
Phân ba nhà: phân xưởng 627, bán hàng 641, văn phòng 642.
Dự phòng nợ khó đòi vào 642, hoàn nhập thì ghi giảm 642, không ghi 711.
So sánh từng tháng: tháng nào vọt lên hoặc thiếu hẳn (điện, thuê nhà, khấu hao) thì kiểm tra lại.
@711
#g
Thu nhập ngoài hoạt động kinh doanh thông thường.
#s
?|thanh lý tài sản, tiền phạt được hưởng, tiền bồi thường
#n
a|Các khoản thu nhập khác|Phản ánh thu nhập ngoài hoạt động sản xuất, kinh doanh:
- Nhượng bán, thanh lý TSCĐ.
- Giá trị hợp lý tài sản được chia từ BCC cao hơn chi phí đầu tư xây dựng tài sản đồng kiểm soát.
- Lãi do đánh giá lại vật tư, hàng hóa, TSCĐ đưa đi góp vốn.
- Thu nhập từ bán và thuê lại tài sản.
- Thuế phải nộp khi bán hàng sau đó được giảm, được hoàn.
- Tiền phạt khách hàng vi phạm hợp đồng.
- Bồi thường của bên thứ ba cho tài sản bị tổn thất (như tiền bảo hiểm).
- Thu nợ khó đòi đã xóa sổ.
- Nợ phải trả không xác định được chủ nợ hoặc không phải trả.
- Tiền thưởng của khách hàng không tính trong doanh thu.
- Quà biếu, tặng bằng tiền, hiện vật, cổ phần, vốn góp (trừ khoản được ghi tăng vốn theo quyết định có thẩm quyền).
- Giá trị hàng khuyến mại không phải trả lại.
- Thu nhập khác.
b|Tiền phạt vi phạm hợp đồng|Tiền phạt vi phạm hợp đồng khi chắc chắn thu được:
- Bên bán: tiền phạt thu của bên mua ngoài giá trị hợp đồng là thu nhập khác.
- Bên mua: tiền phạt thu của bên bán ngoài giá trị hợp đồng là thu nhập khác; nếu vẫn nhận hàng và được trừ vào tiền phải thanh toán thì ghi giá trị hàng theo số thực trả sau khi trừ tiền phạt.
c|Tài sản được tặng, tài trợ|Được tài trợ, biếu, tặng tài sản phi tiền tệ, cổ phần, vốn góp chưa có giá: xác định theo giá thị trường, Hội đồng đánh giá của doanh nghiệp hoặc tổ chức thẩm định giá, và thuyết minh căn cứ.
#v
14|30|Thu nhập khác gồm thanh lý TSCĐ, tiền phạt, bảo hiểm bồi thường, nợ đã xóa nay thu được, nợ không ai đòi.|Đây là danh sách để phân biệt 711 với 511 và 515: khoản không thường xuyên.
03|38|Lãi, lỗ thanh lý TSCĐ là phần chênh lệch giữa thu nhập với chi phí thanh lý và giá trị còn lại.|Lãi thanh lý lên thu nhập khác, lỗ lên chi phí khác trên báo cáo kết quả kinh doanh.
18|27, 29|Không ghi tài sản tiềm tàng, chỉ ghi khi gần như chắc chắn.|Tiền phạt, bồi thường còn tranh chấp thì chưa ghi Có 711.
11|55|Mua doanh nghiệp rẻ hơn giá trị hợp lý thì sau khi xem lại, phần chênh lệch ghi ngay vào kết quả.|Phần chênh lệch còn lại của giao dịch mua rẻ ghi vào thu nhập khác.
#e
*Bán một máy cũ có lãi|Nguyên giá 500 triệu, hao mòn 380 triệu, bán 150 triệu, thuế GTGT 15 triệu.
214:380,811:120>211:500|Ghi giảm máy, giá trị còn lại 120 triệu.
112:165>711:150,3331:15|Tiền bán ghi thu nhập khác, không ghi 511.
=Lãi thanh lý 150 - 120 = 30 triệu.
#b
B02|31|Thu nhập khác|Số kết chuyển TK 711 sang TK 911. Thanh lý TSCĐ trình bày theo số thuần (lãi ở mã số 31)
#c
Biên bản thanh lý TSCĐ (02-TSCĐ), hóa đơn bán thanh lý
Biên bản phạt vi phạm hợp đồng, biên bản bồi thường
Thông báo bồi thường của công ty bảo hiểm
Quyết định hoàn, giảm thuế
Hợp đồng, biên bản tặng, tài trợ; biên bản đánh giá tài sản
Biên bản xử lý công nợ không phải trả
Phiếu thu (01-TT), giấy báo Có
#m
Thu nhập "bất thường", không từ bán hàng (511), không từ tài chính (515).
Phát sinh ghi Có, kết chuyển ghi Nợ, cuối kỳ bằng 0.
Bán thanh lý TSCĐ: tiền bán vào 711, giá trị còn lại vào 811, lên báo cáo chỉ hiện số thuần.
Thông thường vẫn chịu thuế TNDN, và bán thanh lý tài sản vẫn phải xuất hóa đơn.
@811
#g
Chi phí ngoài hoạt động kinh doanh thông thường.
#s
?|giá trị còn lại của tài sản thanh lý, tiền phạt phải nộp
#n
a|Các khoản chi phí khác|Phản ánh chi phí từ sự kiện, nghiệp vụ riêng biệt với hoạt động thông thường:
- Chi phí thanh lý, nhượng bán TSCĐ, cả chi phí đấu thầu thanh lý (tiền bán hồ sơ thầu ghi giảm chi phí này).
- Giá trị hợp lý tài sản được chia từ BCC nhỏ hơn chi phí đầu tư xây dựng tài sản đồng kiểm soát.
- Giá trị còn lại của TSCĐ bị tháo dỡ, di dời.
- Giá trị còn lại của TSCĐ thanh lý, nhượng bán (nếu có).
- Lỗ do đánh giá lại vật tư, hàng hóa, TSCĐ đưa đi góp vốn.
- Tiền phạt vi phạm hợp đồng, phạt hành chính.
- Chi phí khác.
b|Chi phí thuế không cho trừ|Chi phí không được trừ khi tính thuế TNDN nhưng đủ hóa đơn, chứng từ và hạch toán đúng: không ghi giảm chi phí kế toán, chỉ điều chỉnh khi quyết toán thuế TNDN.
#v
01|38|Chi phí khác nằm ngoài hoạt động thông thường, như thanh lý TSCĐ, tiền bị phạt vi phạm hợp đồng.|Dùng để phân biệt với 641, 642: việc riêng biệt, không thường xuyên mới vào 811.
03|38|Lỗ thanh lý TSCĐ tính trên giá trị còn lại và chi phí thanh lý.|Giá trị còn lại của TSCĐ thanh lý ghi Nợ 811.
17|3|Lợi nhuận kế toán và lợi nhuận tính thuế là hai số khác nhau.|Tiền phạt hành chính vẫn ghi 811 theo kế toán, chỉ cộng lại khi quyết toán thuế TNDN.
#e
*Bán máy lỗ và bị phạt hành chính|Máy còn giá trị 120 triệu (nguyên giá 500, hao mòn 380) bán được 100 triệu, thuế GTGT 10 triệu. Trong kỳ nộp phạt hành chính 6 triệu.
214:380,811:120>211:500|Giá trị còn lại vào chi phí khác.
112:110>711:100,3331:10|Tiền bán.
811:6>112:6|Tiền phạt vẫn là chi phí kế toán.
=Lỗ thanh lý 20 triệu. Khi tính thuế TNDN, 6 triệu tiền phạt không được trừ và là chênh lệch vĩnh viễn, không ghi thuế hoãn lại.
#b
B02|32|Chi phí khác|Số kết chuyển TK 811 sang TK 911. Thanh lý TSCĐ trình bày theo số thuần (lỗ ở mã số 32)
#c
Biên bản thanh lý TSCĐ (02-TSCĐ), hóa đơn chi phí thanh lý
Quyết định xử phạt hành chính, biên bản phạt hợp đồng
Giấy nộp tiền vào ngân sách nhà nước
Biên bản đánh giá tài sản góp vốn
Phiếu chi (02-TT), giấy báo Nợ
#m
Phát sinh ghi Nợ, kết chuyển ghi Có, cuối kỳ bằng 0.
Tiền phạt thuế, phạt hành chính, tiền chậm nộp vào 811 và thường không được trừ khi tính thuế TNDN.
Lập danh sách khoản không được trừ ngay khi ghi 811 để cuối năm điều chỉnh trên tờ khai quyết toán.
@821
#g
Thuế TNDN tính vào kết quả của kỳ: phần hiện hành và phần hoãn lại.
#s
8211|Phản ánh thuế TNDN phải nộp tính trên thu nhập chịu thuế của năm. Không có số dư cuối kỳ.
82111|Phản ánh chi phí thuế TNDN hiện hành theo Luật Thuế thu nhập doanh nghiệp.|Thuế TNDN phải nộp của năm 100 triệu.|82111:100>3334:100
82112|Phản ánh chi phí thuế TNDN bổ sung theo quy định về thuế tối thiểu toàn cầu.|Thuế TNDN bổ sung theo quy định thuế tối thiểu toàn cầu 40 triệu.|82112:40>3334:40
8212|Phản ánh thuế thu nhập hoãn lại phát sinh hoặc hoàn nhập trong năm, đối ứng với TK 243 và TK 347. Không có số dư cuối kỳ.|Phát sinh thuế thu nhập hoãn lại phải trả 10 triệu.|8212:10>347:10
#n
a|Nguyên tắc chung|Nguyên tắc chung:
- Phản ánh chi phí thuế TNDN hiện hành và hoãn lại trong năm, làm căn cứ xác định kết quả sau thuế.
- Thuế hiện hành gồm: thuế theo Luật thuế TNDN (thu nhập chịu thuế trong năm x thuế suất) và thuế bổ sung theo quy định thuế tối thiểu toàn cầu. Khi ghi khoản bổ sung này thì đồng thời ghi tài sản thuế thu nhập hoãn lại.
- Chi phí thuế hoãn lại phát sinh từ: ghi nhận thuế hoãn lại phải trả trong năm; hoàn nhập tài sản thuế hoãn lại các năm trước.
- Thu nhập thuế hoãn lại (ghi giảm chi phí) phát sinh từ: ghi nhận tài sản thuế hoãn lại trong năm; hoàn nhập thuế hoãn lại phải trả các năm trước.
b|Thuế TNDN hiện hành|Thuế TNDN hiện hành:
- Hằng quý ghi số tạm phải nộp vào chi phí. Cuối năm theo tờ khai quyết toán: tạm nộp thiếu thì ghi tăng, tạm nộp thừa thì ghi giảm phần chênh lệch.
- Sai sót không trọng yếu của năm trước: ghi tăng, giảm vào chi phí thuế hiện hành năm phát hiện.
- Sai sót trọng yếu: điều chỉnh hồi tố theo Chuẩn mực số 29.
- Cuối kỳ kết chuyển vào TK 911.
c|Thuế TNDN hoãn lại|Thuế TNDN hoãn lại:
- Cuối kỳ xác định theo Chuẩn mực số 17.
- Không ghi thuế hoãn lại phát sinh từ giao dịch ghi thẳng vào vốn chủ sở hữu.
- Cuối kỳ kết chuyển chênh lệch giữa bên Nợ và bên Có TK 8212 sang TK 911.
#v
17|40|Thuế hiện hành và thuế hoãn lại đều vào lãi, lỗ của kỳ, trừ phần liên quan khoản ghi thẳng vốn chủ.|Chi phí thuế TNDN bằng 8211 cộng hoặc trừ 8212, không chỉ là số thuế phải nộp.
17|9, 13|Ghi thuế hoãn lại phải trả và tài sản thuế hoãn lại theo chênh lệch tạm thời.|Tăng 347 thì Nợ 8212, tăng 243 thì Có 8212.
17|43|Thuế của khoản ghi thẳng vào vốn chủ sở hữu thì cũng ghi vào vốn chủ.|Sửa hồi tố vào 4211 thì phần thuế liên quan không qua 821 của năm nay.
29|23|Sai sót trọng yếu của năm trước phải điều chỉnh hồi tố.|Thuế TNDN năm trước sai trọng yếu thì sửa 4211. Sai không trọng yếu mới tính vào 8211 năm nay.
#e
*Thuế hiện hành và thuế hoãn lại|Lợi nhuận kế toán 400 triệu. Có 100 triệu chi phí trích trước, thuế cho trừ vào năm sau. Thuế suất 20%.
8211:100>3334:100|Thuế hiện hành: (400 + 100) x 20% = 100 triệu.
243:20>8212:20|Phần được khấu trừ năm sau: 100 x 20%.
=Chi phí thuế 100 - 20 = 80 triệu, đúng bằng 20% của lợi nhuận kế toán 400 triệu.
#b
B02|51|Chi phí thuế TNDN hiện hành|Số phát sinh Có TK 8211 đối ứng Nợ TK 911 (ghi giảm thì ghi số âm)
B02|52|Chi phí thuế TNDN hoãn lại|Số phát sinh Có TK 8212 đối ứng Nợ TK 911 (thu nhập thuế hoãn lại thì ghi số âm)
#c
Bảng tính thuế TNDN tạm tính từng quý
Tờ khai quyết toán thuế TNDN (kèm phụ lục)
Giấy nộp tiền vào ngân sách nhà nước
Bảng xác định tài sản thuế hoãn lại, thuế hoãn lại phải trả
Quyết định truy thu của cơ quan thuế
#m
Tính thuế ghi Nợ 8211 / Có 3334; nộp thuế ghi Nợ 3334, không ghi 821 lần nữa.
8211 là thuế phải nộp năm nay; 8212 là phần chênh do kế toán và thuế tính khác thời điểm.
Đối chiếu 8211 cả năm với số thuế phải nộp trên tờ khai quyết toán.
Không có thu nhập tính thuế thì không có 8211, nhưng vẫn phải nộp tờ khai quyết toán.
@911
#g
Nơi gom doanh thu và chi phí cuối kỳ để tính lãi, lỗ.
#s
?|từng loại hoạt động: sản xuất, kinh doanh; tài chính; hoạt động khác
#n
a|Các loại kết quả|Xác định và phản ánh kết quả hoạt động kinh doanh và hoạt động khác trong kỳ:
- Sản xuất, kinh doanh: doanh thu thuần trừ giá vốn hàng bán, chi phí bán hàng, chi phí quản lý doanh nghiệp.
- Tài chính: doanh thu tài chính trừ chi phí tài chính.
- Hoạt động khác: thu nhập khác trừ chi phí khác và chi phí thuế TNDN.
b|Đầy đủ, chi tiết từng hoạt động|Phản ánh đầy đủ, chính xác kết quả của kỳ; hạch toán chi tiết theo từng loại hoạt động (sản xuất, thương mại, dịch vụ, tài chính...), có thể chi tiết theo sản phẩm, ngành hàng, dịch vụ.
c|Kết chuyển số thuần|Doanh thu, thu nhập kết chuyển vào TK này là số thuần.
#v
01|6, 45|Doanh thu và chi phí phải phù hợp với nhau.|Trước khi kết chuyển sang 911 phải soát: có doanh thu mà thiếu giá vốn, thiếu trích trước hay không.
21|26, 56|Báo cáo kết quả kinh doanh có các dòng bắt buộc, chỉ bù trừ khi được phép.|Kết chuyển vào 911 theo từng loại, không trừ gộp trước, để đủ số liệu cho từng dòng.
29|27|Sửa sai sót trọng yếu năm trước không đưa vào kết quả năm nay.|Khoản sửa này đi thẳng vào 4211, không kết chuyển qua 911.
#e
*Kết chuyển cuối kỳ|Doanh thu thuần 500, giá vốn 300, chi phí bán hàng 50, quản lý 80, chi phí thuế TNDN 14 triệu.
511:500>911:500|Kết chuyển doanh thu thuần.
911:444>632:300,641:50,642:80,821:14|Kết chuyển chi phí theo từng loại, không trừ gộp.
911:56>421:56|Lãi sau thuế: 500 - 444.
=Trước khi kết chuyển, soát đã phân bổ, trích trước, khấu hao đủ chưa. Thiếu khoản nào thì 56 triệu là số sai.
#b
B02||Báo cáo kết quả hoạt động kinh doanh (toàn bộ)|Không có số dư nên không lên B01. Các bút toán kết chuyển vào TK 911 là nguồn số liệu để lập B02
B02|60|Lợi nhuận sau thuế thu nhập doanh nghiệp|Bằng số lãi, lỗ kết chuyển từ TK 911 sang TK 4212
#c
Chứng từ (phiếu) kế toán kết chuyển cuối kỳ
Bảng cân đối số phát sinh trước kết chuyển
Bảng tính kết quả kinh doanh theo hoạt động
#m
Nợ là chi phí, Có là doanh thu; chênh lệch chuyển sang 421. Cuối kỳ luôn bằng 0.
Thứ tự: 521 về 511, rồi doanh thu (511, 515, 711) sang Có 911, chi phí (632, 635, 641, 642, 811, 821) sang Nợ 911, cuối cùng ra 421.
Kết chuyển xong mọi tài khoản đầu 5, 6, 7, 8, 9 đều phải hết số dư. Còn số dư là kết chuyển thiếu.
Phần kết chuyển sang 421 phải bằng mã số 60 trên B02.
`.trim().split(/^@/m).slice(1).forEach(s => {
  const [so, ...d] = s.trim().split(/\r?\n/), o = KT.CD[so] = { g: '', n: [], v: [], k: '', e: { t: '', s: '', b: [], r: '' }, s: [], b: [], c: [], m: [] };
  let k;
  d.forEach(x => {
    if (x[0] === '#') k = x[1];
    else if (k === 'n') { if (x.startsWith('- ')) o.n[o.n.length - 1].y.push(x.slice(2)); else { const [a, h, ...t] = x.split('|'); o.n.push({ d: a, h, t: t.join('|'), y: [] }); } }
    else if (k === 'g') o.g = x;
    else if (k === 'e') { const i = x.indexOf('|'); if (x[0] === '*') { o.e.t = x.slice(1, i); o.e.s = x.slice(i + 1); } else if (x[0] === '=') o.e.r = x.slice(1); else o.e.b.push([...x.slice(0, i).split('>'), x.slice(i + 1)]); }
    else if (k === 'v' && x[0] === '!') o.k = x.slice(2);
    else o[k].push(k==='s'||k==='b'||k==='v' ? x.split('|') : x);
  });
});
