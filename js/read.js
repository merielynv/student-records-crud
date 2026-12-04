// Member 3: Read feature

// Shared list of students (used by update.js)
let students = [];

// Load students from read.php and fill the table
async function renderTable(search) {
    // If no search is passed, keep whatever is typed in the search box
    if (search === undefined) {
        search = document.getElementById("search").value.trim();
    }

    const tbody = document.querySelector("#student-table tbody");

    try {
        const endpoint = "read.php?search=" + encodeURIComponent(search);
        const result = await apiRequest(endpoint);

        if (!result.success) {
            alert(result.message || "Failed to load students.");
            return;
        }

        students = result.data;
        tbody.innerHTML = "";

        // Empty table message
        if (students.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.colSpan = 4;
            cell.textContent = "No records yet";
            row.appendChild(cell);
            tbody.appendChild(row);
            return;
        }

        students.forEach(student => {
            const row = document.createElement("tr");

            // Use textContent (not innerHTML) so names display as plain text
            const nameCell = document.createElement("td");
            nameCell.textContent = student.name;

            const courseCell = document.createElement("td");
            courseCell.textContent = student.course;

            const yearCell = document.createElement("td");
            yearCell.textContent = student.year_level;

            const actionsCell = document.createElement("td");

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.className = "edit-btn";
            editBtn.addEventListener("click", () => startEdit(student.id));

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";
            deleteBtn.addEventListener("click", () => deleteStudent(student.id));

            actionsCell.append(editBtn, deleteBtn);
            row.append(nameCell, courseCell, yearCell, actionsCell);
            tbody.appendChild(row);
        });

    } catch (error) {
        console.error("Read error:", error);
        alert("Something went wrong while loading students.");
    }
}

// Search as the user types
document.getElementById("search").addEventListener("input", function () {
    renderTable(this.value.trim());
});

// Load the table when the page opens
renderTable();