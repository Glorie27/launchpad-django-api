const API_URL = 'http://127.0.0.1:8000/api/projects';

async function loadProjects() {
    const response = await fetch(API_URL);
    const data = await response.json();
    const container = document.getElementById('projects');
    container.innerHTML = '';
    data.forEach(project => {
        const div = document.createElement('div');
        div.className = 'project';
        div.innerHTML = `<h3>${project.title}</h3><p>${project.description}</p>`;
        container.appendChild(div);
    });
}
async function addProject() {
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    if(title === '' || description === '') {
        alert('Please fill in both fields');
        return;
    }   
    await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, description })
    });

    document.getElementById('title').value = '';
    document.getElementById('description').value = '';
    loadProjects(); // Reload projects after adding a new one
}
loadProjects();