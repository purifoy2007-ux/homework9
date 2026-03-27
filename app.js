$(document).ready(function () {


    // Step 1: Skills Array

    let skills = [];

    function renderSkills(list = skills) {
        $("#skills-list").empty();

        list.forEach((skill, index) => {
            const li = $(`
                <li>
                    <span class="skill-text">${skill}</span>
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </li>
            `);

            // Delete
            li.find(".delete-btn").click(() => {
                skills.splice(index, 1);
                li.slideUp(() => renderSkills());
            });

            // Edit
            li.find(".edit-btn").click(() => {
                const newSkill = prompt("Edit skill:", skill);
                if (newSkill && !skills.includes(newSkill)) {
                    skills[index] = newSkill;
                    renderSkills();
                }
            });

            $("#skills-list").append(li.hide().fadeIn());
        });
    }

    function addSkill() {
        const value = $("#skill-input").val().trim();

        if (!value) return;

        if (skills.includes(value)) {
            alert("Skill already exists!");
            return;
        }

        skills.push(value);
        renderSkills();
        $("#skill-input").val("");
    }

    $("#add-skill-btn").click(addSkill);

    // Keyboard events

    $("#skill-input").keydown(function (e) {
        if (e.key === "Enter") addSkill();
        if (e.key === "Escape") $(this).val("");
    });


    // Bonus: Search Filter

    $("#skill-search").on("input", function () {
        const query = $(this).val().toLowerCase();

        const filtered = skills.filter(skill =>
            skill.toLowerCase().includes(query)
        );

        renderSkills(filtered);
    });


    // Step 2: Navigation Menu

    const navItems = ["skills-section", "projects", "education", "experience"];

    navItems.forEach(id => {
        const item = $(`<li>${id.replace("-", " ")}</li>`);

        item.click(() => {
            $("html, body").animate({
                scrollTop: $("#" + id).offset().top
            }, 500);
        });

        $("#nav-menu").append(item);
    });


    // Step 3: Projects

let projects = [
    {
        title: "Portfolio Website",
        desc: "Personal website built with JavaScript",
        deadline: new Date("2028-03-23"),
        image: "https://images.pexels.com/photos/397195/pexels-photo-397195.jpeg"
    },
    {
        title: "Task Manager",
        desc: "A productivity app for remote users",
        deadline: new Date("2026-04-13"),
        image: "https://images.pexels.com/photos/699459/pexels-photo-699459.jpeg"
    },
    {
        title: "Future Project",
        desc: "CAPSTONE project senior year",
        deadline: new Date("2029-05-13"),
        image: "https://images.pexels.com/photos/414974/pexels-photo-414974.jpeg"
    }
];

    function renderProjects() {
        $("#projects-list").empty();

        projects.forEach(p => {
            const card = $(`
                <div class="project-card">
                    <img src="${p.image}" width="100%">
                    <h3>${p.title}</h3>
                    <p>${p.desc}</p>
                    <p>${p.deadline.toLocaleDateString()}</p>
                </div>
            `);

            $("#projects-list").append(card.hide().fadeIn());
        });
    }

    renderProjects();

    // Sorting
    $("#sort-projects").click(() => {
        projects.sort((a, b) => a.deadline - b.deadline);
        renderProjects();
    });

    // Step 4: Resume Counter

    let count = 0;

    $("#download-resume").click(() => {
        count++;
        $("#download-count").text(count);
        alert("Resume downloaded!");
    });

    // Step 5: Tables

    function createTable(container, data, headers) {
        const table = $("<table>");

        let headerRow = "<tr>";
        headers.forEach(h => headerRow += `<th>${h}</th>`);
        headerRow += "</tr>";

        table.append(headerRow);

        data.forEach(row => {
            let tr = $("<tr>");
            row.forEach(cell => tr.append(`<td>${cell}</td>`));
            table.append(tr);
        });

        $("#" + container).append(table);
    }

    createTable("experience-table-container",
        [["Web Developer", "Company A", "2029"]],
        ["Role", "Company", "Year"]
    );

createTable("education-table-container",
    [
        ["Highschool Diploma", "West Point Highschool", "2025"],
        ["Software Engineering BS", "Northern Arizona University", "2029"]
    ],
    ["Degree", "School", "Year"]
);

});

