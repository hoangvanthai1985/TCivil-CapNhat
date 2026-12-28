// Nội dung trang web TCivil. Sửa chữ, thêm video ở tệp này, không cần đụng index.html.
// Khi có video trên YouTube: thêm yt: "mã video", giay: mốc bắt đầu (giây). Có yt thì trang phát từ YouTube.

const PHAT_HANH = {            // Dùng khi không đọc được tệp phát hành
  url: "https://raw.githubusercontent.com/hoangvanthai1985/TCivil-CapNhat/main/phat-hanh.json",
  phienBan: "0.122.3",
  ngay: "26/12/2026",
  taiVe: "https://raw.githubusercontent.com/hoangvanthai1985/TCivil-CapNhat/ban-0.122.3/TCivil-CaiDat-0.122.3.exe",
  sha256: "fb8e1226b1cebcceb8c603c548f85e59b01d75a40e8f8b77ddc4862fd8d2805e",
  dungLuong: 16226895,
  noiDungMoi: [
    "Khối lượng: nền đắp cao trên đường cũ dùng khuôn áo đường mới, không còn tính cả chiều cao đắp là bù vênh. Công trình có đường cũ nằm dưới nền đắp cao cần bấm tính lại diện tích.",
    "Trắc ngang: vẽ lại vẫn giữ đường lún; giảm bề rộng mỗi bên thì mép đường tự nhiên được nội suy đúng.",
    "Trắc dọc: đổi phương án đường đỏ vẫn giữ cao độ thiết kế ở cọc cuối; nhập LandXML vẽ được trắc dọc theo đường tự nhiên trong tệp.",
    "Thoát nước: thêm dốc nước, bậc nước trên mái taluy, có tính thuỷ lực và bảng khối lượng.",
    "San nền: bấm 2 điểm trên bình đồ để lấy góc nghiêng ô lưới.",
    "Tuyến, cọc: tên các cọc sát nhau tự lùi ra để không chồng chữ.",
    "Câu hỏi của lệnh chọn sẵn ngay trên bảng bên trái, ít phải gõ ở dòng lệnh.",
    "Mỗi phần có nút Video hướng dẫn; mục Giới thiệu có trang web và nhóm Zalo hỗ trợ."
  ]
};

