// B1: Tính tiền lương nhân viên
// input: Nhâp vào số ngày
// Process:Lương= luong1ngay*songay
// output: Hiển thị giá trị

let nhap = document.getElementById("soNgay");

document.getElementById("btnLuong").onclick = function () {
    let luong1Ngay = 100000;
    let tong = luong1Ngay * Number(nhap.value);
    document.getElementById("txtLuong").innerHTML =
    "Tổng lương: " + tong.toLocaleString("vi-VN") + " VNĐ";
}

// B2: Tính giá trị trung bình
// input: Nhâp vào 5 số
// Process:Trung bình = Tổng / 5
// output: Hiển thị giá trị

document.getElementById("btnTB").onclick = function () {
    let so1 = Number(document.getElementById("so1").value);
    let so2 = Number(document.getElementById("so2").value);
    let so3 = Number(document.getElementById("so3").value);
    let so4 = Number(document.getElementById("so4").value);
    let so5 = Number(document.getElementById("so5").value);
    let trungBinh = (so1 + so2 + so3 + so4 + so5) / 5;
    document.getElementById("txtTB").innerHTML =
        "Giá trị trung bình: " + trungBinh;
}

// Bài 3: Quy đổi tiền
// Input: Người dùng nhập số tiền USD
// Process: 1 USD = 23.500 VND - Tiền VND = USD * 23500
// Output: Hiển thị số tiền sau khi quy đổi

document.getElementById("btnQuyDoi").onclick = function () {
    let usd = Number(document.getElementById("usd").value);
    let tyGia = 23500;
    let vnd = usd * tyGia;
    document.getElementById("txtVND").innerHTML =
    "Số tiền sau khi quy đổi: " + vnd.toLocaleString("vi-VN") + " VND";
}

// Bài 4: Tính diện tích, chu vi hình chữ nhật
// Input: Nhập chiều dài, Nhập chiều rộng
// Process: Diện tích = dài * rộng, Chu vi = (dài + rộng) * 2
// Output: Hiển thị diện tích và chu vi

document.getElementById("btnHCN").onclick = function () {
    let chieuDai = Number(document.getElementById("chieuDai").value);
    let chieuRong = Number(document.getElementById("chieuRong").value);
    let dienTich = chieuDai * chieuRong;
    let chuVi = (chieuDai + chieuRong) * 2;
    document.getElementById("txtHCN").innerHTML =
        "Diện tích: " + dienTich +
        "<br>Chu vi: " + chuVi;
}

// Bài 5: Tính tổng 2 ký số
// Input: Nhập số có 2 chữ số
// Process: Lấy hàng chục = Math.floor(so / 10), Lấy hàng đơn vị = so % 10, Tính tổng = hàng chục + hàng đơn vị
// Output: Hiển thị tổng

document.getElementById("btnTong").onclick = function () {
    let so = Number(document.getElementById("so").value);
    let hangChuc = Math.floor(so / 10);
    let hangDV = so % 10;
    let tong = hangChuc + hangDV;
    document.getElementById("txtTong").innerHTML =
        "Tổng 2 ký số là: " + tong;
}