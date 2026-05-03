const qrcode=new QRCode(document.getElementById("qrcode"), {
    text: "https://github.com/PalaSk8",
    width: 128,
    height: 128,
    correctLevel: QRCode.CorrectLevel.H
});