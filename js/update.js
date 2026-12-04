// Member 4: Update feature

// Load a student's data into the form for editing
function startEdit(id) {
    // `students` comes from read.js (Member 3)
    const student = students.find(s => Number(s.id) === Number(id));

    if (!student) {
        alert("Student not found. Please refresh the list.");
        return;
    }

    document.getElementById("student-id").value = student.id;
    document.getElementById("name").value = student.name;
    document.getElementById("course").value = student.course;
    document.getElementById("year").value = student.year_level;

    document.getElementById("save-btn").textContent = "Update Student";
    document.getElementById("cancel-btn").hidden = false;

    document.getElementById("name").focus();
}

// Send the edited student to update.php
async function updateStudent(id, data) {
    try {
        const result = await apiRequest("update.php", "PUT", {
            id: Number(id),
            name: data.name,
            course: data.course,
            year_level: data.year_level
        });

        if (!result.success) {
            alert(result.message || "Failed to update student.");
            return;
        }

        alert("Student updated successfully!");

        resetForm();          // from create.js (Member 2)
        await renderTable();  // from read.js (Member 3)

    } catch (error) {
        console.error("Update error:", error);
        alert("Something went wrong while updating the student.");
    }
}

// Cancel editing and restore the form to "Add" mode
document.getElementById("cancel-btn").addEventListener("click", function () {
    resetForm();
});