// GET - Obtener y mostrar posts
async function fetchPost() {
    try {
        const response = await fetch('http://localhost:3000/post');
        if (!response.ok) throw new Error("Error al obtener posts");

        const data = await response.json();
        renderPost(data);
        return data;
    } catch (error) {
        console.error(error);
        return [];
    }
}

// POST - Crear un nuevo post
async function createPost(post) {
    try {
        const response = await fetch('http://localhost:3000/post', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(post)
        });

        if (!response.ok) throw new Error("Error al crear el post");
        fetchPost();
    } catch (error) {
        console.error(error);
    }
}

// DELETE - Eliminar un post
async function deletePost(id) {
    try {
        const response = await fetch(`http://localhost:3000/post/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) throw new Error("Error al eliminar el post");
        fetchPost();
    } catch (error) {
        console.error(error);
    }
}

// Renderizar posts
function renderPost(data) {
    const container = document.getElementById("post-container");
    container.innerHTML = "";

    data.forEach(post => {
        const card = document.createElement("div");
        card.classList.add("post-card");

        card.innerHTML = `
            <img src="${post.img}" alt="${post.title}">
            <div class="post-content">
                <h3>${post.title}</h3>
                <p>${post.description}</p>
                <button class="delete-btn" data-id="${post.id}">Eliminar</button>
            </div>
        `;

        container.appendChild(card);
    });

    // Asignar evento a los botones eliminar
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            deletePost(id);
        });
    });
}

// Manejo del formulario
document.getElementById("postForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const newPost = {
        img: document.getElementById("imgUrl").value,
        title: document.getElementById("title").value,
        description: document.getElementById("description").value
    };

    createPost(newPost);

    
});


fetchPost();
