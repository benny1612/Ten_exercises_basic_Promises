// exe1
arr = [];
function getHello(param) {
  return new Promise((resolve, rej) => {
    setTimeout(() => {
      if (param == 0) {
        rej("not valid : " + param);
      }

      resolve("hello  : " + param);
    }, 500);
  });
}

// const hi = getHello("hi")
// hi.then((val)=>{
//    console.log(val);

// })
// getHello(0).then((val)=>{console.log(val)}).catch((err)=>{console.log(err)})
// exe2
function addAsync(a, b) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res(a + b);
    }, 1000);
  });
}
const res = addAsync(5, 7);
// res.then((vel)=>{console.log(vel)})

// exe3
function checkNumber(n) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (n % 2 === 0) {
        res(`${n} is even`);
      } else {
        rej(`${n} is not even`);
      }
    }, 800);
  });
}
// const check1 = checkNumber(1);
// const check2 = checkNumber(2);
// check1.then((vel)=>{console.log(vel)}).catch((error)=>{console.log(error)})
// check2.then((vel)=>{console.log(vel)}).catch((error)=>{console.log(error)})

// exe4
function login(username, password) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (username == "admin" && password == "1234") {
        res("Login successful");
      } else {
        rej("Invalid credentials");
      }
    }, 1200);
  });
}
// const check_login=login("admin","1234")
// const check_login2=login("adfdmin","1234")
// check_login.then((vel)=>{console.log(vel)}).catch((error)=>{console.log(error)})
// check_login2.then((vel)=>{console.log(vel)}).catch((error)=>{console.log(error)})
// exe5
function getNumbers(){
    return new Promise((res,rej)=>{
        setTimeout(()=>{res([1,2,3,4,5])},700)
    })
}
// const a=getNumbers()
// a.then((vel)=>{vel.forEach(element => {console.log(element)
    
// });})
// exe6
function unstableOperation(){
    const num =(Math.random())
    return new Promise((res,rej)=>{
        setTimeout(()=>{if(num<0.5){res("Success")}else{rej("Random failure")}},1000)
    })
}
// const rendomNum=unstableOperation()
// rendomNum.then((vel)=>{console.log(vel)}).catch((error)=>{console.log(error)})
// exe7
function getUser(){
    return new Promise((res,rej)=>{setTimeout(()=>{res({ name: "Dana", age: 16 })},600)})
}
// const a =getUser()
// a.then((vel)=>{console.log(`name ${vel.name} age ${vel.age} `)})
// exe8
function squarePositive(n){
    return new Promise ((res,rej)=>{setTimeout(()=>{if(n>=0){res(n*n)}else{rej("Negative number not allowed")}},500)})
}
// const s3=squarePositive(3)
// const s1 =squarePositive(-1)
// s3.then((vel)=>{console.log(vel)}).catch((error)=>{console.log(error)})
// s1.then((vel)=>{console.log(vel)}).catch((error)=>{console.log(error)})
// exe9
function  waitTwoSeconds(){
    return new Promise ((res,rej)=>{setTimeout(()=>{res("Done waiting")},2000)})
}
// waitTwoSeconds().then((vel)=>{console.log(vel)})

// exe10
function downloadFile(url){
    return new Promise((res,rej)=>{setTimeout(()=>{if (url.startsWith("http")==true){res("Downloaded from URL")}else{rej("Invalid URL")}},1500)})
}
// downloadFile("http").then((vel)=>{console.log(vel)}).catch((error)=>{console.log(error)})
// downloadFile("hfff").then((vel)=>{console.log(vel)}).catch((error)=>{console.log(error)})
// exe11
function getUserName(name){
    return new Promise((res,rej)=>{setTimeout(()=>{const userName="moshe"})})
}