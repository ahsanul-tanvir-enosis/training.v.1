let taskList = [];
let childrens = {};

// 1.getting all input ID
let taskName = document.getElementById("taskName");
let parentTask = document.getElementById("parentTask");
let expectedTimeNeeded = document.getElementById("expectedTimeNeeded");
taskName.required = true;
parentTask.required = true;
expectedTimeNeeded.required = true;

let taskManagerForm = document.getElementById("taskManagerForm");

taskManagerForm.addEventListener("submit", function () {
  event.preventDefault();
  console.log("Form Submit Begin");

  // 2. gettting all values of input
  let taskNameValue = taskName.value;
  let parentTaskValue = parentTask.value;
  let expectedTimeNeededValue = expectedTimeNeeded.value;
  // console.log(taskName, parentTask, expectedTimeNeeded);

  // 3. storing all task to taskList
  let eachTask = {};
  eachTask["taskName"] = taskNameValue;
  eachTask["parentTask"] = parentTaskValue;
  eachTask["expectedTimeNeeded"] = expectedTimeNeededValue;

  taskList.push(eachTask);
  // console.log(taskList);

  // 4. adding new task to parentTask for future 
  let parentTaskId = document.getElementById("parentTask");
  let optionOfParentTask = document.createElement("option");
  optionOfParentTask.value = taskNameValue;
  optionOfParentTask.innerHTML = taskNameValue;
  parentTaskId.append(optionOfParentTask);
//   console.log(parentTask);

  // 5. Adding task to showTaskList
  let showTaskList = document.getElementById("showTaskList");
  if (parentTaskValue == "parentTask") {
    // let showTaskList = document.getElementById("showTaskList");
    // 5.1 creating li element
    let createListItem = document.createElement("li");
    // createListItem.innerHTML = taskNameValue;
    createListItem.innerHTML = `${taskNameValue} (${expectedTimeNeededValue}H)`;
    // createListItem.value = taskNameValue;

    createListItem.id = taskNameValue.toLowerCase().replaceAll(" ", "");
    showTaskList.append(createListItem);
    // console.log(createListItem);
    childrens[createListItem.id] = [];
    // console.log(childrens);
  } else {
    let parentTaskId = parentTaskValue.toLowerCase().replaceAll(" ", "");
    let getParentTask = document.getElementById(`${parentTaskId}`);
    // let taskId = taskNameValue.toLowerCase().replaceAll(' ', '');

    // 5.2 checking if there are any children, if not creating ul element
    if (childrens[parentTaskId].length == 0) {
      let createUnorderList = document.createElement("ul");
      createUnorderList.id = 'showTaskList_' + parentTaskId;
    //   let createListItem = document.createElement("li");
    //   createListItem.innerHTML = taskNameValue;
    //   createListItem.id = taskNameValue.toLowerCase().replaceAll(" ", "");
    //   showTaskList.append(createListItem);
      getParentTask.append(createUnorderList);
    //   console.log(createUnorderList);
    }

    // 5.3 add new children and creating li element
    let chindrenUnorderList = document.getElementById(`showTaskList_${parentTaskId}`);
    let createListItem = document.createElement("li");
    createListItem.innerHTML = `${taskNameValue} (${expectedTimeNeededValue}H)`;
    createListItem.id = taskNameValue.toLowerCase().replaceAll(" ", "");
    chindrenUnorderList.append(createListItem);

    // console.log(createListItem);
    // console.log(chindrenUnorderList);
    childrens[parentTaskId].push(createListItem.id);
    childrens[createListItem.id] = [];
    console.log(childrens);
  }

  console.log(showTaskList);

  console.log("Form Submit End");
});
