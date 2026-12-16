let teks = ''
let jumlah = 0
for (let i = 1; i <= 5; i+= 2){
    teks += i + ' '
    teks +=  i == 5 ? '' : ' + '
    jumlah += i
} console.log(`${teks}= ${jumlah}`)