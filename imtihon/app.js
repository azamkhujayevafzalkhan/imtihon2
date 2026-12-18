////1-masala

// function masala(str) {
//   const [tag, count] = str.split("*");
//   return `<${tag}></${tag}>`.repeat(Number(count));
// }
// masala("div*2");

// console.log(masala("div*2"));

//////////////////////////////////////

////2-masala

// function masala1(n) {
//   return (n * (n + 1)) / 2;
// }
// console.log(masala1(8));

/////////////////////////////////////

////3-masala

// function masala3(n, obj) {
//   return n >= obj.min && n <= obj.max;
// }

// console.log(masala3(4, { min: 0, max: 5 }));

//////////////////////////////////////

////4-masala

// function masala4(n) {
//   return String(n * n).endsWith(String(n));
// }

// console.log(masala4(5));

/////////////////////////////////////

////5-masala

// function masala5(arr) {
//   return arr.map((element, index) => element + index);
// }
// console.log(masala5([0, 9, 8, 7, 6]));

/////////////////////////////////////

////6-masala
// function masala6(ichimlik) {
//   const shakarli = ["cola", "fanta"];
//   return ichimlik.filter((ichimlik) => !shakarli.includes(ichimlik));
// }
// console.log(masala6(["limonade", "cola", "water"]));

/////////////////////////////////////

////7-masala
// function masala7(n) {
//   return String(n).length;
// }
// console.log(masala7("msjsjwbebd"));

//////////////////////////////////////

////8-masala

// function masala8(n) {
//   return Number(
//     String(n)
//       .split("")
//       .sort((a, b) => b - a)
//       .join(""),
//   );
// }

// console.log(masala8(123));

/////////////////////////////////////

////9-masala

// function masala9(min, max) {
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }
// console.log(masala9(12, 45));

////////////////////////////////////

////10-masala

// function masala10(n) {
//   const matn = String(n);
//   const uzunlik = matn.length;
//   let yigindi = 0;

//   for (let i = 0; i < uzunlik; i++) {
//     yigindi += Number(matn[i]) ** uzunlik;
//   }
//   return yigindi === n;
// }
// console.log(masala10(153));

/////////////////////////////////

////11-masala

// function masala11(str) {
//   let soni = 0;
//   for (let i = 0; i < str.length; i++) {
//     if (str[i] >= "A" && str[i] <= "Z") {
//       soni++;
//     }
//   }
//   return soni;
// }
// console.log(masala11("ASjnxjenxSSjwmkwcXX"));
