from rumusPertama import rumusPertama
from rumusKedua import rumusKedua

while True:
    print("\nMenu:")
    print("1. Rumus Pertama")
    print("2. Rumus Kedua")
    print("3. Keluar")
    
    pilihan = input("Pilih angka (1 - 3): ")
    
    if pilihan == "1":
        rumusPertama()
        
    elif pilihan == "2":
        rumusKedua()
        
    elif pilihan == "3":
        print("Selesai")
        break
    else:
        print("Masukkan angka dengan benar!")