
const user = localStorage.getItem("loggedInUser");

if (!user) {
    window.location.href = "index.html";
} else {
    document.getElementById("welcomeUser").innerText =
        "Welcome, " + user;
}

function displayJobs(jobData) {
    const jobList = document.getElementById("jobList");

    jobList.innerHTML = "";

    jobData.forEach(job => {
        jobList.innerHTML += `
            <div class="job-card">
                <h3>${job.title}</h3>
                <p>${job.company}</p>
                <p>Location: ${job.location}</p>
                <p>Salary: ${job.salary}</p>
                <p>Experience: ${job.experience}</p>

                <button onclick="viewJob(${job.id})">
                    View Details
                </button>
            </div>
        `;
    });
}

function searchJobs() {
    const value = document.getElementById("searchJob")
        .value.toLowerCase();

    const filtered = jobs.filter(job =>
        job.title.toLowerCase().includes(value) ||
        job.location.toLowerCase().includes(value) ||
        job.company.toLowerCase().includes(value)
    );

    displayJobs(filtered);
}

function viewJob(id) {
    window.location.href = "job-details.html?id=" + id;
}

displayJobs(jobs);
