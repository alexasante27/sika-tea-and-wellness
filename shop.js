// Shop page only: filter by category, search and sort
const grid = document.getElementById("products");
const search = document.getElementById("search");
const sort = document.getElementById("sort");
const filters = document.getElementById("filters");
let category = "All";

const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];
filters.innerHTML = categories.map(c => `<button class="chip" data-cat="${c}">${c}</button>`).join("");

function show() {
    const q = search.value.trim().toLowerCase();
    const list = PRODUCTS.filter(p =>
        (category === "All" || p.category === category) &&
        (p.name + " " + p.desc).toLowerCase().includes(q)
    );
    if (sort.value === "low") list.sort((a, b) => a.price - b.price);
    if (sort.value === "high") list.sort((a, b) => b.price - a.price);
    if (sort.value === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    grid.innerHTML = list.length ? list.map(p => cardHTML(p)).join("") : "<p>No products match your search.</p>";
    filters.querySelectorAll(".chip").forEach(b => b.classList.toggle("active", b.dataset.cat === category));
}

filters.addEventListener("click", e => {
    if (e.target.dataset.cat) { category = e.target.dataset.cat; show(); }
});
search.addEventListener("input", show);
sort.addEventListener("change", show);
show();