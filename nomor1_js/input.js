const rumusPertama = require('./rumusPertama');
const rumusKedua = require('./rumusKedua');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const tanyaUser = (pertanyaan) => {
    return new Promise((resolve) => rl.question(pertanyaan, resolve));
};

async function main() {
    while (true) {
        console.log("\nMenu:");
        console.log("1. Rumus Pertama");
        console.log("2. Rumus Kedua");
        console.log("3. Keluar");

        const pilihan = await tanyaUser("Pilih angka (1 - 3): ");

        if (pilihan === "1") {
            const n = parseFloat(await tanyaUser("Masukkan nilai n: "));
            const x = parseFloat(await tanyaUser("Masukkan nilai x: "));
            rumusPertama(n, x);
        } else if (pilihan === "2") {
            const a = parseFloat(await tanyaUser("Masukkan nilai a: "));
            const b = parseFloat(await tanyaUser("Masukkan nilai b: "));
            rumusKedua(a, b);
        } else if (pilihan === "3") {
            console.log("Selesai");
            rl.close();
            break;
        } else {
            console.log("Masukkan angka dengan benar!");
        }
    }
}

main();