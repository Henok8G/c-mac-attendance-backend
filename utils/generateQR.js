import QRCode from "qrcode";

// worker object: { id, qr_secret }
export const generateWorkerQR = async (worker) => {
  try {
    const qrData = JSON.stringify({
      worker_id: worker.id,
      qr_secret: worker.qr_secret
    });

    const qrCodeImage = await QRCode.toDataURL(qrData);
    return qrCodeImage; // returns base64 string of QR code image
  } catch (err) {
    console.error("Error generating QR code:", err);
    throw err;
  }
};
