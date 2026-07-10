window.addEventListener("load", function(){

  setTimeout(function(){

    document
    .getElementById("splashScreen")
    .classList.add("splash-hide");

  },3000);

  displayStudents();

});

function studentLogin(){

  let username =
  document.getElementById("studentUser").value;

  let password =
  document.getElementById("studentPass").value;

  if(username==="student" && password==="1234"){

    document
    .getElementById("loginPage")
    .classList.add("hidden");

    document
    .getElementById("studentDashboard")
    .classList.remove("hidden");

  }else{

    document
    .getElementById("errorMsg")
    .style.display="block";
  }
}

function teacherLogin(){

  let username =
  document.getElementById("teacherUser").value;

  let password =
  document.getElementById("teacherPass").value;

  if(username==="teacher" && password==="1234"){

    document
    .getElementById("loginPage")
    .classList.add("hidden");

    document
    .getElementById("teacherDashboard")
    .classList.remove("hidden");

    displayStudents();

  }else{

    document
    .getElementById("errorMsg")
    .style.display="block";
  }
}

/* LOAD SAVED DATA */
let students =
JSON.parse(localStorage.getItem("students")) || [];

/* SAVE DATA */
function saveStudents(){

  localStorage.setItem(
    "students",
    JSON.stringify(students)
  );

}

function addStudent(){

  let roll =
  document.getElementById("roll").value;

  let name =
  document.getElementById("name").value;

  let course =
  document.getElementById("course").value;

  let marks =
  document.getElementById("marks").value;

  if(roll==="" || name==="" || course==="" || marks===""){
    alert("Please fill all fields");
    return;
  }

  students.push({
    roll:roll,
    name:name,
    course:course,
    marks:marks
  });

  saveStudents();
  displayStudents();

  document.getElementById("roll").value="";
  document.getElementById("name").value="";
  document.getElementById("course").value="";
  document.getElementById("marks").value="";
}

function displayStudents(){

  let table =
  document.getElementById("studentTable");

  if(!table){
    return;
  }

  table.innerHTML="";

  let total = students.length;
  let sum = 0;

  students.forEach((student,index)=>{

    sum += Number(student.marks);

    table.innerHTML += `
      <tr>
        <td>${student.roll}</td>
        <td>${student.name}</td>
        <td>${student.course}</td>
        <td>${student.marks}</td>
        <td>
          <button class="delete-btn" onclick="deleteStudent(${index})">
            Delete
          </button>
        </td>
      </tr>
    `;

  });

  document.getElementById("totalStudents").innerText = total;

  document.getElementById("avgMarks").innerText =
  total===0 ? 0 : Math.round(sum/total);

}

function deleteStudent(index){

  students.splice(index,1);

  saveStudents();
  displayStudents();

}

function searchStudent(){

  let roll =
  document.getElementById("searchRoll").value;

  let student =
  students.find(s => s.roll===roll);

  if(student){

    document.getElementById("dRoll").innerText = student.roll;
    document.getElementById("dName").innerText = student.name;
    document.getElementById("dCourse").innerText = student.course;
    document.getElementById("dMarks").innerText = student.marks;

  }else{

    alert("Student Not Found");

  }
}

function logout(){

  document
  .getElementById("teacherDashboard")
  .classList.add("hidden");

  document
  .getElementById("studentDashboard")
  .classList.add("hidden");

  document
  .getElementById("loginPage")
  .classList.remove("hidden");

}