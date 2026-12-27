function GetValues() {
    var emailInput = document.querySelector("#emailInput");
    var passwordInput = document.querySelector("#passwordInput");

    var getarr = JSON.parse(localStorage.getItem("users")) ;

    var findUsers = getarr.find(function (value, index) {

        console.log(value.email);

        if (value.email == emailInput.value &&
            value.password == passwordInput.value) {

           alert("Login successfully!");

            return true;
        }else{
            alert("Email and password do not match!")
        }
    });

    if (findUsers) {
        console.log("Login successfully!");
        localStorage.setItem("login",JSON.stringify(findUsers))
        window.location.assign("./dashboard.html")
    } else {
       alert("User not found!");
    }
}

// function GetValues() {
//     var emailInput = document.querySelector("#emailInput");
//     var passwordInput = document.querySelector("#passwordInput");

//     var getarr = JSON.parse(localStorage.getItem("users")) || [];

//     var findUsers = getarr.find(function (value, index) {
//         return value.email === emailInput.value &&
//                value.password === passwordInput.value;
//     });

//     if (findUsers) {
//         console.log("Login Successful!");
//         console.log(findUsers);
//     } else {
//         console.log("Invalid Email or Password");
//     }
// }