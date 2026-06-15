let studentsTable = document.getElementById("studentsTable");
let studentNameInput = document.getElementById("studentNameInput");
let studentAgeInput = document.getElementById("studentAgeInput");
let addBtn = document.getElementById("addBtn");
let nameError = document.getElementById("nameError");
let ageError = document.getElementById("ageError");

addBtn.addEventListener("click", (e) => {
  e.preventDefault();

  let studentNameValue = studentNameInput.value;
  let studentAgeValue = studentAgeInput.value;

  if (!studentNameValue) {
    nameError.innerHTML = "Name field is required !!!";
    ageError.innerHTML = "";
  } else if (!studentAgeValue) {
    ageError.innerHTML = "Age field is required !!!";
    nameError.innerHTML = "";
  } else if (studentNameValue && studentAgeValue) {
    // Hide Error messages if exist
    nameError.innerHTML = "";
    ageError.innerHTML = "";

    // Create a new Row
    let newRow = studentsTable.insertRow(-1); // new <tr>
    let IdCell = newRow.insertCell(0); // new <td> into the created <tr>
    let nameCell = newRow.insertCell(1);
    let ageCell = newRow.insertCell(2);
    let actionsCell = newRow.insertCell(3);

    // Fill cells with values
    IdCell.innerHTML = 1;
    nameCell.innerHTML = studentNameValue;
    ageCell.innerHTML = studentAgeValue;
    actionsCell.innerHTML = "actions";
  }
});
