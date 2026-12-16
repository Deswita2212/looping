let teks = ''
let jumlah = 0
for (let i = 50; i >= 10; i-= 10){
    teks += i + ' '
    teks +=  i == 10 ? ' = ': ' - '
    jumlah += i
}
console.log(teks + jumlah
)