// var heading=document.querySelector("#heading")
// var getObj=null
// function reFreash() {
//     getObj=JSON.parse(localStorage.getItem("login"))
//     console.log(getObj);
//     heading.innerHTML=`My DashBoard - ${getObj.fullName}💫`
//     postShow()
//     // getInform()
// }






// function getInform() {
//     // reFreash()
// var title =document.querySelector("#title")
// var desc =document.querySelector("#desc")
// var privcy =document.querySelector("#privcy")
// if(!title.value||!desc.value){
//     return alert ("Please fill in all the fields.")
// }

// var dateTime=new Date()
// var informObj={
// title:title.value,
// desc:desc.value,
// privcy:privcy.value,
// createdAt:dateTime.toDateString()+"-"+dateTime.toLocaleTimeString(),
// FullName:getObj.fullName,
// Email:getObj.email
// }
// console.log(informObj);


// var get=JSON.parse(localStorage.getItem("post"))

// if(get==null){
//     var arr=[informObj]
//     localStorage.setItem("post",JSON.stringify(arr))
// }else{
//     get.unshift(informObj)
//     localStorage.setItem("post",JSON.stringify(get))
// }
// alert("Your post has been published successfully!")

// // title.value=""
// // desc.value=""
// // privcy.value="Private"

// postShow() 
// }


// function postShow() {
//     var get=JSON.parse(localStorage.getItem("post"))
//     var card=document.querySelector("#cards")
// card.innerHTML=""
// for (var i = 0; i < get.length; i++) {
  
    
// var cards=get[i]
// card.innerHTML+=`   <div class="cards-section">

       

//         <div class="cards-grid" id="cardsGrid">

//             <!-- Card 1 -->
//             <div class="profile-card">
//                 <img src="https://i.pravatar.cc/150?img=12" class="profile-img">
//                 <h3>${cards.FullName}</h3>
//                 <p class="email">john@gmail.com</p>
//                 <span class="designation">Web Developer</span>
//                 <p class="description">
//                     Passionate web developer who loves creating
//                     modern and responsive websites.
//                 </p>

//                 <div class="card-footer-info">
//                     <p>🔒 Privacy: <span class="privacy">Public</span></p>
//                     <p>📅 Date: 27 Dec 2026</p>
//                     <p>🕒 Time: 10:30 AM</p>
//                 </div>
//             </div>

          

//         </div>
//     </div>`

// }
// }
// reFreash()










var heading = document.querySelector("#heading");
var getObj = null;

// REFRESH DASHBOARD
function reFreash() {

    getObj = JSON.parse(localStorage.getItem("login"));

    if (getObj == null) {
        alert("Please Login First!");
        return;
    }

    heading.innerHTML = `My Dashboard - ${getObj.fullName} 💫`;

    postShow();
}


// CREATE POST
function getInform() {

    var title = document.querySelector("#title");
    var desc = document.querySelector("#desc");
    var privcy = document.querySelector("#privcy");

    if (!title.value || !desc.value) {
        return alert("Please fill in all the fields.");
    }

    if (getObj == null) {
        return alert("Please Login First!");
    }

    var dateTime = new Date();

    var informObj = {

        title: title.value,
        desc: desc.value,
        privcy: privcy.value,

        createdAt: dateTime.toLocaleDateString(),
        time: dateTime.toLocaleTimeString(),

        FullName: getObj.fullName,
        Email: getObj.email

    };

    var get = JSON.parse(localStorage.getItem("post"));

    if (get == null) {

        var arr = [informObj];

        localStorage.setItem("post", JSON.stringify(arr));

    } else {

        get.unshift(informObj);

        localStorage.setItem("post", JSON.stringify(get));

    }

    alert("Your post has been published successfully!");

    // title.value = "";
    // desc.value = "";
    // privcy.value = "Private";

    postShow();

}


// SHOW POSTS
function postShow() {

    var get = JSON.parse(localStorage.getItem("post"));

    var card = document.querySelector("#cards");
// var dateTime=new Date().toLocaleTimeString()
// console.log(dateTime);

    card.innerHTML = "";

    if (get == null || get.length == 0) {
        card.innerHTML = "<p>No Posts Available!</p>";
        return;
    }

    for (var i = 0; i < get.length; i++) {

        var cards = get[i];

if((cards.FullName).toLowerCase()!="irfan"){

        card.innerHTML += `

            <div class="profile-card   animate__zoomIn animate__animated">

                <img 
                    src="https://picsum.photos/${i}00/300"
                    class="profile-img"
                >

                <h3>${cards.FullName}</h3>

                <p class="email">
                    ${cards.Email}
                </p>

                <span class="designation">
                    ${cards.title}
                </span>

                <p class="description">
                    ${cards.desc}
                </p>

                <div class="card-footer-info">

                    <p>
                        🔒 Privacy:
                        <span class="privacy">
                            ${cards.privcy}
                        </span>
                    </p>

                    <p>
                        📅 Date: ${cards.createdAt}
                    </p>

                    <p>
                        🕒 Time:${ cards.time}
                    </p>

                </div>

            </div>

        `;
}else{


  card.innerHTML += `

            <div class="profile-card   animate__zoomIn animate__animated">

                <img 
                    src="./images/Iran Tour.png"
                    class="profile-img"
                >

                <h3>${cards.FullName}</h3>

                <p class="email">
                    ${cards.Email}
                </p>

                <span class="designation">
                    ${cards.title}
                </span>

                <p class="description">
                    ${cards.desc}
                </p>

                <div class="card-footer-info">

                    <p>
                        🔒 Privacy:
                        <span class="privacy">
                            ${cards.privcy}
                        </span>
                    </p>

                    <p>
                        📅 Date: ${cards.createdAt}
                    </p>

                    <p>
                        🕒 Time:${ cards.time}
                    </p>

                </div>

            </div>

        `;


}

    }

}
