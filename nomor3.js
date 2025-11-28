function m(r) {
    return Math.PI * Math.pow(r, 2);
}

function p(a, b, c) {
    return (-b + Math.sqrt(Math.pow(b, 2) - 4 * a * c)) / (2 * a);
}

function h(a, b) {
    return 2 * Math.sin((a + b) / 2) * Math.cos((a + b) / 2);
}

const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukkan nilai a = ', (a) => {
    rl.question('Masukkan nilai b = ', (b) => {
        rl.question('Masukkan nilai c = ', (c) => {
            rl.question('Masukkan nilai r = ', (r) => {
                const nilai_a = Number(a);
                const nilai_b = Number(b);
                const nilai_c = Number(c);
                const nilai_r = Number(r);

                const hasil_p = p(nilai_a, nilai_b, nilai_c);
                const hasil_m = m(nilai_r);
                const hasil_h = h(nilai_a, nilai_b);
                const f_n1 = hasil_p + hasil_m;
                const f_n2 = hasil_h + hasil_m;

                console.log('Hasil dari f(p) = ' + hasil_p.toFixed(2));
                console.log('Hasil dari f(m) = ' + hasil_m.toFixed(2));
                console.log('Hasil dari f(h) = ' + hasil_h.toFixed(2));
                console.log('Hasil dari f(n) = f(p) + f(m) = ' + f_n1.toFixed(2));
                console.log('Hasil dari f(n) = f(h) + f(m) = ' + f_n2.toFixed(2));

                rl.close();
            });
        });
    });
});