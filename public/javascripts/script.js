// ADD YOUR CODE BELOW 

// 1. Start with an array of strings (ex: "grapes", "bread", "tea")
let todoItems = [
    // add more items here

];

let uploadedImageUrl;


// 2. Create variables for each interactive DOM element
// add more variables below
const addItemButton = document.getElementById('add-item-button');
const list = document.getElementById('list');
const sortBtn = document.getElementById('sort');
const clearBtn = document.getElementById('clear');
const textInput = document.getElementById('text');


// 3. Write a function to display all items in the #list element
function updateList() {
    // clear list before adding new items
    list.innerHTML = '';

    // add your code here
    for (let i = 0; i < todoItems.length; i++) {
        // console.log(todoItems[i])
        const li = document.createElement('li');
        li.innerText = todoItems[i];

        list.appendChild(li);
    }

}

// updateList();

function clickList() {
    const listItemElements = document.querySelectorAll('li');
    for(let i = 0; i < listItemElements.length; i++) {
        listItemElements[i].addEventListener('click', function() {
            // console.log(listItemElements[i].id)
            updateItem(listItemElements[i].id, true);
            // deleteItem(listItemElements[i].id)
            window.location.reload();
        })
    }
}

clickList();

// 4. Handle adding a new item when the form is submitted
addItemButton.addEventListener('click', function () {
    // add your code here
    // 4a. when the user clicks the "Add" button, check whats in the input and store it in a variable
    const newItemText = textInput.value;

    // // 4b. add the new item to the array
    // todoItems.push(newItemText);
    // updateList();

    // textInput.value = "";

    addItem(newItemText);
    window.location.reload(); 
});




// 5. Sort items alphabetically when sortBtn is clicked
sortBtn.addEventListener("click", () => {
    // add your code here
    todoItems.sort();
    updateList();
});



// 6. Clear all items when clearBtn is clicked
clearBtn.addEventListener("click", () => {
    // add your code here
    todoItems = [

    ];
    updateList();
});






function addItem(itemName) {
    const body = {
        name: itemName,
    };

    if (uploadedImageUrl) {
        body.imageUrl = uploadedImageUrl;
    }

    fetch('/item', {
        method: "POST",
        headers: {
            'Content-Type': 'application/json', // Inform the server you're sending JSON
        },
        body: JSON.stringify(body)
    })
        .then(function(response) {
            console.log(response)
            uploadedImageUrl = null;
        });
}

function updateItem(id, isCompleted) {
    fetch('/item/' + id, {
        method: "PUT", 
        headers: {
            'Content-Type': 'application/json', // Inform the server you're sending JSON
        },
        body: JSON.stringify({
            completed: isCompleted,
        })
    })
        .then(function(response) {
            console.log(response)
        })
}

function deleteItem(id) {
    fetch('/item/' + id, {
        method: "DELETE", 
        headers: {
            'Content-Type': 'application/json', // Inform the server you're sending JSON
        },
    })
}

// Uploading images to Cloudinary  
var myWidget = cloudinary.createUploadWidget({
  cloudName: 'deybrw1jy', 
  uploadPreset: 'todolist'
}, (error, result) => { 
    if (!error && result && result.event === "success") { 
      console.log('Done! Here is the image info: ', result.info); 
      uploadedImageUrl = result.info.url;
    }
  }
)

document.getElementById("upload").addEventListener("click", function(){
    myWidget.open();
  }, false);