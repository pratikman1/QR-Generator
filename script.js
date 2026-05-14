const userInput = document.querySelector("#urlInput");
const generateBtn = document.querySelector("#generateBtn");
const qrImg = document.querySelector("#qrImage");

async function generateQr() {
  console.log("start");

  const data = userInput.value;
  const url = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${data}`;

  qrImg.src = url;
  if (data === "") {
      qrImg.src = "";
      alert("Please enter URL or text");
    }
    const response = await fetch(url);
}

generateBtn.addEventListener("click", function () {
  generateQr();
});
