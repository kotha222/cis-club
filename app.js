console.log("JS is working");


// EVENT DATA

const eventsData = [
    {
        id: 1,
        title: "Workshop: Web Design Basics",
        category: "workshop",
        desc: "Learn HTML, CSS, JS fundamentals.",
        date: "2025-12-09"
    },
    {
        id: 2,
        title: "Programming Contest",
        category: "contest",
        desc: "Test your coding skills!",
        date: "2025-12-13"
    },
    {
        id: 3,
        title: "NATIONAL LANGUAGE FEST",
        category: "seminar",
        desc: "Explore the latest trends in technology.",
        date: "5 & 6 December,2025"
    },
    {
        id: 4,
        title:"AI FEST 2025",
        category:"Contest",
        desc:"Test your coding skill & show Project ",
        date:"27 November"
    }

];

// Utility: check if current page matches filename
function onPage(pageName) {
    return window.location.href.includes(pageName);
}


// EVENTS PAGE (events.html)

if (onPage("events.html")) {

    const categoryFilter = document.getElementById("categoryFilter");
    const searchBox = document.getElementById("searchBox");
    const container = document.getElementById("eventList");

    if (container) {

        function displayEvents(list) {
            container.innerHTML = "";
            list.forEach(ev => {
                container.innerHTML += `
                    <div class="event-box">
                        <h3>${ev.title}</h3>
                        <p><strong>Category:</strong> ${ev.category}</p>
                        <p>${ev.desc}</p>
                        <a href="event-detail.html#${ev.id}" class="details-btn">View Details</a>
                    </div>
                `;
            });
        }

        function filterEvents() {
            let filtered = [...eventsData];

            // Category filter
            if (categoryFilter.value !== "all") {
                filtered = filtered.filter(e => e.category === categoryFilter.value);
            }

            // Search filter
            let text = searchBox.value.toLowerCase();
            filtered = filtered.filter(e => e.title.toLowerCase().includes(text));

            displayEvents(filtered);
        }

        categoryFilter?.addEventListener("change", filterEvents);
        searchBox?.addEventListener("keyup", filterEvents);

        displayEvents(eventsData);
    }
}

// EVENT DETAILS PAGE (event-detail.html)

if (onPage("event-detail.html")) {

    const id = window.location.hash.replace("#", "");
    const event = eventsData.find(e => e.id == id);

    if (event) {
        document.getElementById("eventTitle").textContent = event.title;
        document.getElementById("eventDate").textContent = "Date: " + event.date;
        document.getElementById("eventDesc").textContent = event.desc;
    }
}


// JOIN FORM (members.html)

if (onPage("members.html")) {

    const btn = document.getElementById("joinBtn");

    btn?.addEventListener("click", () => {

        let name = document.getElementById("fullname").value;
        let email = document.getElementById("email").value;
        let dept = document.getElementById("dept").value;
        let id = document.getElementById("studentid").value;
        let reason = document.getElementById("reason").value;

        if (!name || !email || !dept || !id || !reason) {
            alert("Please fill all fields!");
        } else {
            document.getElementById("successMsg").textContent =
                "Your form is submitted successfully!";
        }
    });
}


// CONTACT PAGE (contact.html)

if (onPage("contact.html")) {

    const btn = document.getElementById("sendBtn");

    btn?.addEventListener("click", () => {

        let name = document.getElementById("cName").value;
        let email = document.getElementById("cEmail").value;
        let message = document.getElementById("cMessage").value;

        if (!name || !email || !message) {
            alert("Please fill all fields!");
        } else {
            document.getElementById("contactSuccess").textContent =
                "Thank you! Your message has been sent.";
        }
    });
}
