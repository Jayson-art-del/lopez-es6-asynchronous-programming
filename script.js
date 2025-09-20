// Wait for the DOM to be fully loaded before running the script
document.addEventListener("DOMContentLoaded", () => {
  // --- Part 1: ES6 Classes ---
  console.log("--- Part 1: ES6 Classes ---");

  class Student {
    constructor(id, name, age, course) {
      this.id = id;
      this.name = name;
      this.age = age;
      this.course = course;
    }

    introduce() {
      return `Hi, my name is ${this.name}, I am ${this.age} years old, and I am enrolled in ${this.course}.`;
    }
  }

  class Instructor {
    constructor(id, name, subject) {
      this.id = id;
      this.name = name;
      this.subject = subject;
    }

    teach() {
      return `I am ${this.name} and I teach ${this.subject}.`;
    }
  }

  // Creating 3 student objects and 2 instructor objects from the JSON data (static example)
  const student1 = new Student(1, "Ana", 20, "Computer Science");
  const student2 = new Student(4, "Maria", 23, "Data Science");
  const student3 = new Student(5, "James", 21, "Cybersecurity");

  const instructor1 = new Instructor(
    2,
    "Maria Santos",
    "Data Science Fundamentals"
  );
  const instructor2 = new Instructor(
    3,
    "Carlos Dela Cruz",
    "Cybersecurity and Networks"
  );

  console.log(student1.introduce());
  console.log(instructor1.teach());

  // --- Part 2: Asynchronous JavaScript ---
  console.log("\n--- Part 2: Asynchronous JavaScript ---");

  // 1. Fetching data using Promises (.then)
  const fetchDataWithPromises = () => {
    fetch("data.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log("Data fetched with Promises (.then):", data);
      })
      .catch((error) =>
        console.error("Error fetching data with Promises:", error)
      );
  };

  // 2. Fetching data using Async/Await
  const fetchDataWithAsyncAwait = async () => {
    try {
      const response = await fetch("data.json");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      console.log("Data fetched with Async/Await:", data);
    } catch (error) {
      console.error("Error fetching data with Async/Await:", error);
    }
  };

  // Calling both functions to log the data to the console
  fetchDataWithPromises();
  fetchDataWithAsyncAwait();

  // --- Part 3 & 4: Fetch API, Display Data, and Relationships ---

  const outputDiv = document.getElementById("output");

  const displayData = async () => {
    try {
      const response = await fetch("data.json");
      const data = await response.json();
      let htmlContent = "";

      // Part 3.2: Display List of Students
      htmlContent += "<h2>Students</h2><ul>";
      data.students.forEach((student) => {
        // Part 3.3: Highlight students older than 21
        if (student.age > 21) {
          htmlContent += `<li class="highlight">* ${student.name}, Age: ${student.age}, Course: ${student.course}</li>`;
        } else {
          htmlContent += `<li>${student.name}, Age: ${student.age}, Course: ${student.course}</li>`;
        }
      });
      htmlContent += "</ul>";

      // Part 3.2: Display List of Courses
      htmlContent += "<h2>Courses</h2><ul>";
      data.courses.forEach((course) => {
        htmlContent += `<li><strong>${course.title}:</strong> ${course.description}</li>`;
      });
      htmlContent += "</ul>";

      // Part 3.2: Display List of Instructors
      htmlContent += "<h2>Instructors</h2><ul>";
      data.instructors.forEach((instructor) => {
        htmlContent += `<li><strong>${instructor.name}</strong>, Subject: ${instructor.subject}</li>`;
      });
      htmlContent += "</ul><hr>";

      // Part 4.1: Match each student to their course description
      htmlContent += "<h2>Student Course Details</h2>";
      data.students.forEach((student) => {
        const courseDetails = data.courses.find(
          (course) => course.title === student.course
        );
        if (courseDetails) {
          htmlContent += `<p><strong>${student.name}</strong> -> ${student.course} -> <em>${courseDetails.description}</em></p>`;
        }
      });
      htmlContent += "<hr>";

      // Part 4.2: Match each course to an instructor
      htmlContent += "<h2>Course Instructors</h2>";
      data.courses.forEach((course) => {
        // This matching is based on keywords since there's no direct ID link
        const instructor = data.instructors.find(
          (inst) =>
            inst.subject.includes(course.title) ||
            (course.title === "Computer Science" &&
              inst.subject.includes("JavaScript")) ||
            (course.title === "Software Engineering" &&
              inst.subject.includes("JavaScript"))
        );

        if (instructor) {
          htmlContent += `<p><strong>${course.title}</strong> -> Taught by <em>${instructor.name}</em></p>`;
        } else {
          htmlContent += `<p><strong>${course.title}</strong> -> <em>Instructor not listed</em></p>`;
        }
      });

      outputDiv.innerHTML = htmlContent;
    } catch (error) {
      console.error("Failed to display data:", error);
      outputDiv.innerHTML =
        '<p style="color: red;">Error: Could not load data.</p>';
    }
  };

  // Run the main function to display all data
  displayData();
});
