// Firebase Config
var firebaseConfig = {
    apiKey: "AIzaSyBhzVAH_jW6XsMUMbmlQD7lDDx8fSaxUV4",
    authDomain: "todo-database-4d29c.firebaseapp.com",
    databaseURL: "https://todo-database-4d29c-default-rtdb.firebaseio.com",
    projectId: "todo-database-4d29c",
    storageBucket: "todo-database-4d29c.firebasestorage.app",
    messagingSenderId: "378322046761",
    appId: "1:378322046761:web:34171fa2c4332355cb7138"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

var database = firebase.database();
var todoRef = database.ref("todos");


// Add todos
function add_input() {
    var todo_input = document.getElementById("todo_input");

    if (todo_input.value.trim() === "") return;

    var new_todo = {
        text: todo_input.value
    };

    todoRef.push(new_todo);
    todo_input.value = "";
}


// Fetch todo (Real time)
todoRef.on("value", function (snapshot) {
    var list = document.getElementById("todo_list");
    list.innerHTML = "";

    var todos = snapshot.val();

    if (!todos) return;

    for (var key in todos) {
        var data = todos[key];

        var li = document.createElement("li");

        var span = document.createElement("span");
        span.innerText = data.text;

        var editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.className = "edit"
        editBtn.onclick = function (k, t) {
            return function () {
                editTodo(k, t);
            };
        }(key, data.text);

        var deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete"

        deleteBtn.onclick = function (k) {
            return function () {
                deleteTodo(k);
            };
        }(key);

        var div = document.createElement("div");
        div.appendChild(editBtn);
        div.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(div);

        list.appendChild(li);
    }
});


// Edit todo
function editTodo(key, oldText) {
    var newText = prompt("Edit your todo:", oldText);

    if (newText !== null && newText.trim() !== "") {
        todoRef.child(key).update({
            text: newText
        });
    }
}


// Delete todo
function deleteTodo(key) {
    todoRef.child(key).remove();
}