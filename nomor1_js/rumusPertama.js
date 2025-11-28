function rumusPertama(n, x) {
    let hasilPertama = 1 + (n * x) / 1 + (n * (n - 1) * Math.pow(x, 2)) / 2;
    console.log("Hasil Rumus Pertama =", hasilPertama);
}

module.exports = rumusPertama;