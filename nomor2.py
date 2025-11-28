def normalisasi(data):
    min_val, max_val = min(data), max(data)
    return [(x - min_val) / (max_val - min_val) for x in data] 

# Data Berat Badan
berat_badan = [45, 47, 50, 52, 55, 58, 60, 63, 65, 68]
hasil_berat = normalisasi(berat_badan)
print("Data asli Berat =", berat_badan)
print("Hasil normalisasi Berat =", hasil_berat)

print("\n")

# Data Ukuran Baju
ukuran_baju = ['S', 'S', 'S', 'M', 'M', 'M', 'M', 'L', 'L', 'L']

# Konversi ukuran baju ke nilai numerik
ukuran_mapping = {'S': 1, 'M': 2, 'L': 3}
ubah_bentuk_ukuran = [ukuran_mapping[ukuran] for ukuran in ukuran_baju]

hasil_ukuran = normalisasi(ubah_bentuk_ukuran)
print("Data asli Ukuran Baju =", ukuran_baju)
print("Ukuran dalam numerik =", ubah_bentuk_ukuran)
print("Hasil normalisasi Ukuran =", hasil_ukuran)