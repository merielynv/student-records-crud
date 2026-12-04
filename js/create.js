// Add a new student
async function addStudent(student) {
    try {
        const result = await apiRequest(
            "create.php",
            "POST",
            student
        );

        if (!result.success) {
            alert(result.message || "Failed to add student.");
            return;
        }

        alert("Student added successfully!");

        resetForm();
        await renderTable();

    } catch (error) {
        console.error("Create error:", error);
        alert("Something went wrong while adding the student.");
    }
}

// Reset student form
function resetForm() {
    document.getElementById("student-form").reset();

    document.getElementById("student-id").value = "";

    document.getElementById("save-btn").textContent = "Add Student";

    document.getElementById("cancel-btn").hidden = true;
}

// Listen for form submission
document.getElementById("student-form").addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const yearLevel = document.getElementById("year").value;

    // Client-side validation
    if (!name || !course || !yearLevel) {
        alert("Please complete all fields.");
        return;
    }

    const year = Number(yearLevel);

    if (!Number.isInteger(year) || year < 1 || year > 5) {
        alert("Year level must be between 1 and 5.");
        return;
    }

    const student = {
        name: name,
        course: course,
        year_level: year
    };

    const studentId = document.getElementById("student-id").value;

    // If editing, call Member 4's function
    if (studentId) {
        await updateStudent(studentId, student);
    } else {
        await addStudent(student);
    }
});