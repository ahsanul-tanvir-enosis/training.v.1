let users = [];

let divisions = [
  { id: 1, name: "Dhaka" },
  { id: 2, name: "Chittagong" },
  { id: 3, name: "Khulna" },
];

let districts = [
  { id: 1, name: "Dhaka", divisionId: 1 },
  { id: 2, name: "Chittagong", divisionId: 2 },
  { id: 3, name: "Cox's Bazar", divisionId: 2 },
  { id: 4, name: "Khulna", divisionId: 3 },
  { id: 5, name: "Jessore", divisionId: 3 },
  { id: 6, name: "Gajipur", divisionId: 1 },
];

let form = document.getElementById("contactForm");
// console.log(form);

window.onload = function () {
  console.log("Window begin");
  let divisionDropDown = document.getElementById("division");
  for (let i = 0; i < divisions.length; i++) {
    let option = document.createElement("option");
    option.value = divisions[i].id;
    option.innerHTML = divisions[i].name;
    divisionDropDown.append(option);
  }
};

document
  .getElementById("division")
  .addEventListener("change", function (event) {
    event.preventDefault();
    console.log("change Begin");

    // 1. get value of divisionDropDown
    let divisionId = this.value;
    // console.log(divisionId);

    // 2. get districts array filtered by divisionId
    let filteredDistricts = districts.filter((district) => {
      return district.divisionId == divisionId;
    });

    // let filteredDistricts = [];
    // for(let i=0; i<districts.length; i++){
    //     console.log('divisionId');
    //     if(districts[i].divisionId == divisionId){
    //         // console.log('divisionId');
    //         filteredDistricts.push(districts[i].id);
    //     }
    // }
    // console.log(filteredDistricts);

    // 3. populate done using filtered array
    let districtDropDown = document.getElementById('district');
    districtDropDown.innerHTML = '';
    for (let i = 0; i < filteredDistricts.length; i++) {
      let option = document.createElement("option");
      option.value = filteredDistricts[i].id;
      option.innerHTML = filteredDistricts[i].name;
      districtDropDown.append(option);
    }
    // console.log(districtDropDown);
    console.log("change End");
  });





form.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("form velidation Begin");

  // 1. check if the given id already exists or not
  let id = document.getElementById("student_id").value;
  // console.log(`id : ${id}`);
  for(let i=0; i<users.length; i++){
    // console.log("Users Begin");
    // console.log(users[i], users[i].id, id);
    if(users[i].id==id){
      alert("Students already exist with given id");
      event.preventDefault();
      return false;
    }
  }

  // 2. check if the number is unique or not
  let phone = document.getElementById("student_phone").value;
  for(let i=0; i<users.length; i++){
    if(users[i].phone==phone){
      alert("Phone number already exists");
      event.preventDefault();
      return false;
    }
  }

  // 3. getting all information to create a new user
  let name = document.getElementById("student_name").value;
  let dateOfBirth = document.getElementById("student_dateOfBirth").value;
  let divisionId = document.getElementById("division").value;
  let districtId = document.getElementById("district").value;
  
  let divisionName='';
  for(let i=0; i<divisions.length; i++){
    if(divisions[i].id==divisionId){
      divisionName = divisions[i].name;
      break;
    }
  }

  let dictrictName = '';
  for(let i=0; i<districts.length; i++){
    if(districts[i].id==districtId){
      dictrictName = districts[i].name;
      break;
    }
  }

  // 4. create a new user
  let addNewUser = {};
  // console.log(addNewUser, id);
  addNewUser['id'] = id;
  addNewUser['name'] = name;
  addNewUser['phone'] = phone;
  addNewUser['dateOfBirth'] = dateOfBirth;
  addNewUser['division'] = divisionName;
  addNewUser['district'] = dictrictName;

  // user[district] = district;
  users.push(addNewUser);
  // console.log(addNewUser);
  // phones.push(phone);
  // for(let key in users){
  //     console.log(key, users[key]);
  // }

  // 5. print this user in the table
  let printUserInfo = document.getElementById('print_contactForm');
  let newUser = document.createElement('tr');
  newUser.innerHTML = '';
  newUser.value = id; // it will need when we want to delete this student
  for(let key in addNewUser){
    let newUserProperty = document.createElement('td');
    newUserProperty.innerHTML = `${addNewUser[key]}`;
    newUser.append(newUserProperty);
  }
  printUserInfo.append(newUser);
  console.log("form velidation End");
});