const LOAT_VIDEO = [
  { ten: "Bắt đầu", bai: [
    { so: "2.0", ten: "Giới thiệu TCivil", dai: 47, yt: "2p-MsTA9ZFI", giay: 0 },
    { so: "2.1", ten: "Cài đặt và cập nhật", dai: 38, yt: "2p-MsTA9ZFI", giay: 49 },
    { so: "2.2", ten: "Làm quen bảng bên trái", dai: 37, yt: "2p-MsTA9ZFI", giay: 90 } ] },
  { ten: "Khảo sát", bai: [
    { so: "1.1", ten: "Dựng mô hình địa hình", dai: 30, yt: "2HQZBDjajcY", giay: 33 },
    { so: "3.1", ten: "Vẽ đường đồng mức", dai: 32, yt: "GLXi2tkdtKs", giay: 0 },
    { so: "3.2", ten: "Khai báo địa chất", dai: 31, yt: "GLXi2tkdtKs", giay: 34 },
    { so: "3.3", ten: "Bình sai lưới đường chuyền", dai: 36, yt: "GLXi2tkdtKs", giay: 68 },
    { so: "3.4", ten: "So sánh hoàn công", dai: 31, yt: "GLXi2tkdtKs", giay: 107 } ] },
  { ten: "Tuyến và cọc", bai: [
    { so: "4.1", ten: "Tạo tuyến", dai: 38, yt: "eeu_R-yGMqk", giay: 0 },
    { so: "4.2", ten: "Đường cong và siêu cao", dai: 34, yt: "eeu_R-yGMqk", giay: 41 },
    { so: "4.3", ten: "Kiểm tra tuyến", dai: 34, yt: "eeu_R-yGMqk", giay: 78 },
    { so: "4.4", ten: "Phát sinh cọc", dai: 39, yt: "eeu_R-yGMqk", giay: 115 },
    { so: "4.5", ten: "Cao độ và nhóm cọc", dai: 38, yt: "eeu_R-yGMqk", giay: 157 } ] },
  { ten: "San nền", bai: [
    { so: "1.0", ten: "San nền trong 30 giây", dai: 30, yt: "2HQZBDjajcY", giay: 0 },
    { so: "1.2", ten: "Tạo lưới san nền", dai: 32, yt: "2HQZBDjajcY", giay: 65 },
    { so: "1.3", ten: "Tính đào đắp", dai: 28, yt: "2HQZBDjajcY", giay: 100 },
    { so: "1.4", ten: "Cân bằng đào đắp", dai: 28, yt: "2HQZBDjajcY", giay: 130 },
    { so: "1.5", ten: "Taluy quanh lô", dai: 34, yt: "2HQZBDjajcY", giay: 161 },
    { so: "1.6", ten: "Bảng và mặt cắt", dai: 37, yt: "2HQZBDjajcY", giay: 198 },
    { so: "1.7", ten: "Sửa lưới, chừa ao", dai: 31, yt: "2HQZBDjajcY", giay: 238 } ] },
  { ten: "Trắc dọc", bai: [
    { so: "5.1", ten: "Vẽ trắc dọc", dai: 33, giay: 0, yt: "mf3_SyJ3J8s" },
    { so: "5.2", ten: "Thiết kế đường đỏ", dai: 36, giay: 36, yt: "mf3_SyJ3J8s" },
    { so: "5.3", ten: "So sánh phương án", dai: 37, giay: 75, yt: "mf3_SyJ3J8s" } ] },
  { ten: "Trắc ngang", bai: [
    { so: "6.1", ten: "Vẽ trắc ngang", dai: 34, giay: 0, yt: "y8P3etJfWso" },
    { so: "6.2", ten: "Thiết kế mặt cắt, khuôn", dai: 39, giay: 36, yt: "y8P3etJfWso" },
    { so: "6.3", ten: "Địa vật trên trắc ngang", dai: 31, giay: 78, yt: "y8P3etJfWso" },
    { so: "6.4", ten: "Tường chắn, gia cố mái", dai: 37, giay: 112, yt: "y8P3etJfWso" },
    { so: "6.5", ten: "Tính lún nền đắp", dai: 37, giay: 152, yt: "y8P3etJfWso" } ] },
  { ten: "Khối lượng và in ấn", bai: [
    { so: "7.1", ten: "Tính diện tích đào đắp", dai: 33, giay: 0, yt: "sLJ8faK4j7A" },
    { so: "7.2", ten: "Bảng khối lượng", dai: 30, giay: 35, yt: "sLJ8faK4j7A" },
    { so: "7.3", ten: "Điều phối đất", dai: 28, giay: 68, yt: "sLJ8faK4j7A" },
    { so: "7.4", ten: "Bảng tiên lượng", dai: 27, giay: 99, yt: "sLJ8faK4j7A" },
    { so: "7.5", ten: "Chia tờ, in PDF", dai: 37, giay: 129, yt: "sLJ8faK4j7A" } ] },
  { ten: "Nút giao", bai: [
    { so: "8.1", ten: "Tạo nút giao", dai: 38, giay: 0, yt: "Y6QLjA2ZLbA" },
    { so: "8.2", ten: "Vuốt nối đường nhánh", dai: 33, giay: 40, yt: "Y6QLjA2ZLbA" },
    { so: "8.3", ten: "Kiểm tra vệt xe", dai: 32, giay: 76, yt: "Y6QLjA2ZLbA" } ] },
  { ten: "Thoát nước", bai: [
    { so: "9.1", ten: "Tạo mạng thoát nước", dai: 34, giay: 0, yt: "1_Z1F_8_zdQ" },
    { so: "9.2", ten: "Tính thủy lực", dai: 34, giay: 36, yt: "1_Z1F_8_zdQ" },
    { so: "9.3", ten: "Cao độ, trắc dọc cống", dai: 36, giay: 73, yt: "1_Z1F_8_zdQ" },
    { so: "9.4", ten: "Cống ngang, rãnh dọc", dai: 40, giay: 112, yt: "1_Z1F_8_zdQ" } ] },
  { ten: "An toàn giao thông", bai: [
    { so: "10.1", ten: "Vẽ vạch sơn", dai: 37, giay: 0, yt: "kLKcSI6kwdQ" },
    { so: "10.2", ten: "Biển báo và phòng hộ", dai: 45, giay: 40, yt: "kLKcSI6kwdQ" } ] },
  { ten: "Vệ tinh, 3D và AI", bai: [
    { so: "11.1", ten: "Chèn ảnh vệ tinh", dai: 31, giay: 0, yt: "VeBWjYP5UAY" },
    { so: "11.2", ten: "Xem mô hình 3D", dai: 39, giay: 34, yt: "VeBWjYP5UAY" },
    { so: "11.3", ten: "Hỏi trợ lý AI", dai: 43, giay: 76, yt: "VeBWjYP5UAY" } ] }
];

