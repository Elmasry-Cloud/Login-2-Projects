var inputName = document.getElementById("name")
var email = document.getElementById("email")
var password = document.getElementById("password")
var floatingInputEmail = document.getElementById("floatingInputEmail")
var floatingPassword = document.getElementById("floatingPassword")
var alertLogin = document.querySelector(".alert")
var area = document.getElementById("area")
var Post = document.getElementById("Post")
var updateBtn = document.getElementById("update")

var dataList = []

if(localStorage.getItem('data') !== null){
    dataList = JSON.parse(localStorage.getItem('data')) 
}
if(localStorage.getItem('posts') !== null){
    postList = JSON.parse(localStorage.getItem('posts'))
    display()
}
function data(){
    if(inputName.value !== `` || email.value !== `` || password.value !== `` ){
        const user = {
            userName: inputName.value,
            userEmail: email.value, 
            userPassword: password.value
        }
        dataList.push(user)
        localStorage.setItem("data", JSON.stringify(dataList))
        clear()
        location.replace("login.html")
    }
}
function clear(){
    inputName.value = ``
    email.value = ``
    password.value = ``
}

function login(){
    for(var i = 0 ; i < dataList.length ; i++){
        if(floatingInputEmail.value == dataList[i].userEmail && floatingPassword.value == dataList[i].userPassword ){
            document.querySelector(".alert").classList.replace("d-block","d-none")
            localStorage.setItem("username" , dataList[i].userName)
            location.replace("index.html");
        }else{
            document.querySelector(".alert").classList.replace("d-none","d-block")
        }
    }
}
function welcome(){
    document.querySelector(".head").innerHTML = `Hello ${localStorage.getItem( "username")}`;
}

var postList = []
var updateIndex;

function cratePost(){
    const post ={
        auther: localStorage.getItem("username"),
        content : area.value
    }
    postList.push(post);
    localStorage.setItem("posts",JSON.stringify(postList));
    // console.log(postList);
    display()
    clearArea()
}
function display(){
    var card = ""
    for(var i = 0 ; i < postList.length ; i++){
        card += `
                <div class="card w-50 mx-auto mb-3 p-3 position-relative">
                    <div class="icon position-absolute top-0 end-0 m-3">
                        <i class="fa-solid fa-trash text-danger mx-2" onclick="delet(${i})"></i>
                        <i class="fa-solid fa-pen text-warning" onclick="update(${i})"></i>
                    </div>
                    <h3>${postList[i].auther}</h3>
                    <p>${postList[i].content}</p>
                </div>
                `
    }
    document.querySelector(".content").innerHTML = card
}
function clearArea(){
    area.value = ``
}
function delet(index){
    postList.splice(index,1)
    localStorage.setItem('posts', JSON.stringify(postList))
    display()
}
function update(index){
    area.value = postList[index].content
    // console.log(postList);
    Post.classList.replace("d-block", "d-none")
    updateBtn.classList.replace("d-none", "d-block")
    updateIndex = index
}
function updateValue(){
    postList[updateIndex].content = area.value
    localStorage.setItem('posts', JSON.stringify(postList))
    display()
    Post.classList.replace("d-none", "d-block")
    updateBtn.classList.replace("d-block", "d-none")
    clearArea()
}