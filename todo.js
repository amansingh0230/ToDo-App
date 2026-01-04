// Todo list array (data store)
let todoList = [
  {
    item: 'Buy Milk',
    dueDate: '4/10/2023'
  },
  {
    item: 'Go to College',
    dueDate: '4/10/2023'
  }
];

// Page load hote hi list dikhana
displayItems();

// Function to add new todo
function addTodo() {

  // Input elements ko select karna
  let inputElement = document.querySelector('#todo-input');
  let dateElement = document.querySelector('#todo-date');

  // User ke input values lena
  let todoItem = inputElement.value;
  let todoDate = dateElement.value;

  // Todo list me new object push karna
  todoList.push({
    item: todoItem,
    dueDate: todoDate
  });

  // Input fields clear karna
  inputElement.value = '';
  dateElement.value = '';

  // Updated list show karna
  displayItems();
}

// Function to show todos on screen
function displayItems() {

  // Container jaha todo dikhani hai
  let containerElement = document.querySelector('.todo-container');

  // Empty HTML string
  let newHtml = '';

  // Todo list loop
  for (let i = 0; i < todoList.length; i++) {

    // Object destructuring
    let { item, dueDate } = todoList[i];

    // HTML create karna
    newHtml += `
      <span>${item}</span>
      <span>${dueDate}</span>

      <!-- Delete button -->
      <button class="btn-delete"
        onclick="todoList.splice(${i}, 1);
        displayItems();">
        Delete
      </button>
    `;
  }

  // Container ke andar HTML inject karna
  containerElement.innerHTML = newHtml;
}
