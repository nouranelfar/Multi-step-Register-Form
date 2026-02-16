let steps = document.getElementsByClassName("step");
let numOfStep = document.getElementById("num");

let currentStep = 1;

function showStep(stepNumber) {
  Array.from(steps).forEach((step) => {
    if (Number(step.dataset.value) === stepNumber) {
      step.style.display = "flex";
    } else {
      step.style.display = "none";
    }
  });
}

// عرض أول step
showStep(currentStep);
numOfStep.innerHTML = "Step " + currentStep +" of 3";

function nextStep() {
  if (currentStep < steps.length) {
    currentStep++;
    showStep(currentStep);
    numOfStep.innerHTML = "Step " + currentStep +" of 3";
    activeCircle();
  }
}

function prevStep() {
  if (currentStep > 1) {
    currentStep--;
    showStep(currentStep);
    numOfStep.innerHTML = "Step " + currentStep +" of 3";
  }
}


//prevent sending data when continue buttons press.
let form = document.getElementById("MultiStepForm");
let continueBtns = document.getElementsByClassName("continue");
let summaryName = document.getElementById("summary_name");
let summaryEmail = document.getElementById("summary_email");

Array.from(continueBtns).forEach((element) => {
  element.onclick = function () {
  let buttonNum = Number(this.value); 
  currentStep = buttonNum;


//print the summary (name , gmail).
let userName = document.getElementById("username").value;
let userEmail = document.getElementById("user_email").value;
const uservalue = userName.trim();
const usernameRegex = /^[a-zA-Z0-9]{3,}$/;
const emailvalue = userEmail.trim();
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    //Name And Email Validation
    let userError = document.getElementById("userError");
    let emailError = document.getElementById("emailError");
    form.addEventListener("submit" , function(){
      validateUsername();
      validateEmail();
    });

    function validateUsername(){
      if(!usernameRegex.test(uservalue)){
        userError.textContent = "Username must be three letters or more.";
      }else{
        userError.textContent = " ";
      }
    }
    function validateEmail(){
      if(!emailRegex.test(emailvalue)){
        emailError.textContent = "Invalid email format.";
      }else{
        emailError.textContent = " ";
      }
    }
    if(emailRegex.test(emailvalue) & usernameRegex.test(uservalue)){
      nextStep();
    }

summaryName.textContent = userName;
summaryEmail.textContent = userEmail;

  form.addEventListener("submit", function(event){
    event.preventDefault();
  });

  };
});

//function active circle 
function activeCircle(){
  if(currentStep == 1){
    circles[0].classList.add("active_circle");
    circles[1].classList.remove("active_circle");
    circles[2].classList.remove("active_circle");
  }
  if(currentStep == 2){
    circles[1].classList.add("active_circle");
    circles[0].classList.remove("active_circle");
    circles[2].classList.remove("active_circle");
    }
  if(currentStep == 3){
    circles[2].classList.add("active_circle");
    circles[0].classList.remove("active_circle");
    circles[1].classList.remove("active_circle");
  }
}

//handle circles for moving
let circles = document.getElementsByClassName("circle");

Array.from(circles).forEach((element) => {
  element.onclick = function () {
    let buttonNum = Number(this.value); 
    currentStep = buttonNum;

    let userName = document.getElementById("username").value;
    let userEmail = document.getElementById("user_email").value;
    const uservalue = userName.trim();
    const usernameRegex = /^[a-zA-Z0-9]{3,}$/;
    const emailvalue = userEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(emailRegex.test(emailvalue) & usernameRegex.test(uservalue)){
      showStep(currentStep);
      numOfStep.innerHTML = "Step " + currentStep +" of 3";
      activeCircle();
      }
  };
});

//transform the color of answer into purple and add it in the summary topics.
let btns = document.getElementsByClassName("answer_btn");
let summaryUl = document.getElementById("summary_ul");

Array.from(btns).forEach((btn)=>{
  btn.addEventListener("click",()=>{
    btn.classList.toggle("selected");
    summaryUl.textContent = " ";
    let selectedBtns = document.querySelectorAll(".answer_btn.selected");
    Array.from(selectedBtns).forEach(selectedBtn =>{
      let item = document.createElement("li");
      item.textContent = selectedBtn.value;
      summaryUl.appendChild(item);
    })
  })
});