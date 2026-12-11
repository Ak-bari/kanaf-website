
const ceilings = [
    {
        title: "سقف کناف مدرن",
        image: "../images/project1.jpg",
        description: "طراحی مدرن و ساده برای پذیرایی",
        link: "products/modern.html"
    },
    {
        title: "سقف کناف نور مخفی",
        image: "../images/project2.jpg",
        description: "طراحی سقف همراه با نورپردازی مخفی",
        link: "#"
    },
    {
        title: "سقف کناف کلاسیک",
        image: "../images/project3.jpg",
        description: "طرح‌های کلاسیک و زیبا",
        link: "#"
    }
];

const list = document.getElementById("ceiling-list");

ceilings.forEach(item => {
    list.innerHTML += `
        <div class="ceiling-card">

            <img src="${item.image}" alt="${item.title}">

            <div class="ceiling-info">
                <h3>${item.title}</h3>

                <p>${item.description}</p>

                <a href="${item.link}" class="view-button">
                    مشاهده جزئیات ←
                </a>
            </div>

        </div>
    `;
});
