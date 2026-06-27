// Soal 2
// Deskripsi
// Diberikan sebuah array bilangan bulat nums dan sebuah angka target.
// Temukan dua indeks berbeda yang jika nilainya dijumlahkan menghasilkan target.
// Diasumsikan selalu ada tepat satu jawaban.
// Contoh
// Input
// nums = [2, 11, 7, 15]
// target = 9
// Output
// [0, 2]
// Penjelasan
// nums[0] + nums[1] = 2 + 7 = 9

// Contoh 2
// Input
// nums = [3, 2, 4]
// target = 6
// Output
// [1, 2]

function searchIndex(nums, target, i = 0, j = 1) {
    if (i >= nums.length) {
        return []
    }

    if (j >= nums.length) {
        return two
    }

    return searchIndex(nums, target, index +1)
}

const nums = [2, 11, 7, 15]
console.log(searchIndex(nums, 2))

//two sum