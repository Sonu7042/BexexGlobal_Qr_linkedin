import express from "express";
import QRCode from "qrcode";

const app = express();
const PORT = 3000;

// 🔗 Your LinkedIn profile link
// const linkedInURL =
//   "https://www.linkedin.com/comm/mynetwork/discovery-see-all?usecase=PEOPLE_FOLLOWS&followMember=pushpender-sharma-475a1517b";
const linkedInURL = "https://www.swastixa.com";

app.get("/", async (req, res) => {
  try {
    // Generate LinkedIn QR code
    const linkedInQR = await QRCode.toDataURL(linkedInURL);

    const html = `
      <html>
        <head>
          <title>QR Code</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              background: #f8f9fa;
              text-align: center;
              padding: 50px;
            }
            h2 {
              color: #333;
            }
            img {
              margin: 20px;
              width: 220px;
              height: 220px;
              border: 8px solid #0A66C2;
              border-radius: 12px;
            }
            button {
              background-color: #0A66C2;
              color: white;
              border: none;
              padding: 10px 20px;
              border-radius: 8px;
              cursor: pointer;
              font-size: 16px;
            }
            .libutton {
              display: flex;
              flex-direction: column;
              justify-content: center;
              padding: 7px;
              text-align: center;
              outline: none;
              text-decoration: none !important;
              color: #ffffff !important;
              width: 200px;
              height: 32px;
              border-radius: 16px;
              background-color: #0A66C2;
              font-family: "SF Pro Text", Helvetica, sans-serif;
              margin: 20px auto;
            }
          </style>
        </head>
        <body>
          <h2>🔗 LinkedIn QR Code</h2>
          <img src="${linkedInQR}" alt="LinkedIn QR Code" />
          <br/>
          <a href="/download" download="linkedin_qr.png">
            <button>Download QR Code</button>
          </a>
          <br/><br/>
          </body>
          </html>
          `;
          // <a class="libutton" href="${linkedInURL}" target="_blank">
          //   Follow on LinkedIn
          // </a>

    res.send(html);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating LinkedIn QR code");
  }
});

// 📦 Route to download QR as PNG
app.get("/download", async (req, res) => {
  try {
    const qrBuffer = await QRCode.toBuffer(linkedInURL);
    res.setHeader("Content-Disposition", "attachment; filename=linkedin_qr.png");
    res.setHeader("Content-Type", "image/png");
    res.send(qrBuffer);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error downloading LinkedIn QR code");
  }
});

app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
