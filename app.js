function signUp() {
    var fullName=document.querySelector("#fullName")
    var email=document.querySelector("#email")
    var password=document.querySelector("#password")
    var confirmPassword=document.querySelector("#confirmPassword")


    
     if(!fullName.value || !email.value || !password.value||!confirmPassword){
    return alert("Oops! Some fields are missing.")
     }
if(confirmPassword.value==password.value){
    var signObj={
        "fullName":fullName.value,
        "email":email.value,
        "password":password.value,
        "confirmPassword":confirmPassword.value
    }

    // localStorage.setItem("users",JSON.stringify(signObj))
    // console.log(signObj);



    var getItem=localStorage.getItem("users")
    // console.log(getItem);
    if(getItem==null){
        var userArr=[signObj]
        localStorage.setItem("users",JSON.stringify(userArr))
    }else{
        var indexNum=getItem.indexOf(email.value)
        // console.log(indexNum);
        
        if(indexNum != -1){
           return alert("This email address is already registered!")
        }else{
var arruser=JSON.parse(getItem)


           arruser.push(signObj)
            localStorage.setItem("users",JSON.stringify(arruser))



        }
    }
    
alert("Your account has been created successfully!")
window.location.assign("./index.html")



}else{
    return alert('Your Confirm Password must be same to the Password!')
}
}