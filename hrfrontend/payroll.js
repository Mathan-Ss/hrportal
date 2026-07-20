document.addEventListener("DOMContentLoaded", () => {

  const tableBody = document.getElementById("payrollTableBody");
  const monthSelect = document.getElementById("monthSelect");
  const yearSelect = document.getElementById("yearSelect");
  const loadBtn = document.getElementById("loadPayrollBtn");

  async function loadPayroll() {

    const month = monthSelect.value;
    const year = yearSelect.value;

    try {

      const API =
        `http://localhost:5000/api/payroll?month=${month}&year=${year}`;

      const res = await fetch(API);

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to fetch payroll");
      }

      const payroll = await res.json();

      tableBody.innerHTML = "";

      payroll.forEach((emp, idx) => {

        const row = document.createElement("tr");

        row.innerHTML = `
          <td>${idx + 1}</td>
          <td>${emp.name}</td>
          <td>₹${emp.basicSalary}</td>
          <td>${emp.absentDays}</td>
          <td>₹${emp.absentDeduction}</td>
          <td>₹${emp.overtimeAmount}</td>
          <td><strong>₹${emp.finalSalary}</strong></td>
        `;

        tableBody.appendChild(row);

      });

    } catch (err) {

      console.error(err);

      tableBody.innerHTML = `
        <tr>
          <td colspan="7">
            ${err.message}
          </td>
        </tr>
      `;

    }

  }

  // Default to current month/year
  const today = new Date();

  monthSelect.value = today.getMonth() + 1;
  yearSelect.value = today.getFullYear();

  loadBtn.addEventListener("click", loadPayroll);

  // Load immediately
  loadPayroll();

});