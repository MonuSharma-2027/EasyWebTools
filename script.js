
// ===============================
// EASYWEB TOOLS - MAIN JAVASCRIPT
// ===============================

// Search Tools
function searchTools() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let cards = document.querySelectorAll(".tool-card");

    cards.forEach(card => {
        let name = card.getAttribute("data-name");
        card.style.display = name.includes(input) ? "block" : "none";
    });
}

// Home Page
function showHome() {
    document.getElementById("homePage").style.display = "block";
    document.getElementById("hero").style.display = "block";
    document.getElementById("toolPage").style.display = "none";
    document.getElementById("about").style.display = "block";
    document.getElementById("contact").style.display = "block";

    document.getElementById("searchBox").value = "";
    searchTools();
    window.scrollTo(0, 0);
}

// Open Tool
function openTool(tool) {
    document.getElementById("homePage").style.display = "none";
    document.getElementById("hero").style.display = "none";
    document.getElementById("about").style.display = "none";
    document.getElementById("contact").style.display = "none";
    document.getElementById("toolPage").style.display = "block";

    let title = document.getElementById("toolTitle");
    let content = document.getElementById("toolContent");

    let tools = {
        age: "🎂 Age Calculator",
        percentage: "📊 Percentage Calculator",
        emi: "💰 EMI Calculator",
        image: "🖼️ Image Compressor",
        qr: "🔳 QR Code Generator",
        pdf: "📄 PDF to JPG Converter"
    };

    title.innerText = tools[tool];
    content.innerHTML = "";

    if (tool === "age") {
        content.innerHTML = `
            <h3>Enter Date of Birth</h3><br>
            <input type="date" id="dob"><br><br>
            <button onclick="calculateAge()">Calculate Age</button>
            <h3 id="ageResult"></h3>
        `;
    }

    else if (tool === "percentage") {
        content.innerHTML = `
            <h3>Percentage Calculator</h3><br>
            <input type="number" id="obtained" placeholder="Obtained Marks"><br><br>
            <input type="number" id="total" placeholder="Total Marks"><br><br>
            <button onclick="calculatePercentage()">Calculate</button>
            <h3 id="percentageResult"></h3>
        `;
    }

    else if (tool === "emi") {
        content.innerHTML = `
            <h3>EMI Calculator</h3><br>
            <input type="number" id="loan" placeholder="Loan Amount ₹"><br><br>
            <input type="number" id="interest" placeholder="Annual Interest Rate %"><br><br>
            <input type="number" id="years" placeholder="Loan Duration in Years"><br><br>
            <button onclick="calculateEMI()">Calculate EMI</button>
            <h3 id="emiResult"></h3>
        `;
    }

    else if (tool === "image") {
        content.innerHTML = `
            <h3>Select Image</h3><br>
            <input type="file" id="imageFile" accept="image/*"><br><br>
            <label>Quality: <span id="qualityValue">70</span>%</label><br>
            <input type="range" id="quality" min="10" max="100" value="70"
            oninput="document.getElementById('qualityValue').innerText=this.value"><br><br>
            <button onclick="compressImage()">Compress Image</button>
            <div id="imageResult"></div>
        `;
    }

    else if (tool === "qr") {
        content.innerHTML = `
            <h3>Enter Text or URL</h3><br>
            <input type="text" id="qrText" placeholder="Enter Text or URL"><br><br>
            <button onclick="generateQR()">Generate QR</button>
            <div id="qrcode" style="margin:25px auto;display:flex;justify-content:center;"></div>
            <button id="qrDownload" onclick="downloadQR()" style="display:none;">Download QR</button>
        `;
    }

    else if (tool === "pdf") {
        content.innerHTML = `
            <h3>Select PDF File</h3><br>
            <input type="file" id="pdfFile" accept="application/pdf"><br><br>
            <button onclick="convertPDF()">Convert PDF to JPG</button>
            <div id="pdfResult"></div>
        `;
    }

    window.scrollTo(0, 0);
}

// Age Calculator
function calculateAge() {
    let value = document.getElementById("dob").value;
    let result = document.getElementById("ageResult");

    if (!value) {
        result.innerText = "Please select date of birth.";
        return;
    }

    let dob = new Date(value + "T00:00:00");
    let today = new Date();

    if (dob > today) {
        result.innerText = "Date cannot be in future.";
        return;
    }

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerText = `Your Age: ${years} Years, ${months} Months, ${days} Days`;
}

// Percentage Calculator
function calculatePercentage() {
    let obtained = Number(document.getElementById("obtained").value);
    let total = Number(document.getElementById("total").value);
    let result = document.getElementById("percentageResult");

    if (!Number.isFinite(obtained) || !Number.isFinite(total) ||
        document.getElementById("obtained").value === "" ||
        document.getElementById("total").value === "" ||
        total <= 0 || obtained < 0 || obtained > total) {
        result.innerText = "Please enter valid marks.";
        return;
    }

    result.innerText = "Percentage: " + (obtained / total * 100).toFixed(2) + "%";
}

