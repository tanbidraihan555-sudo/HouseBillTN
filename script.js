
const canvas = document.getElementById("receiptCanvas");
const ctx = canvas.getContext("2d");

const fields = [
  "billNo",
  "billDate",
  "customerName",
  "customerAddress",
  "particulars",
  "amountWords",
  "paymentMethod",
  "amount"
];

let signatureImage = null;

const getValue = id =>
  document.getElementById(id).value.trim();

function formatDate(value) {
  if (!value) return "";

  const [year, month, day] = value.split("-");

  return `${day}-${month}-${year}`;
}

function drawText(text, x, y, font = "20px Arial",
                   color = "#222", align = "left") {

  ctx.save();

  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";

  ctx.fillText(String(text || ""), x, y);

  ctx.restore();
}

function drawLine(x1, y1, x2, y2) {
  ctx.beginPath();

  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);

  ctx.strokeStyle = "#a99a82";
  ctx.lineWidth = 1.3;

  ctx.stroke();
}

function drawBox(x, y, width, height) {
  ctx.beginPath();

  ctx.roundRect(x, y, width, height, 8);

  ctx.strokeStyle = "#a99a82";
  ctx.lineWidth = 1.5;

  ctx.stroke();
}

function money(value) {
  if (value === "") return "";

  return Number(value).toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}

function drawReceipt() {

  ctx.clearRect(0, 0, 1120, 790);

  // Plain off-white receipt background
  ctx.fillStyle = "#fffdf8";
  ctx.fillRect(0, 0, 1120, 790);

  // Outer border
  ctx.strokeStyle = "#c9bda7";
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 1080, 750);

  // Header
  ctx.fillStyle = "#17243c";
  ctx.beginPath();
  ctx.roundRect(300, 42, 520, 65, 12);
  ctx.fill();

  drawText(
    "RENT  RECEIPT",
    560,
    76,
    "bold 38px Georgia",
    "#ffffff",
    "center"
  );

  // Bill number and date
  drawBox(65, 125, 300, 48);
  drawBox(755, 125, 300, 48);

  drawText("Bill No.-", 80, 149, "bold 18px Arial");
  drawText(getValue("billNo"), 190, 149, "24px Arial");

  drawText("Date.-", 770, 149, "bold 18px Arial");
  drawText(
    formatDate(getValue("billDate")),
    855,
    149,
    "23px Arial"
  );

  // Company branding
  drawText(
    "TANBID HOUSE",
    560,
    224,
    "bold 48px Georgia",
    "#263b60",
    "center"
  );

  drawLine(120, 258, 1000, 258);

  // Address and phone
  drawText(
    "Berachampa Baduria Road, Kaukepara, West Bengal 743424",
    560,
    285,
    "bold 18px Arial",
    "#333",
    "center"
  );

  drawText(
    "Phone: 7003514415",
    560,
    313,
    "18px Arial",
    "#333",
    "center"
  );

  drawLine(100, 340, 1020, 340);

  // Customer information
  drawText(
    "Received with thanks from",
    110,
    385,
    "bold 18px Arial"
  );

  drawLine(390, 397, 720, 397);

  drawText(
    getValue("customerName"),
    400,
    378,
    "22px Arial"
  );

  drawText(
    "Address",
    110,
    445,
    "bold 18px Arial"
  );

  drawLine(210, 457, 720, 457);

  drawText(
    getValue("customerAddress"),
    220,
    438,
    "21px Arial"
  );

  drawText(
    "Rent For ",
    110,
    505,
    "bold 18px Arial"
  );

  drawLine(210, 517, 720, 517);

  drawText(
    getValue("particulars"),
    200,
    498,
    "21px Arial"
  );

  drawText(
    "Rupees",
    110,
    565,
    "bold 18px Arial"
  );

  drawLine(195, 577, 720, 577);

  drawText(
    getValue("amountWords"),
    205,
    558,
    "20px Arial"
  );

  // Amount table
  const tx = 760;
  const ty = 360;
  const tw = 285;
  const rowHeight = 55;

  // Table heading
  ctx.fillStyle = "#eee9df";
  ctx.fillRect(tx, ty, tw, rowHeight);

  ctx.strokeStyle = "#a99a82";
  ctx.strokeRect(tx, ty, tw, rowHeight);

  drawText(
    "AMOUNT",
    tx + tw / 2,
    ty + 28,
    "bold 22px Georgia",
    "#263b60",
    "center"
  );

  const methods = ["Cash", "UPI", "Cheque", "TOTAL"];

  methods.forEach((method, index) => {

    const y = ty + rowHeight * (index + 1);

    ctx.strokeStyle = "#a99a82";
    ctx.strokeRect(tx, y, tw, rowHeight);

    drawLine(tx + 115, y, tx + 115, y + rowHeight);

    drawText(
      method,
      tx + 12,
      y + 28,
      "bold 17px Arial"
    );

    const selected = getValue("paymentMethod");

    let amountText = "";

    if (
      method === "TOTAL" ||
      method === selected
    ) {
      amountText = "₹ " + money(getValue("amount"));
    }

    drawText(
      amountText,
      tx + 130,
      y + 28,
      "bold 19px Arial"
    );

  });

  // Total amount section
  drawBox(140, 635, 540, 65);

  ctx.fillStyle = "#263b60";
  ctx.beginPath();
  ctx.arc(180, 667, 26, 0, Math.PI * 2);
  ctx.fill();

  drawText(
    "₹",
    180,
    667,
    "bold 30px Arial",
    "#ffffff",
    "center"
  );

  drawText(
    "Rs. " + money(getValue("amount")),
    225,
    667,
    "bold 28px Arial"
  );

  // Signature image
  if (signatureImage) {

    const maxWidth = 160;
    const maxHeight = 75;

    const scale = Math.min(
      maxWidth / signatureImage.width,
      maxHeight / signatureImage.height
    );

    const width = signatureImage.width * scale;
    const height = signatureImage.height * scale;

    ctx.drawImage(
      signatureImage,
      850 - width / 2,
      635,
      width,
      height
    );
  }

  drawLine(770, 715, 1000, 715);

  drawText(
    "Signature",
    885,
    738,
    "italic bold 19px Arial",
    "#263b60",
    "center"
  );

  drawText(
    "Thank You",
    560,
    740,
    "bold 24px Georgia",
    "#263b60",
    "center"
  );

}

