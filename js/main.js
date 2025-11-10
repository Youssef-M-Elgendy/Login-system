//!  SignUp JS

var userNameInput = document.getElementById("userName");
var userEmailInput = document.getElementById("userEmail");
var userPasswordInput = document.getElementById("userPassword");
var message = document.querySelector(".message")
var userDataList = JSON.parse(localStorage.getItem("dataArray")) || [];


function addUserData() {
    if (userNameInput.value === "" || userEmailInput.value === "" || userPasswordInput.value === "") {
        addBadMessage("All inputs are required!");
        return;
    }
    var emailExists = userDataList.some(function(user) {
        return user.email === userEmailInput.value;
    });
    if (emailExists) {
        addBadMessage("Email already exists!");
        return;
    }
    var data = {
        name: userNameInput.value,
        email: userEmailInput.value,
        password: userPasswordInput.value
    };
    userDataList.push(data);
    localStorage.setItem("dataArray", JSON.stringify(userDataList));
    addGoodMessage("Success!");
    clearInputValue();
}



function clearInputValue() {
    (userNameInput.value = ""),
    (userEmailInput.value = ""),
    (userPasswordInput.value = "");
}

function addBadMessage(text) {
    message.classList.remove("d-none", "text-success");
    message.classList.add("text-danger");
    message.textContent = text;
}

function addGoodMessage(text) {
    message.classList.remove("d-none", "text-danger");
    message.classList.add("text-success");
    message.textContent = text;
}

//! Index JS

var button = document.getElementById("loginButton")

if (button){
    button.addEventListener("click", function() {
    var userEmail = document.getElementById("email").value;
    var userPassword = document.getElementById("password").value;
    if(!userEmail){
        addBadMessage("All inputs is required");
    }
    for (let i = 0; i < userDataList.length; i++) {
        if (userDataList[i].email == userEmail) {
            if (userDataList[i].password == userPassword) {
                localStorage.setItem("welcomeName", userDataList[i].name);
                window.open("home.html", "_self");
                break;
            } else {
                addBadMessage("incorrect email or password.");
            }
        }
        else {
            addBadMessage("All inputs is required.");
        }
    }
});}


document.getElementById("welcomeUserName").innerHTML ="Welcome " + localStorage.getItem("welcomeName");