// EMI Calculator
function calculateEMI() {
    let p = Number(document.getElementById("loan").value);
    let r = Number(document.getElementById("interest").value);
    let y = Number(document.getElementById("years").value);
    let result = document.getElementById("emiResult");

    if (p <= 0 || r < 0 || y <= 0 ||
        !Number.isFinite(p + r + y)) {
        result.innerText = "Please enter valid values.";
        return;
    }

    let n = y * 12;
    let monthlyRate = r / 1200;

    let emi = monthlyRate === 0
        ? p / n
        : p * monthlyRate * Math.pow(1 + monthlyRate, n) /
          (Math.pow(1 + monthlyRate, n) - 1);

    result.innerHTML = `
        Monthly EMI: ₹${emi.toFixed(2)}<br>
        Total Payment: ₹${(emi * n).toFixed(2)}<br>
        Total Interest: ₹${(emi * n - p).toFixed(2)}
    `;
}

// Image Compressor
let compressedImageURL = null;

function compressImage() {
    let file = document.getElementById("imageFile").files[0];
    let quality = Number(document.getElementById("quality").value) / 100;
    let result = document.getElementById("imageResult");

    if (!file || !file.type.startsWith("image/")) {
        result.innerText = "Please select a valid image.";
        return;
    }

    let reader = new FileReader();

    reader.onload = function(e) {
        let img = new Image();

        img.onload = function() {
            let canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;

            canvas.getContext("2d").drawImage(img, 0, 0);

            canvas.toBlob(function(blob) {
                if (!blob) {
                    result.innerText = "Compression failed.";
                    return;
                }

                if (compressedImageURL) URL.revokeObjectURL(compressedImageURL);
                compressedImageURL = URL.createObjectURL(blob);

                result.innerHTML = `
                    <br><h3>Compression Complete!</h3>
                    <p>Original: ${(file.size / 1024).toFixed(2)} KB</p>
                    <p>Compressed: ${(blob.size / 1024).toFixed(2)} KB</p>
                    <br><a href="${compressedImageURL}" download="compressed-image.jpg">
                    <button>Download Image</button></a>
                `;
            }, "image/jpeg", quality);
        };

        img.onerror = function() {
            result.innerText = "Unable to read this image.";
        };

        img.src = e.target.result;
    };

    reader.readAsDataURL(file);
}

// QR Code Generator
function generateQR() {
    let text = document.getElementById("qrText").value.trim();
    let box = document.getElementById("qrcode");

    if (!text) {
        alert("Please enter text or URL.");
        return;
    }

    if (typeof QRCode === "undefined") {
        alert("QR library could not load. Check internet.");
        return;
    }

    box.innerHTML = "";

    new QRCode(box, {
        text: text,
        width: 220,
        height: 220,
        correctLevel: QRCode.CorrectLevel.H
    });

    document.getElementById("qrDownload").style.display = "inline-block";
}

function downloadQR() {
    let box = document.getElementById("qrcode");
    let canvas = box.querySelector("canvas");
    let img = box.querySelector("img");
    let url = canvas ? canvas.toDataURL("image/png") : img ? img.src : null;

    if (!url) {
        alert("Generate QR first.");
        return;
    }

    let link = document.createElement("a");
    link.href = url;
    link.download = "EasyWeb-QR.png";
    link.click();
}

// PDF to JPG
async function convertPDF() {
    let file = document.getElementById("pdfFile").files[0];
    let result = document.getElementById("pdfResult");

    if (!file || file.type !== "application/pdf") {
        result.innerText = "Please select a valid PDF.";
        return;
    }

    if (typeof pdfjsLib === "undefined") {
        result.innerText = "PDF library failed to load. Check internet.";
        return;
    }

    result.innerHTML = "Converting PDF...";

    try {
        let pdf = await pdfjsLib.getDocument({
            data: new Uint8Array(await file.arrayBuffer())
        }).promise;

        result.innerHTML = "<h3>Converted Pages</h3>";

        for (let i = 1; i <= pdf.numPages; i++) {
            let page = await pdf.getPage(i);
            let viewport = page.getViewport({scale: 1.5});

            let canvas = document.createElement("canvas");
            let ctx = canvas.getContext("2d");

            canvas.width = viewport.width;
            canvas.height = viewport.height;

            await page.render({
                canvasContext: ctx,
                viewport: viewport
            }).promise;

            let url = canvas.toDataURL("image/jpeg", 0.9);

            let div = document.createElement("div");
            div.style.margin = "25px auto";

            let heading = document.createElement("h3");
            heading.textContent = "Page " + i;

            let link = document.createElement("a");
            link.href = url;
            link.download = "PDF-Page-" + i + ".jpg";
            link.textContent = "Download JPG";

            div.append(heading, link);
            result.appendChild(div);
        }

    } catch (error) {
        console.error(error);
        result.innerText = "PDF conversion failed.";
    }
}

// DARK MODE
function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    document.getElementById("themeToggle").innerText =
        isDark ? "☀️ Light Mode" : "🌙 Dark Mode";

    localStorage.setItem("easywebTheme", isDark ? "dark" : "light");
}

// Remember Theme
(function() {

    const savedTheme = localStorage.getItem("easywebTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        document.getElementById("themeToggle").innerText = "☀️ Light Mode";
    }

})();
