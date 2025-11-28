function normalisasi(data) {
    const minVal = Math.min(...data);
    const maxVal = Math.max(...data);
    return data.map(x => (x - minVal) / (maxVal - minVal));
} 

// Data Berat Badan
const beratBadan = [45, 47, 50, 52, 55, 58, 60, 63, 65, 68];
const hasilBerat = normalisasi(beratBadan);
console.log("Data asli Berat =", beratBadan);
console.log("Hasil normalisasi Berat =", hasilBerat);

console.log("\n");

// Data Ukuran Baju
const ukuranBaju = ['S', 'S', 'S', 'M', 'M', 'M', 'M', 'L', 'L', 'L'];

// Konversi ukuran baju ke nilai numerik
const ukuranMapping = { 'S': 1, 'M': 2, 'L': 3 };
const ubahBentukUkuran = ukuranBaju.map(ukuran => ukuranMapping[ukuran]);

const hasilUkuran = normalisasi(ubahBentukUkuran);
console.log("Data asli Ukuran Baju =", ukuranBaju);
console.log("Ukuran dalam numerik =", ubahBentukUkuran);
console.log("Hasil normalisasi Ukuran =", hasilUkuran);