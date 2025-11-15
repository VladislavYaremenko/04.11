let activeLi = null;

document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll("li");
    items.forEach(li => {
        li.addEventListener("click", () => {
            if (activeLi) {
                activeLi.style.backgroundColor = "";
            }
            li.style.backgroundColor = "#ffa984";
            activeLi = li;
        });
    });
});
