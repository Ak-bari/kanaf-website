
const categories = [
    {
        title: "سقف",
        image: "../images/project1.jpg",
        description: "انواع مدل‌های سقف کناف مدرن و کلاسیک",
        link: "../ceiling/ceiling.html"
    },
    {
        title: "دیوار کناف",
        image: "../images/project2.jpg",
        description: "طرح‌های مدرن و دکوراتیو دیوار کناف",
        link: "../wall/wall.html"
    },
    {
        title: "نورپردازی",
        image: "../images/project3.jpg",
        description: "انواع نورپردازی و نور مخفی سقف",
        link: "../lighting/lighting.html"
    },
    {
        title: "دکوراسیون داخلی",
        image: "../images/project1.jpg",
        description: "طرح‌های زیبا برای دکوراسیون داخلی",
        link: "../decoration/decoration.html"
    }
];

const projectList = document.getElementById("project-list");

categories.forEach(category => {
    projectList.innerHTML += `
        <a href="${category.link}" class="project-card">
            <img src="${category.image}" alt="${category.title}">
            <div class="project-info">
                <h3>${category.title}</h3>
                <p>${category.description}</p>
                <span>مشاهده مدل‌ها ←</span>
            </div>
        </a>
    `;
});