// LIVE PREVIEW
fields.forEach(id => {

  document.getElementById(id)
    .addEventListener("input", drawReceipt);

});

// SIGNATURE UPLOAD
document.getElementById("signature")
  .addEventListener("change", function(event) {

    const file = event.target.files[0];

    if (!file) {
      signatureImage = null;
      drawReceipt();
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid signature image.");
      this.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {

      const img = new Image();

      img.onload = function() {
        signatureImage = img;
        drawReceipt();
      };

      img.src = e.target.result;
    };

    reader.readAsDataURL(file);

  });

// RESET FORM
document.getElementById("receiptForm")
  .addEventListener("reset", function() {

    setTimeout(() => {

      signatureImage = null;

      document.getElementById("signature").value = "";

      document.getElementById("billNo").value = "1";

      document.getElementById("billDate").value =
        new Date().toISOString().slice(0, 10);

      drawReceipt();

    }, 0);

  });

// DIRECT PDF DOWNLOAD
document.getElementById("downloadBtn")
  .addEventListener("click", function() {

    const form = document.getElementById("receiptForm");

    if (!form.reportValidity()) {
      return;
    }

    if (!window.jspdf || !window.jspdf.jsPDF) {
      alert(
        "PDF library could not load. Please connect to the internet and reload the page."
      );
      return;
    }

    drawReceipt();

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4"
    });

    const image = canvas.toDataURL("image/png");

    // Fit the receipt on A4 landscape
    pdf.addImage(
      image,
      "PNG",
      0,
      0,
      297,
      209.3,
      undefined,
      "FAST"
    );

    const billNumber = getValue("billNo") || "1";

    pdf.save(
      "TANBID_HOUSE_Receipt_" + billNumber + ".pdf"
    );

  });

// INITIAL SETTINGS
document.getElementById("billDate").value =
  new Date().toISOString().slice(0, 10);

drawReceipt();
