// Nội dung chữ cho App Store và Google Play. Dùng chung cho site/store.html (dán vào) và kiểm tra độ dài.
const DESCRIPTION = `MyFPS là ứng dụng dành cho sinh viên và phụ huynh FPT Polytechnic School, giúp theo dõi việc học mọi lúc, mọi nơi ngay trên điện thoại.

LỊCH HỌC VÀ LỊCH THI
• Xem lịch hôm nay, theo tuần hoặc theo khoảng thời gian tùy chọn
• Biết ngay buổi học tiếp theo, phòng học, giảng viên và đường dẫn học trực tuyến
• Lọc theo lớp, tìm kiếm lịch

KẾT QUẢ HỌC TẬP
• Điểm trung bình thang 10 và thang 4, số tín chỉ tích lũy
• Danh sách môn học kèm trạng thái từng môn
• Điểm các môn văn hóa phổ thông

ĐIỂM DANH
• Số buổi vắng và tỉ lệ vắng theo từng môn
• Trạng thái điểm danh của từng buổi học

HỌC PHÍ
• Số dư ví và các khoản cần nộp
• Lịch sử giao dịch theo từng tháng

BẢNG TIN VÀ HỖ TRỢ
• Tin nhà trường theo nhóm: Học tập, Hoạt động, Học phí
• Câu hỏi thường gặp và hotline của từng cơ sở

DÀNH CHO PHỤ HUYNH
• Theo dõi lịch học, điểm danh, kết quả học tập và học phí của con
• Đổi nhanh giữa hồ sơ các con trong cùng một tài khoản

Sinh viên đăng nhập bằng tài khoản FE ID. Phụ huynh đăng nhập bằng số điện thoại đã đăng ký với nhà trường.`;

const WHATS_NEW = 'Phiên bản đầu tiên của MyFPS: lịch học và lịch thi, điểm danh, kết quả học tập, học phí, bảng tin và hỗ trợ trong một ứng dụng, dành cho cả sinh viên và phụ huynh.';

const STORE_COPY = {
  ios: [
    ['Tên ứng dụng', 30, 'MyFPS'],
    ['Phụ đề', 30, 'Lịch học, điểm và học phí'],
    ['Văn bản quảng cáo', 170, 'Xem lịch học, điểm danh, kết quả học tập và học phí ngay trên điện thoại. Dành cho sinh viên và phụ huynh FPT Polytechnic School.'],
    ['Từ khóa', 100, 'fpt,polyschool,polytechnic,lịch học,lịch thi,điểm danh,bảng điểm,học phí,sinh viên,phụ huynh'],
    ['Mô tả', 4000, DESCRIPTION],
    ['Có gì mới', 4000, WHATS_NEW],
  ],
  play: [
    ['Tên ứng dụng', 30, 'MyFPS'],
    ['Mô tả ngắn', 80, 'Lịch học, điểm danh, điểm và học phí cho sinh viên, phụ huynh Polyschool.'],
    ['Mô tả đầy đủ', 4000, DESCRIPTION],
    ['Ghi chú phát hành', 500, WHATS_NEW],
  ],
};

if (typeof module !== 'undefined') module.exports = STORE_COPY;
