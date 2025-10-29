const galleryList = document.getElementById("galleryList");
const addForm = document.getElementById("addGalleryForm");

async function loadGallery() {
  const res = await fetch("http://localhost:3000/gallery");
  const data = await res.json();
  galleryList.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.innerHTML = `
      <div style="display:flex; align-items:center;">
        <img src="${item.image}" alt="${item.title}">
        <strong>${item.title}</strong> - ${item.description}
      </div>
      <button onclick="deleteGallery(${item.id})">Delete</button>
    `;
    galleryList.appendChild(div);
  });
}

async function deleteGallery(id) {
  await fetch(`http://localhost:3000/gallery/${id}`, { method: "DELETE" });
  loadGallery();
}

addForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const image = document.getElementById("image").value;
  const description = document.getElementById("description").value;

  await fetch("http://localhost:3000/gallery", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, image, description })
  });

  addForm.reset();
  loadGallery();
});

// Load gallery on page load
loadGallery();
