
let tongPhanHoi = 0;
let knNghiemTrong = 0;
let knTrungBinh = 0;
let knNhe = 0;
let soDeXuat = 0;
let soPhanHoiTichCuc = 0;

while (true) {
    let coPhanHoi = prompt(
        "Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)"
    );

    if (coPhanHoi === null) break;

    coPhanHoi = coPhanHoi.trim().toLowerCase();

    if (coPhanHoi === "không") {
        break; 
    }

    if (coPhanHoi !== "có") {
        console.log("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    tongPhanHoi++;

    let tenBanDoc = "";
    while (tenBanDoc.trim() === "") {
        tenBanDoc = prompt("Nhập tên bạn đọc (không được để trống):");
    }

    let maThe = prompt("Nhập mã thẻ bạn đọc (có thể để trống):");

    let loai = parseInt(
        prompt("Nhập loại phản hồi (1 = Khiếu nại, 2 = Đề xuất, 3 = Phản hồi tích cực):")
    );

    let mucDo = 0;
    if (loai === 1) {
        mucDo = parseInt(
            prompt("Nhập mức độ nghiêm trọng (1 = Nhẹ, 2 = Trung bình, 3 = Nghiêm trọng):")
        );
    }

    let noiDung = prompt("Nhập nội dung ngắn gọn (chỉ để tham khảo):");

    if (loai === 1 && mucDo === 3) {
        knNghiemTrong++;
        console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
    }
    else if (loai === 1 && mucDo === 2) {
        knTrungBinh++;
        console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
    }
    else if (loai === 1 && mucDo === 1) {
        knNhe++;
        console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
    }
    else if (loai === 2) {
        soDeXuat++;
        console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
    }
    else if (loai === 3) {
        soPhanHoiTichCuc++;
        console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
    }
    else {
        console.log("→ Loại phản hồi không hợp lệ");
    }
}

console.log("===== BÁO CÁO CUỐI CA =====");
console.log("Tổng số phản hồi/khiếu nại đã xử lý:", tongPhanHoi);
console.log("Số khiếu nại nghiêm trọng (mức 3):", knNghiemTrong);
console.log("Số khiếu nại trung bình (mức 2):", knTrungBinh);
console.log("Số khiếu nại nhẹ (mức 1):", knNhe);
console.log("Số đề xuất cải thiện:", soDeXuat);
console.log("Số phản hồi tích cực:", soPhanHoiTichCuc); 