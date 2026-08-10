let input = document.getElementById("noteInput");
let addBtn = document.getElementById("addBtn");
let noteList = document.getElementById("noteList");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

displayNotes();

addBtn.onclick = () => {

    if(input.value === ""){
        alert("Enter a note");
        return;
    }

    notes.push(input.value);

    saveNotes();

    displayNotes();

    input.value = "";
};

function displayNotes(){

    noteList.innerHTML = "";

    notes.forEach((note,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `
        ${note}

        <div class="actions">

        <button onclick="editNote(${index})">Edit</button>

        <button onclick="deleteNote(${index})">Delete</button>

        </div>
        `;

        noteList.appendChild(li);

    });

}

function deleteNote(index){

    notes.splice(index,1);

    saveNotes();

    displayNotes();

}

function editNote(index){

    let newNote = prompt("Edit Note",notes[index]);

    if(newNote !== null && newNote !== ""){

        notes[index] = newNote;

        saveNotes();

        displayNotes();

    }

}

function saveNotes(){

    localStorage.setItem("notes",JSON.stringify(notes));

}