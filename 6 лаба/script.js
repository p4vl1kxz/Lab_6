const images = [
    ["siam.jpg"],
    ["british.jpg"],
    ["mainecoon.jpg"],
    ["sphynx.jpg"],
    ["persian.jpg"]
];

function selectItem(index) {
    localStorage.setItem("selectedMenu", index);

    const content = document.getElementById("content");
    content.innerHTML = "";

    images[index].forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        content.appendChild(img);
    });

    document.querySelectorAll(".menu-item").forEach((el, i) => {
        el.classList.toggle("active", i === index);
    });
}

window.onload = function() {
    let saved = localStorage.getItem("selectedMenu");
    if (saved === null) saved = 0;
    selectItem(Number(saved));
};