const listEl = document.getElementById("empList");
const nameEl = document.getElementById("name");
const roleEl = document.getElementById("role");

function loadEmployees() {
  fetch("/api/employees")
    .then(res => res.json())
    .then(data => {
      listEl.innerHTML = "";
      data.forEach(emp => {
        const li = document.createElement("li");
        li.textContent = `${emp.name} - ${emp.role}`;
        listEl.appendChild(li);
      });
    });
}

document.getElementById("addBtn").addEventListener("click", () => {
  const employee = { name: nameEl.value, role: roleEl.value };
  fetch("/api/employees", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee)
  }).then(() => {
    nameEl.value = '';
    roleEl.value = '';
    loadEmployees();
  });
});

loadEmployees();
