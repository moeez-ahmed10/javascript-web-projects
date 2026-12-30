const button = document.getElementById("btn");
const resultDiv = document.getElementById("result");

button.addEventListener("click", function () {

  // Input value
  let number = document.getElementById("numberInput").value;
  number = Number(number);

  // Clear previous table (if any)
  resultDiv.innerHTML = "";

  // Generate table lines
  for (let i = 1; i <= 10; i++) {
    let tableLine = number + " x " + i + " = " + (number * i);
    let p = document.createElement("p");
    p.textContent = tableLine;
    resultDiv.appendChild(p);
  }

  // Create Delete Table button
  let deleteBtn = document.createElement("button");
  deleteBtn.id = "deleteBtn";
  deleteBtn.textContent = "Delete Table";
  resultDiv.appendChild(deleteBtn);

  // Delete button click event
  deleteBtn.addEventListener("click", function () {
    resultDiv.innerHTML = ""; // Remove table + button
  });
});
