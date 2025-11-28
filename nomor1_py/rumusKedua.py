import math

def rumusKedua():
    a = float(input("Masukkan nilai a = "))
    b = float(input("Masukkan nilai b = "))

    hasilKedua = 2 * math.sin((a + b) / 2) * math.cos((a + b) / 2)
    print("Hasil Rumus Kedua =", hasilKedua)