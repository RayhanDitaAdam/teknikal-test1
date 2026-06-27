// // Soal 1

// Deskripsi
// Diberikan sebuah bilangan bulat n.
// Cetak angka dari 1 sampai n dengan aturan:
// Jika angka habis dibagi 2, cetak "Fizz".
// Jika angka habis dibagi 5, cetak "Buzz".
// Jika angka habis dibagi 2 dan 5, cetak "FizzBuzz".
// Selain itu, cetak angka tersebut.
// Contoh
// Input
// 10
// Output
// 1
// Fizz
// 3
// Fizz
// Buzz
// Fizz
// 7
// Fizz
// 9
// FizzBuzz 

function FizzBuzz(batas) {
    for (let i = 1; i <= batas; i++) {
        if(i % 2 === 0 && i % 5 === 0) {
            console.log("FizzBuzz")
        } else if (i % 2 === 0) {
            console.log("Fizz")
        } else if (i % 5 === 0) {
            console.log("Buzz")
        } else {
            console.log(i)
        }
    }
}

FizzBuzz(10)
console.log(FizzBuzz)