// ma: dùng làm địa chỉ, ví dụ .../#san-nen. Phần mềm trỏ tới các địa chỉ này nên đừng đổi.
const PHAN_HE = [
  { ma: "khao-sat", ten: "Khảo sát", cau: "Từ điểm đo dựng mô hình địa hình, rồi khai thác ngay trên đó.",
    y: ["Nhập điểm đo từ file, xem trước từng cột", "Lưới tam giác có đường ràng buộc, đường bao, hố địa hình", "Đồng mức làm trơn, ghi cao độ trên đường cái", "Khối lượng giữa hai mô hình, lưu vực, dòng chảy", "Địa chất, lỗ khoan, bình sai, so sánh hoàn công", "Nhập, xuất LandXML"],
    video: ["1.1", "3.1", "3.2", "3.3", "3.4"] },
  { ma: "tuyen", ten: "Tuyến", cau: "Vạch tuyến trên bình đồ, kéo đỉnh là tim tuyến vẽ lại.",
    y: ["Thiết kế theo TCVN 4054:2005 và TCVN 13592:2022", "Đường cong tròn, cong chuyển tiếp, siêu cao, mở rộng", "Kiểm tra bình đồ, trắc dọc, tầm nhìn, chỉ rõ chỗ chưa đạt", "Nhập, xuất file .ntd, đọc lại số liệu từ bản vẽ cũ", "Ranh giải phóng mặt bằng, thống kê thu hồi đất", "Hồ sơ Excel và thuyết minh Word"],
    video: ["4.1", "4.2", "4.3"] },
  { ma: "coc", ten: "Cọc", cau: "Phát sinh cọc cả tuyến, chèn cọc lẻ, lấy cao độ từ mô hình.",
    y: ["Cọc chi tiết, cọc đường cong, cọc Km và cọc H", "Chèn cọc bằng cách bấm trên tim hoặc dán danh sách lý trình", "Kiểm tra cọc trùng tên, quá sát, lệch tim", "Nhóm cọc để dùng lại khi chọn trắc ngang", "Bảng toạ độ cọc, file cắm tuyến cho máy toàn đạc"],
    video: ["4.4", "4.5"] },
  { ma: "trac-doc", ten: "Trắc dọc", cau: "Vẽ đường đỏ, bố trí cong đứng và so sánh phương án.",
    y: ["Trắc dọc tự nhiên theo cọc, đứt thước khi chênh cao lớn", "Đường đỏ bấm từng điểm đổi dốc hoặc lấy từ polyline có sẵn", "Nhiều phương án đường đỏ trên một tuyến", "Mẫu bảng tuỳ chỉnh: bật tắt, đổi tên, đổi thứ tự dòng", "Trích đoạn trắc dọc với tỷ lệ riêng"],
    video: ["5.1", "5.2", "5.3"] },
  { ma: "trac-ngang", ten: "Trắc ngang", cau: "Thiết kế một mặt cắt, áp cho cả dải cọc.",
    y: ["Phần xe chạy, lề, vỉa hè, rãnh, taluy, đánh cấp, vét bùn", "Khuôn áo đường, mặt đường cũ, địa vật", "Kiểm toán áo đường mềm TCCS 38:2022, bê tông xi măng TCCS 39:2022", "Ổn định mái taluy theo Bishop, lún nền đắp", "Tường chắn, gia cố mái kèm bảng khối lượng"],
    video: ["6.1", "6.2", "6.3", "6.4", "6.5"] },
  { ma: "khoi-luong", ten: "Khối lượng", cau: "Diện tích từng mặt cắt ra bảng, bảng ra Excel.",
    y: ["Diện tích đào, đắp, vét, khuôn theo công thức tự khai", "Bảng khối lượng theo cọc và bảng tổng hợp toàn tuyến", "Biểu đồ điều phối đất, cự ly vận chuyển", "Bảng tiên lượng có mã hiệu, xuất Excel", "Thống kê bán kính cong, độ dốc dọc"],
    video: ["7.1", "7.2", "7.3", "7.4"] },
  { ma: "san-nen", ten: "San nền", cau: "Chia lưới ô, tính đào đắp, tìm cao độ để đào vừa đủ đắp.",
    y: ["Lưới có góc nghiêng, đường bao bất kỳ, chừa ao và nhà", "Mặt thiết kế phẳng, dốc hoặc theo mô hình", "Tìm cao độ cân bằng theo hệ số đắp", "Taluy quanh lô, mái riêng cho từng đoạn, giật cơ", "Mặt cắt, bảng khối lượng, xuất Excel"],
    video: ["1.0", "1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7"] },
  { ma: "thoat-nuoc", ten: "Thoát nước", cau: "Mạng nước mưa, nước thải từ hố ga đến trắc dọc cống.",
    y: ["Phát sinh hố ga, ống theo tuyến; giếng thu dọc bó vỉa", "Thuỷ lực: lưu lượng cộng dồn, chọn đường kính và độ dốc", "Thiết kế cao độ đáy cống theo mặt đất", "Cống ngang, rãnh dọc, dốc nước, bậc nước, mặt cắt và khối lượng", "Trắc dọc thoát nước, bảng thống kê, chia tờ in"],
    video: ["9.1", "9.2", "9.3", "9.4"] },
  { ma: "nut-giao", ten: "Nút giao", cau: "Nút cùng mức và vòng xuyến, có bề mặt và khối lượng.",
    y: ["Bán kính bó vỉa, vỉa hè từng góc, làn rẽ phải", "Bề mặt nút vuốt nối các nhánh, đồng mức thiết kế", "Đảo giao thông, mở dải phân cách, hạ hè", "Mặt cắt, taluy, khối lượng trong nút", "Vệt xe quay, vuốt nối đường nhánh và hẻm"],
    video: ["8.1", "8.2", "8.3"] },
  { ma: "atgt", ten: "An toàn giao thông", ngan: "ATGT", cau: "Chọn vạch sơn, biển báo qua hình rồi đặt lên tuyến.",
    y: ["Vạch dọc, vạch ngang, mắt võng, mũi tên làn", "Trụ biển ghi lý trình, gắn biển từ thư viện có hình", "Cọc tiêu, hộ lan, cột Km và cọc H theo QCVN 41:2024", "Bảng thống kê vạch và biển, có hình kèm ý nghĩa"],
    video: ["10.1", "10.2"] },
  { ma: "xem-3d", ten: "Xem 3D", cau: "Dựng cả công trình thành mô hình rồi chạy xe dọc tuyến.",
    y: ["Gộp tuyến, nút giao, san nền, cống, vạch sơn, biển báo", "Chạy xe theo tốc độ chọn, đọc lý trình và độ dốc", "Bấm vào mô hình để xem toạ độ", "Vẽ mô hình 3D vào bản vẽ đúng toạ độ"],
    video: ["11.2"] }
];

const THEM = [
  { ma: "ve-tinh", ten: "Vệ tinh, bản đồ", cau: "Đưa ảnh vệ tinh, ảnh flycam, file quy hoạch và KML vào bản vẽ theo toạ độ VN-2000.", video: ["11.1"] },
  { ma: "in-an", ten: "In ấn", cau: "Chia tờ bình đồ, trắc dọc, trắc ngang theo khổ giấy, dùng khung tên của đơn vị, in ra một file PDF.", video: ["7.5"] },
  { ma: "ai", ten: "Trợ lý AI", cau: "Hỏi Claude, ChatGPT hoặc Antigravity về bản vẽ đang mở. Thay đổi nào cũng chờ bạn duyệt.", video: ["11.3"] }
];
