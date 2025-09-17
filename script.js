
const shoppingList = [];

function addItem(item) {
    shoppingList.push(item);
}

function removeLastItem() {
    shoppingList.pop();
}


function removeItemAtIndex(index) {
    if (index > -1) {
        shoppingList.splice(index, 1);
    }
}

function removeItemAtIndexRefactor(item) {
    // refactor of filteredItems, finding the index without indexOf
    // this seems to be more in the spirit of the assignment
    for (i = 0; i < shoppingList.length; i++){
        if (shoppingList[i].toLowerCase().includes(item.toLowerCase())){
            shoppingList.splice(i, 1);
        }
    }
}

function displayList(){
    console.log(shoppingList);
}


function addItemRefactored(item) {
    // Alternate way to check if item is already on the list
    // if(!shoppingList.includes(item)){
    //     shoppingList.push(item);
    // }

    // seems to practice more of what the lesson taugh us
    for (let itemOnList of shoppingList){
        if(item == itemOnList){
            return;
        }
    }  
    shoppingList.push(item);
    // console.log(shoppingList);
}


function filteredItems(item) {
    // Didn't use it in the UI but I see how it could be useful to search the list
    // and even return the index of an item on the list
    const filteredList =[];
    for (i = 0; i < shoppingList.length; i++){
        if (shoppingList[i].toLowerCase().includes(item.toLowerCase())){
            filteredList.push(item);
            console.log(i);
        }

    }
    console.log(filteredList);

    // // using filter method
    // const filteredByFiltered = shoppingList.filter(shoppingList => shoppingList.toLowerCase().includes(item.toLowerCase()))
    // console.log(filteredByFiltered);
}


const list = document.querySelector('ul');
const input = document.querySelector('input');
const addItemBtn = document.querySelector('button');

addItemBtn.addEventListener('click', () => {
    let item = input.value;
    console.log(item);
    addItemRefactored(input.value);
    displayList();
    input.value = '';

    const listItem = document.createElement('li');
    const span = document.createElement('span');
    const del = document.createElement('button');

    listItem.appendChild(span);
    listItem.appendChild(del);

    span.textContent = item;
    del.textContent = 'Delete';

    list.appendChild(listItem);

    del.addEventListener('click', () => {
        const itemToRemove = span.textContent;

        removeItemAtIndexRefactor(itemToRemove);

        // const index = shoppingList.indexOf(itemToRemove);

        // removeItemAtIndex(index);

        list.removeChild(listItem);

        document.querySelector('input').focus();
        
        displayList();
    });

});

// // In class example below
// // Select or query elements
// const div = document.querySelector('div');
// const input1 = document.getElementById('item');
// const addItemButton = document.getElementById('btn');
// const uL = document.getElementById('ul');

// const removeBtn = document.createElement('button');
//     removeBtn.textContent = 'Remove Last Item';

// div.appendChild(removeBtn);

// function addAndDisplayItems() {
//     // add the item to the array
//     shoppingList.push(input1.value);
//     console.log(shoppingList);
//     // create a new element
//     let li = document.createElement('li');

//     // update the element with text
//     li.textContent = input1.value;
    
//     //append the new element to the ul
//     uL.appendChild(li);
// }

// function removeLastItemandUpdate() {
//     // remove last item from array
//     shoppingList.pop();
//     console.log(shoppingList);

//     // remove the last item from the ul
//     uL.lastElementChild.remove();

// }

// addItemButton.addEventListener('click', addAndDisplayItems);
// removeBtn.addEventListener('click', removeLastItemandUpdate);
