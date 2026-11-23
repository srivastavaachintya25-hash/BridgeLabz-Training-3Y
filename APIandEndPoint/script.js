const container = document.getElementById("studentContainer");
const button = document.getElementById("loadBtn");

// xmlHTTPRequest, fetch API, axios

async function getUsers(){
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json(); //convert json to js object
    data.forEach((student)=>{
        container.innerHTML += `
    <div class="card">
        <div class="card-body">
            <h5>${student.name}</h5>
            <p>${student.email}</p>
            <p>${student.phone}</p>
        </div>
    </div>
    `
});
}
button.addEventListener("click", function(){
    getUsers();
});