let ask = prompt("Có yêu cầu gia hạn mới không? (có/không)")
let giveDay = 0
let moreDay = 0
let sumCheck = 0
if(ask == "có"){
    console.log("Tiếp tục xử lý");
    let namePerson = prompt("Nhập tên người đọc: ");
console.log("Tên người trả: ",namePerson.toUpperCase());
let nameBook = prompt("Nhập tên sách: ")
console.log("Tên sách: ",nameBook.toUpperCase());
giveDay = parseInt(prompt("Nhập số ngày đã mượn sách hiện tại( >=1 ): "))
console.log("số ngày đã mượn sách hiện tại: ",giveDay);
moreDay = parseInt(prompt("Nhập số ngày muốn gia hạn thêm( >=1 ): "))
console.log("số ngày muốn gia hạn thêm: ",moreDay);
sumCheck = giveDay + moreDay
if(sumCheck > 60){
    console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
}else if(giveDay > 45 && giveDay <=60){
    console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
}else if(sumCheck > 30 && sumCheck <=45){
    console.log("Gia hạn bình thường");
}else if(sumCheck <= 30){
    console.log("Gia hạn thành công");
}
}else if(ask == "không"){
    console.log("Kết thúc chương trình");
    process.exit();
} 