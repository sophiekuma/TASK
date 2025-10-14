console.log("hello world");
2
2.2
true
false
null
undefined
;("hello world")

let a = 10
let b = 20
let c = a
a = b
b = c
console.log(a, b)

//邏輯運算
a > b // false
a < b // true
a == b // false
a != b // true
a < b && a != b// true
a < b || a == b // true

// 算數運算
// +
// -
// *
// /
// %
// **
console.log(2 + 3) //5
console.log(2 - 3) //-1
console.log(2 * 3) //6
console.log(2 / 3) //0.6
console.log(2 % 3) //2
console.log(2 ** 3) //8

{let a = 10;console,log(a)}
if(a > 10){
    console.log("a大於10")
}else if(a<10){
    console.log("a小於10")
}else{
    console.log("a不大於10也不小於10")
}
//
let year = 2000

if (year % 400 === 0) {
  console.log(year + " 是閏年")
} else if (year % 100 === 0) {
  console.log(year + " 不是閏年")
} else if (year % 4 === 0) {
  console.log(year + " 是閏年")
} else {
  console.log(year + " 不是閏年")
}