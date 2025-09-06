const data_arr = [];

function getvalue(event) {
    if (event) event.preventDefault();

    const name = document.getElementById("name").value;
    const profession = document.getElementById("profession").value;
    const age = document.getElementById("age").value;

    const box = document.querySelector(".status");
    box.innerHTML = "";

    if (!name || !profession || !age) {
        const para = document.createElement("p");
        para.textContent = "Error: Please Make sure All the fields are filled before adding in an employee!";
        para.style.color = "red";
        box.appendChild(para);
        return;
    }

    const para = document.createElement("p");
    para.textContent = "Success: Employee Added!";
    para.style.color = "green";
    box.appendChild(para);

    // Add employee to data_arr
    let data1 = {};
    data1["name"] = name;
    data1["profession"] = profession;
    data1["age"] = age;
    data_arr.push(data1);

    // Clear input fields
    document.getElementById("name").value = "";
    document.getElementById("profession").value = "";
    document.getElementById("age").value = "";

    // Render all users
    renderUsers();
}

function renderUsers() {
    const user = document.querySelector('.user');
    user.innerHTML = ""; // clear existing display

    if (data_arr.length === 0) {
        const empty = document.createElement("p");
        empty.id = "empty";
        empty.textContent = "You have 0 Employees.";
        user.appendChild(empty);
        return;
    }

    data_arr.forEach((data, i) => {
        const outerdiv = document.createElement("div");
        outerdiv.style.display = "flex";
        outerdiv.style.alignItems = "center";
        outerdiv.style.marginBottom = "5px";

        const div = document.createElement("div");
        div.classList.add("ech");
        div.style.border = "2px solid white";
        div.style.padding = "5px";

        div.innerHTML = `${i + 1}. &nbsp;&nbsp;&nbsp;&nbsp;   Name: ${data.name}  &nbsp;&nbsp;&nbsp;&nbsp; Profession: ${data.profession}  &nbsp;&nbsp;&nbsp;&nbsp;   Age: ${data.age}`;

        const btn = document.createElement("button");
        btn.textContent = "Delete User";
        btn.style.backgroundColor = "white";
        btn.style.color = "black";
        btn.style.borderRadius = "12px";
        btn.style.width = "100px";
        btn.style.height = "30px";
        btn.style.marginLeft = "10px";

        btn.addEventListener("click", () => {
            data_arr.splice(i, 1);
            renderUsers();
        });

        outerdiv.appendChild(div);
        outerdiv.appendChild(btn);

        user.appendChild(outerdiv);
    });
}
