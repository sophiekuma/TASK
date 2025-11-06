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
  let result = 0;
  for (let m = 1; m <= 24; m++) {
    if (m % mul1 === 0 && m % mul2 === 0) {
      result += m;
    }
  }
  return result;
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

let answer = "";
for (let x = 1; x <= 9; x++) {
  for (let y = 1; y <= 9; y++) {
    answer += `${x} x ${y} = ${x * y} `;
  }
  answer += "\n";
}

console.log(answer);

class Person {
  constructor(name) {
    this.name = name;
  }
  sayMyName() {
    console.log("My name is " + this.name);
  }
}
class Student extends Person {
  constructor(name, studentId) {
    super(name);
    this.studentId = studentId;
  }
  sayMyId() {
    console.log("My student ID is " + this.studentId);
  }
}
let Alice = new Student("Alice", "S12345");
Alice.sayMyName(); // My name is Alice
Alice.sayMyId(); // My student ID is S12345

let str = "hello, world!";
console.log(str.length);
console.log(str.substring(0, 5));
console.log(str.toUpperCase());
console.log(str.split("o"));
console.log(str.replace("world", "javascript"));
//str首字母大寫
console.log(str.substring(0, 1).toUpperCase() + str.substring(1, str.length)); // Hello
//array陣列
let arr = [1, 3, 5];
console.log(arr);
//object物件
let Aprily = {
  name: "Aprily",
  age: 18,

  sayMyName() {
    console.log("My name is " + this.name);
  },
};
console.log(Aprily.name); // Aprily
Aprily.sayMyName();

const students = [
  {
    id: 1,
    last_name: "林",
    first_name: "美玲",
    gender: "female",
    phone: "0912-345-678",
    birthday: "1998-03-15",
    email: "meiling.lin@email.com",
  },
  {
    id: 2,
    last_name: "王",
    first_name: "俊傑",
    gender: "male",
    phone: "0923-456-789",
    birthday: "1997-11-22",
    email: "junjie.wang@email.com",
  },
  {
    id: 3,
    last_name: "張",
    first_name: "雅婷",
    gender: "female",
    phone: "0934-567-890",
    birthday: "1999-07-30",
    email: "yating.zhang@email.com",
  },
  {
    id: 4,
    last_name: "李",
    first_name: "建志",
    gender: "male",
    phone: "0945-678-901",
    birthday: "1998-09-05",
    email: "jianzhi.li@email.com",
  },
  {
    id: 5,
    last_name: "陳",
    first_name: "佳蓉",
    gender: "female",
    phone: "0956-789-012",
    birthday: "1997-05-18",
    email: "jiarong.chen@email.com",
  },
  {
    id: 6,
    last_name: "黃",
    first_name: "志明",
    gender: "male",
    phone: "0967-890-123",
    birthday: "1999-01-10",
    email: "zhiming.huang@email.com",
  },
  {
    id: 7,
    last_name: "吳",
    first_name: "芳瑜",
    gender: "female",
    phone: "0978-901-234",
    birthday: "1998-12-03",
    email: "fangyu.wu@email.com",
  },
  {
    id: 8,
    last_name: "劉",
    first_name: "家豪",
    gender: "male",
    phone: "0989-012-345",
    birthday: "1997-08-20",
    email: "jiahao.liu@email.com",
  },
  {
    id: 9,
    last_name: "蔡",
    first_name: "雅琪",
    gender: "female",
    phone: "0990-123-456",
    birthday: "1999-04-25",
    email: "yaqi.cai@email.com",
  },
  {
    id: 10,
    last_name: "楊",
    first_name: "志遠",
    gender: "male",
    phone: "0901-234-567",
    birthday: "1998-06-12",
    email: "zhiyuan.yang@email.com",
  },
];
//學生名單
for (let i = 0; i < students.length; i++) {
  console.log(students[i].last_name + " " + students[i].first_name);
}
students.forEach(function (student) {
  console.log(student.last_name + " " + student.first_name);
});

//filter篩選出男性學生
let boys = [];
for (let i = 0; i < students.length; i++) {
  let student = students[i];
  if (student.gender === "male") {
    boys.push(student);
  }
}
console.log(boys);

let boyz = students.filter(function (student) {
  return student.gender === "male";
});
console.log(boyz);

//map取得所有學生的email
let emails = [];
for (let i = 0; i < students.length; i++) {
  let student = students[i];
  emails.push(student.email);
}
console.log(emails);

let result2 = students
  .map(function (item) {
    return {
      ...item,
      age: new Date().getFullYear() - item.birthday.substring(0, 4),
      fullName: item.last_name + " " + item.first_name,
    };
  })
  .filter(function (item) {
    return item.age <= 26;
  });
console.log(result2);
//加總 1~10
//console.log(
//  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].reduce(function (total, item) {
//    return total + item;
//  }, 0) // 55
//);

//reduce計算所有學生的年齡總和
console.log(
  result2.reduce(function (res, student) {
    return res + student.age;
  }, 0)
);
//timer
window.onload = function () {
  const $ball = document.querySelector("#ball");

  document.addEventListener("click", function (e) {
    const clickX = e.clientX;
    const clickY = e.clientY;

    const stepX = (clickX - $ball.offsetLeft) / 30;
    const stepY = (clickY - $ball.offsetTop) / 30;

    const timer = setInterval(function () {
      $ball.style.left = +$ball.style.left.replace("px", "") + stepX + "px";
      $ball.style.top = +$ball.style.top.replace("px", "") + stepY + "px";
      console.log($ball.style.left, $ball.style.top);
      if (
        Math.abs($ball.offsetLeft - clickX) < 10 ||
        Math.abs($ball.offsetTop - clickY) < 10
      ) {
        clearInterval(timer);
      }
    }, 30);
  });
};

setTimeout(function () {
  console.log("timeout 5秒後執行一次");
}, 5000);

// Demo fetch to a CORS-friendly API
fetch(
  "https://datacenter.taichung.gov.tw/swagger/OpenData/38476e5e-9288-4b83-bb33-384b1b36c570"
)
  .then(function (response) {
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  })
  .then(function (data) {
    console.log("demo data:", data);
  });
