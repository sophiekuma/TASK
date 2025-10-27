console.log("hello world");

// 單獨的數值/字面量不會顯示任何東西（若要看就 console.log）
console.log(2);
console.log(2.2);
console.log(true);
console.log(false);
console.log(null);
console.log(undefined);
console.log("hello world");

let a = 10;
let b = 20;
let c = a;
a = b;
b = c;
console.log("swap:", a, b); // 20 10

// 比較運算：要印結果才看得到
console.log("a > b:", a > b);
console.log("a < b:", a < b);
console.log("a === b:", a === b);
console.log("a !== b:", a !== b);
console.log("a < b && a !== b:", a < b && a !== b);
console.log("a < b || a === b:", a < b || a === b);

// 算數運算
console.log(2 + 3); // 5
console.log(2 - 3); // -1
console.log(2 * 3); // 6
console.log(2 / 3); // 0.666...
console.log(2 % 3); // 2
console.log(2 ** 3); // 8

// 區塊與正確的 console.log
{
  let a = 10;
  console.log("block a:", a);
}

// if/else
if (a > 10) {
  console.log("a大於10");
} else if (a < 10) {
  console.log("a小於10");
} else {
  console.log("a不大於10也不小於10");
}

// 閏年
let year = 2000;
if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
  console.log(year + " 是閏年");
} else {
  console.log(year + " 是平年");
}

// for 迴圈 0~9
for (let i = 0; i < 10; i++) {
  console.log("i:", i);
}

// 加總 1~100
let sum = 0;
for (let s = 1; s <= 100; s++) {
  sum += s;
}
console.log("1~100 總和:", sum); // 5050

// 1~100 中的 4 的倍數
for (let x = 1; x <= 100; x++) {
  if (x % 4 === 0) {
    console.log("4的倍數:", x);
  }
}

// 4 和 6 的公倍數（1~24）並加總
let mul1 = 4;
let mul2 = 6;
let result = 0;
for (let m = 1; m <= 24; m++) {
  if (m % mul1 === 0 && m % mul2 === 0) {
    result += m;
    console.log("同時是 4 與 6 的倍數:", m);
  }
}
console.log("加總結果:", result); // 36

// 函式
function add(a, b) {
  return a + b;
}
let res = add(1, 2);
console.log("add:", res); // 3

function add(name) {
  return "my name is " + name;
}
console.log(add("Sophie"));

function pk(a, b, c) {
  if (a > b && a > c) {
    return a;
  } else if (b > a && b > c) {
    return b;
  } else {
    return c;
  }
}
console.log(pk(10, 20, 30)); // 30

function triangle(a, b, c) {
  if (a + b > c && a + c > b && b + c > a) {
    return "true";
  } else {
    return "false";
  }
}
console.log(triangle(3, 4, 5)); // true
console.log(triangle(1, 2, 3)); // false

function mul(mul1, mul2) {
  return mul1 * mul2;
}
console.log(mul(4, 6)); // 24

function score(g) {
  if (g >= 95) {
    return "A+";
  } else if (g >= 90) {
    return "A";
  } else if (g >= 80) {
    return "B";
  } else if (g >= 70) {
    return "C";
  } else if (g >= 60) {
    return "D";
  } else {
    return "E";
  }
}
console.log(score(97)); // A+
//99乘法表
function plus(x,y)