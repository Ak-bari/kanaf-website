// اطلاعات پروژه‌ها

// هر زمان پروژه جدیدی اضافه کنی، اطلاعاتش را اینجا می‌نویسیم.

const projects = [
    {
        id: 1,
        title: "اجرای سقف کناف مدرن",
        description: "طراحی و اجرای سقف کناف با نورپردازی مخفی",
        image: "images/project1.jpg.jpg",
        category: "ceiling"
    },
    {
        id: 2,
        title: "طراحی سقف پذیرایی",
        description: "نمونه اجرای سقف کناف در پذیرایی",
        image: "images/project2.jpg.jpg",
        category: "ceiling"
    },
    {
        id: 3,
        title: "اجرای دکوراسیون داخلی",
        description: "طراحی مدرن و زیبا برای فضای داخلی",
        image: "images/project3.jpg.jpg",
        category: "other"
    }
];

// بخش نمایش پروژه‌ها

const projectGrid = document.getElementById("projectGrid");

// دسته‌بندی انتخاب‌شده

let selectedCategory = "all";

// نمایش پروژه‌ها در صفحه

function showProjects(category = "all") {

    selectedCategory = category;

    // فیلتر کردن پروژه‌ها بر اساس دسته‌بندی

    const filteredProjects = category === "all"

        ? projects

        : projects.filter(project => project.category === category);

    // پاک کردن محتوای قبلی

    projectGrid.innerHTML = "";

    // اگر پروژه‌ای وجود نداشت

    if (filteredProjects.length === 0) {

        projectGrid.innerHTML = `

            <div class="empty-message">

                <h3>هنوز پروژه‌ای ثبت نشده است.</h3>

                <p>به‌زودی نمونه‌کارهای جدید اضافه می‌شوند.</p>

            </div>

        `;

        return;
    }

    // ساخت کارت پروژه‌ها

    filteredProjects.forEach(project => {

        const card = document.createElement("a");

        card.className = "project-card";

        card.href = `project/project.html?id=${encodeURIComponent(project.id)}`;

        card.innerHTML = `
    <img src="${project.image}" alt="${project.title}">

    <div class="project-info">
        <h3>${project.title}</h3>
        <p>${project.description}</p>

        <span class="view-button">مشاهده بیشتر ←</span>
    </div>
`;

            <img src="${project.image}" alt="${project.title}">

            <div class="project-info">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

            </div>

        `;

        projectGrid.appendChild(card);

    });

}

// کلیک روی دسته‌بندی‌ها

const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(card => {

    card.addEventListener("click", function () {

        const category = this.dataset.category;

        showProjects(category);

    });

});

// نمایش تمام پروژه‌ها در شروع سایت

showProjects();
