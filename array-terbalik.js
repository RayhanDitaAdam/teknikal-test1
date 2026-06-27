// function balikArrayRecursive(arr, index = arr.length - 1) {
//     if (index < 0) {
//         return "";
//     }
//     return arr[index] + balikArrayRecursive(arr, index - 1)

// }

// const arrayHuruf = ['d', 'l', 'r', 'o', 'W', ' ', 'o', 'l', 'l', 'e', 'H']
// const hasil = balikArrayRecursive(arrayHuruf)

// console.log(hasil)
// console.log(typeof hasil)


 let char = ['d', 'l', 'r', 'o', 'W', ' ', 'o', 'l', 'l', 'e', 'H'];
function outputText(len, chars) {
  if (len === 0) {
    char += chars[len];
    return '';
  } else {
    char += chars[len];
    return outputText(len - 1, character);
  }
}