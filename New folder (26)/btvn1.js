let number = ""
do{
number = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"))
if(number < 0){
    alert("Số lượt mượn sách không hợp lệ, vui lòng nhập lại!")
}
}while(number < 0)
    let sumLent = number
    let lentDay = ""
while(number > 0){
let namePerson = prompt("Nhập tên người mượn: ");
console.log("Tên người mượn: ",namePerson.toUpperCase());
let nameBook = prompt("Nhập tên sách: ")
console.log("Tên sách: ",nameBook.toUpperCase());
lentDay = parseInt(prompt("Nhập số ngày mượn sách(1 -> 30): "))
number--
if(lentDay > 14){
    console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
}else if(lentDay <= 14){
    console.log("Mượn thành công");
}
    }
console.log("Tổng số lượt mượn hôm nay là: ",sumLent); 