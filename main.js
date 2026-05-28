const openBtn = document.querySelector(".open-btn");
const sidebar = document.querySelector(".sidebar");

if (localStorage.getItem("sidebar") === "closed") {
    sidebar.classList.toggle("close");
    openBtn.classList.toggle("active");
}

openBtn.addEventListener("click", function () {
    sidebar.classList.toggle("close");
    openBtn.classList.toggle("active");

    if(sidebar.classList.contains("close")){
        localStorage.setItem("sidebar", "closed")
    }else{
        localStorage.setItem("sidebar", "open")
    }
});


const lightMode = document.querySelector(".dark-mode");
const icon = lightMode.querySelector("i")
const body = document.querySelector("body")

if (localStorage.getItem("dark-mode") === "light-mode") {
    document.body.classList.add("light-mode")
}
lightMode.addEventListener("click", function () {
    body.classList.toggle("light-mode")

    if(document.body.classList.contains("light-mode")){
        localStorage.setItem("dark-mode", "light-mode")
    }else{
        localStorage.setItem("dark-mode", "dark")
    }

    if (document.body.classList.contains("light-mode")) {
        icon.classList.replace("fa-moon", "fa-sun")
    } else {
        icon.classList.replace("fa-sun", "fa-moon")
    }


})

const productsCtx = document.getElementById("products-chart");

new Chart(productsCtx, {
    type: "line", // أنواع: line, bar, pie
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
        datasets: [
            {
                label: "Sales",
                data: [12, 19, 3, 5, 10, 22, 18],
                backgroundColor: "#6366f1",
                borderColor: "#1e3a8a",
                borderWidth: 3,
                pointRadius: 6,
                pointHoverRadius: 10,
                pointBackgroundColor: "#fff",
            },
        ],
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: "#f1f5f9",
                },
            },
        },
        scales: {
            x: {
                ticks: { color: "#94a3b8" },
            },
            y: {
                ticks: { color: "#94a3b8" },
            },
        },
    },
});


const customersCtx = document.getElementById("customers-chart");

new Chart(customersCtx, {
    type: "bar", // أنواع: line, bar, pie
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
        datasets: [
            {
                label: "customers",
                data: [5, 20, 3, 11, 15, 22, 13],
                backgroundColor: "#6366f1",
                borderColor: "#1e3a8a",
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
                hoverBorderWidth: 3,
                barPercentage: 0.6
            },
        ],
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: "#f1f5f9",
                },
            },
        },
        scales: {
            x: {
                ticks: { color: "#94a3b8" },
            },
            y: {
                ticks: { color: "#94a3b8" },
            },
        },
    },
});
