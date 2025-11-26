console.log("Generate Random Password")
// const btn = document.querySelector

function RandomNumberhandler() {
  // alert("Welcome To Our Website")
  let userName = "Awwabgul39"
  // alert("Thanks for contact us " + userName + "!");

  //  Step 1 // 
  let str = "Awwabgul72275"
  // console.log(str.length)

  // Step 2 //
  let userpass = ""

  // Step 3 //
  for (i = 0; i < 12; i++) {

    let randomNum = Math.floor(Math.random() * str.length)
    // console.log(str[randomNum],randomNum)

    userpass = userpass + str[randomNum]
    //    console.log(randomNum)
  }

  // function RandomNum(RandomPass) {

  console.log("RandomPass..>>>", userpass)
  document.body.classList.add('onclick')
  // }

}
RandomNumberhandler()