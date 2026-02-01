
let tongYeuCau = 0;
let soThanhCong = 0;
let soTuChoi = 0;
let soChoXetDuyet = 0;

while (true) {
    let coYeuCau = prompt(
        "Có yêu cầu đặt mượn trước mới không? (có/không)"
    );

    if (coYeuCau === null) break;

    coYeuCau = coYeuCau.trim().toLowerCase();

    if (coYeuCau === "không") {
        break; 
    }

    if (coYeuCau !== "có") {
        console.log("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    tongYeuCau++;

    let tenBanDoc = prompt("Nhập tên bạn đọc:");
    let maSach = prompt("Nhập mã sách muốn đặt trước:");
    let tenSach = prompt("Nhập tên sách (chỉ để tham khảo):");
    let soNgayCho = parseInt(prompt("Nhập số ngày dự kiến chờ (>=1):"));
    let uuTien = parseInt(
        prompt("Nhập mức ưu tiên (1 = SV, 2 = GV/NCS, 3 = Đặc cách):")
    );

    if (soNgayCho > 45) {
        soTuChoi++;
        console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
    }
    else if (uuTien === 3) {
        soThanhCong++;
        console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
    }
    else if (uuTien === 2 && soNgayCho <= 30) {
        soThanhCong++;
        console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
    }
    else if (uuTien === 1 && soNgayCho <= 21) {
        soThanhCong++;
        console.log("Đặt trước thành công");
    }
    else {
        soChoXetDuyet++;
        console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
    }
}

console.log("===== BÁO CÁO CUỐI CA =====");
console.log("Tổng số yêu cầu đã xử lý:", tongYeuCau);
console.log("Số yêu cầu đặt trước thành công:", soThanhCong);
console.log("Số yêu cầu bị từ chối:", soTuChoi);
console.log("Số yêu cầu chờ xét duyệt:", soChoXetDuyet); 