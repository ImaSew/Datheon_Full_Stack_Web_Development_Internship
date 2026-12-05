// Dark and Light Theme Toggle

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "Dark Mode";
    } else {
        themeButton.textContent = "Light Mode";
    }

});

// Mobile Hamburger Menu

const menuButton = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Project Modal Functionality

const projectDetails = {
    project1: {
        title: "E-Commerce Web Application",
        description: "An online shopping application that allows users to browse products, search for items, add products to a shopping cart, manage a wishlist and complete purchases. It also includes an admin panel for managing products."
    },

    project2: {
        title: "Online Auction System",
        description: "An online auction system that allows multiple users to participate in auctions. It uses Java EE technologies, EJB and JMS to support auction operations and real-time notifications."
    },

    project3: {
        title: "Mobile Application",
        description: "A mobile application developed with a focus on user-friendly interfaces, smooth navigation and reusable components."
    }
};

function openModal(projectId) {

    const modal = document.getElementById("project-modal");

    document.getElementById("modal-title").textContent =
        projectDetails[projectId].title;

    document.getElementById("modal-description").textContent =
        projectDetails[projectId].description;

    modal.style.display = "flex";
}

function closeModal() {

    document.getElementById("project-modal").style.display = "none";

}

// Close Modal When Clicking Outside

window.addEventListener("click", function (event) {

    const modal = document.getElementById("project-modal");

    if (event.target === modal) {
        closeModal();
    }

});