function rumusKedua(a, b) {
    let hasilKedua = 2 * Math.sin((a + b) / 2) * Math.cos((a + b) / 2);
    console.log("Hasil Rumus Kedua =", hasilKedua);
}

module.exports = rumusKedua;