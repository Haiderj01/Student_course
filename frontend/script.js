function getCourses(){
    fetch(API + "/courses")
    .then(res => res.json())
    .then(data => {
        let container = document.getElementById("courses");
        container.innerHTML = "";

        data.forEach(c => {
            let card = document.createElement("div");
            card.className = "course-card";

            card.innerHTML = `
                <h3>${c.title}</h3>
                <p>${c.description}</p>
                <button onclick="enroll('${c._id}')">Enroll</button>
            `;

            container.appendChild(card);
        });
    });
}