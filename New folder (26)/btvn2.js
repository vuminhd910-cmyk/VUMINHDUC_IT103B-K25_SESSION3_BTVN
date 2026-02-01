let number = ""
do{
number = parseInt(prompt("Hôm nay có bao nhiêu lượt trả sách?"))
if(number < 0){
    alert("Số lượt mượn sách không hợp lệ, vui lòng nhập lại!")
}
}while(number < 0)
    let sumGive = number
    let giveDay = ""
    let lateDay = 0
while(number > 0){
let namePerson = prompt("Nhập tên người trả: ");
console.log("Tên người trả: ",namePerson.toUpperCase());
let nameBook = prompt("Nhập tên sách: ")
console.log("Tên sách: ",nameBook.toUpperCase());
giveDay = parseInt(prompt("Nhập số ngày mượn sách thực tế(1 -> 30): "))
number--
if(giveDay <= 14){
    console.log("Trả đúng hạn");
}else if(giveDay >= 15 && giveDay <= 21){
    console.log("Trả muộn nhẹ" + "Phạt nhắc nhở");
    lateDay++
}else if(giveDay >= 22 && giveDay <= 30){
    console.log("Quá hạn nghiêm trọng" + "Cần ghi biên bản phạt");
    lateDay++
}
}
console.log("Tổng số lượt trả sách: ",sumGive);
if(giveDay >=15 && giveDay <=30){
    console.log("Số lượt trả muộn là: ",lateDay);
} 