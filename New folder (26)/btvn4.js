let ask = prompt("Có yêu cầu gia hạn mới không? (có/không)")
let realBook = 0
let statusBook = 0
let sumBook = 0
let lostBook = 0
let noneBook = 0
if(ask == "có"){
    console.log("Tiếp tục nhập thông tin sách");
let bookID = prompt("Nhập mã sách: ");
console.log("Mã sách: ",bookID.toUpperCase());
let nameBook = prompt("Nhập tên sách: ")
console.log("Tên sách: ",nameBook.toUpperCase());
realBook = parseInt(prompt("Số lượng thực tế đang có trong kho (số nguyên ≥ 0):"))
console.log("Số lượng thực tế đang có trong kho: ",realBook);
statusBook = parseInt(prompt("Tình trạng sách: 1. Bình thường (có thể cho mượn) - 2. Mất (không còn trong kho)"))
console.log("Tình trạng sách: ",statusBook);
sumBook++
if(statusBook == 2){
    console.log("Sách không thể cho mượn");
    lostBook++
}else if(statusBook == 1 && realBook == 0){
    console.log("Sách hiện đang hết trong kho");
    noneBook++
}else if(statusBook == 1 && realBook >= 10){
    console.log("Sách tồn kho nhiều");
}else if(statusBook == 1 && realBook < 10 && realBook >0){
    console.log("Sách tồn kho bình thường");
}
}else if( ask == "không"){
    console.log("Kết thúc chương trình");
    console.log("Tổng số sách đã kiểm kê: ",sumBook);
    console.log("Số sách mất: ",lostBook);
    console.log("Số sách hiện hết trong kho: ",noneBook);
    process.exit();
} 