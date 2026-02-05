await QRCode.toCanvas(canvas, profileURL, {
    width: 280,
    errorCorrectionLevel: "H",
    color: {
        dark: color,
        light: "#ffffff"
    }
});