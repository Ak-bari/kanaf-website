// اطلاعات پروژه‌ها

// هر زمان پروژه جدیدی اضافه کنی، اطلاعاتش را اینجا می‌نویسیم.

const projects = [];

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

        card.href = 'project.html?id=${encodeURIComponent(project.id)}';

        card.innerHTML = `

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