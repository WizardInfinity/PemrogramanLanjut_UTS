def rumusPertama():
    n = float(input("Masukkan nilai n = "))
    x = float(input("Masukkan nilai x = "))
        
    hasilPertama = 1 + (n * x) / 1 + (n * (n - 1) * pow(x, 2)) / 2
    print("Hasil Rumus Pertama =", hasilPertama)