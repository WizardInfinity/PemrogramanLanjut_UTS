import math

def m(r):
    return math.pi * math.pow(r, 2)

def p(a, b, c):
    return (-b + math.sqrt(math.pow(b, 2) - 4 * a * c)) / (2 * a)

def h(a, b):
    return 2 * math.sin((a + b) / 2) * math.cos((a + b) / 2)

nilai_a = float(input('Masukkan nilai a = '))
nilai_b = float(input('Masukkan nilai b = '))
nilai_c = float(input('Masukkan nilai c = '))
nilai_r = float(input('Masukkan nilai r = '))

hasil_p = p(nilai_a, nilai_b, nilai_c)
hasil_m = m(nilai_r)
hasil_h = h(nilai_a, nilai_b)
f_n1 = hasil_p + hasil_m
f_n2 = hasil_h + hasil_m

print('Hasil dari f(p) = ' + str(round(hasil_p, 2)))
print('Hasil dari f(m) = ' + str(round(hasil_m, 2)))
print('Hasil dari f(h) = ' + str(round(hasil_h, 2)))
print('Hasil dari f(n) = f(p) + f(m) = ' + str(round(f_n1, 2)))
print('Hasil dari f(n) = f(h) + f(m) = ' + str(round(f_n2, 2)))