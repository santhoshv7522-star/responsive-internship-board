const internships = [
    {
        title: "Frontend Developer Intern",
        company: "Tech Solutions",
        domain: "Web Development",
        location: "Remote",
        duration: "3 Months"
    },
    {
        title: "Backend Developer Intern",
        company: "Code Labs",
        domain: "Web Development",
        location: "Chennai",
        duration: "2 Months"
    },
    {
        title: "Full Stack Developer Intern",
        company: "Digital Works",
        domain: "Web Development",
        location: "Remote",
        duration: "3 Months"
    },
    {
        title: "Data Analyst Intern",
        company: "Data World",
        domain: "Data Science",
        location: "Remote",
        duration: "3 Months"
    },
    {
        title: "Machine Learning Intern",
        company: "AI Technologies",
        domain: "Data Science",
        location: "Bangalore",
        duration: "6 Months"
    },
    {
        title: "Data Science Intern",
        company: "Future Analytics",
        domain: "Data Science",
        location: "Chennai",
        duration: "3 Months"
    },
    {
        title: "Java Developer Intern",
        company: "Software Hub",
        domain: "Java",
        location: "Chennai",
        duration: "3 Months"
    },
    {
        title: "Java Programming Intern",
        company: "Smart Systems",
        domain: "Java",
        location: "Remote",
        duration: "2 Months"
    }
];

const internshipList = document.getElementById("internshipList");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const resultCount = document.getElementById("resultCount");

function displayInternships(data) {
    try {
        internshipList.replaceChildren();

        resultCount.textContent = `${data.length} internships found`;

        if (data.length === 0) {
            const message = document.createElement("p");
            message.className = "no-results";
            message.textContent =
                "No internships found. Try another search!";
            internshipList.appendChild(message);
            return;
        }

        data.forEach(internship => {
            const card = document.createElement("article");
            card.className = "internship-card";

            const title = document.createElement("h3");
            title.textContent = internship.title;

            const company = document.createElement("p");
            company.className = "company";
            company.textContent = internship.company;

            const domain = document.createElement("span");
            domain.className = "domain";
            domain.textContent = internship.domain;

            const location = document.createElement("p");
            location.className = "details";
            location.textContent = `Location: ${internship.location}`;

            const duration = document.createElement("p");
            duration.className = "details";
            duration.textContent = `Duration: ${internship.duration}`;

            const applyButton = document.createElement("button");
            applyButton.className = "apply-btn";
            applyButton.type = "button";
            applyButton.textContent = "Apply Now (Demo)";

            applyButton.addEventListener("click", () => {
                alert(
                    "This is a demonstration listing. " +
                    "No real application can be submitted."
                );
            });

            card.append(
                title,
                company,
                domain,
                location,
                duration,
                applyButton
            );

            internshipList.appendChild(card);
        });

    } catch (error) {
        console.error("Display error:", error);

        internshipList.replaceChildren();

        const message = document.createElement("p");
        message.className = "error-message";
        message.textContent =
            "Something went wrong. Please refresh and try again.";

        internshipList.appendChild(message);
        resultCount.textContent = "Unable to load internships";
    }
}

function filterInternships() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedDomain = domainFilter.value;

    const filteredData = internships.filter(internship => {
        const matchesSearch =
            internship.title.toLowerCase().includes(searchText) ||
            internship.company.toLowerCase().includes(searchText) ||
            internship.domain.toLowerCase().includes(searchText) ||
            internship.location.toLowerCase().includes(searchText);

        const matchesDomain =
            selectedDomain === "" ||
            internship.domain === selectedDomain;

        return matchesSearch && matchesDomain;
    });

    displayInternships(filteredData);
}

searchInput.addEventListener("input", filterInternships);
domainFilter.addEventListener("change", filterInternships);

displayInternships(internships);