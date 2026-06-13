
var totalCount = 0;
var editIndex;

var PhotoInput = document.getElementById('mPhoto');
var NameInput = document.getElementById('mName');
var PhoneInput = document.getElementById('mPhone');
var EmailInput = document.getElementById('mEmail');
var AddressInput = document.getElementById('mAddress');
var GroupInput = document.getElementById('mGroup');
var NotesInput = document.getElementById('mNotes');
var FavInput = document.getElementById('mFav');
var EmgInput = document.getElementById('mEmg');
var ContactCard = document.getElementById('ContactCard');
var favoriteList = document.getElementById('favoriteList');
var emergencyList = document.getElementById('emergencyList');
var searchInput = document.getElementById("searchInput");
var updateBtn = document.getElementById("updateBtn");
var saveBtn = document.getElementById("saveBtn");


var contactsarray;
if (localStorage.getItem('contactslist') == null) {
  contactsarray = []
}
else {
  contactsarray = JSON.parse(localStorage.getItem('contactslist'))
  displayContacts(contactsarray)

}


function saveContact() {
  var contact = {
    photo: PhotoInput.value,
    name: NameInput.value,
    phone: PhoneInput.value,
    email: EmailInput.value,
    address: AddressInput.value,
    group: GroupInput.value,
    notes: NotesInput.value,
    fav: FavInput.checked,
    emg: EmgInput.checked,
  }

  if (!validateInput(NameInput.id, NameInput.value)) {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });
    return;
  }

  if (PhoneInput.value.trim() === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: "Please enter a phone number!",
    });
    return;
  }

  if (!validateInput(PhoneInput.id, PhoneInput.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
    });
    return;
  }
  contactsarray.push(contact);
  
  Swal.fire({
    icon: "success",
    title: "Added!",
    text: "Contact has been added successfully.",
    showConfirmButton: false,
    timer: 1500
  });

  resetModal();
  displayContacts(contactsarray);
  localStorage.setItem('contactslist', JSON.stringify(contactsarray));

  var exampleModal = document.getElementById('exampleModal');
  var moadl = bootstrap.Modal.getInstance(exampleModal);
  moadl.hide();
}


//reset
function resetModal() {
  PhotoInput.value = '';
  NameInput.value = '';
  PhoneInput.value = '';
  EmailInput.value = '';
  AddressInput.value = '';
  GroupInput.value = '';
  NotesInput.value = '';
  FavInput.checked = false;
  EmgInput.checked = false;
}

displayContacts(contactsarray)

function displayContacts(contactsarray) {
  var card = ``;
  var favoriteCard = ``;
  var emergencyCard = ``;
  var favCount = 0;
  var emgCount = 0;

  // no contacts
  if (contactsarray.length == 0) {
    ContactCard.innerHTML = `
      <div class="text-center mt-5">
          <i class="fa-solid fa-address-book bg-secondary fs-1 p-3 w-auto "></i>
          <p>No contacts found</p>
          <p class="text-secondary">Click "Add Contact" to get started</p>
        </div>
      `
    return;
  }

  for (var i = 0; i < contactsarray.length; i++) {
    //favorite
    if (contactsarray[i].fav == true) {
      favCount++;
      var noFavorite = document.getElementById("noFavorite");
      if (noFavorite) {
        noFavorite.remove();
      }
      favoriteCard += `
                <div class="p-3 mb-2 fav-color">
                    <div class="d-flex justify-content-between">
                      <div class="d-flex">
                        <div class="small-avatar text-white bg-primary rounded-3">${getInitals(contactsarray[i].name)}</div>
                      <div class="ms-2">
                        <div class="fw-bold mb-1 d-flex align-items-center counts">${contactsarray[i].name}</div>
                        <div class="text-secondary d-flex align-items-center counts">${contactsarray[i].phone}</div>
                      </div>
                      </div>
                      <div>
                        <i class="fa-solid fa-phone bg-success-subtle text-success rounded-3 p-2 w-auto mt-2"></i>
                      </div>
                    </div>
                  </div>
    `
    }
    //emergency
    if (contactsarray[i].emg == true) {
      emgCount++;
      var noEmergency = document.getElementById("noEmergency");
      if (noEmergency) {
        noEmergency.remove();
      }
      emergencyCard += `
                <div class="p-3 mb-2 emg-color">
                    <div class="d-flex justify-content-between">
                      <div class="d-flex">
                        <div class="small-avatar text-white bg-primary rounded-3">${getInitals(contactsarray[i].name)}</div>
                      <div class="ms-2">
                        <div class="fw-bold mb-1 d-flex align-items-center counts">${contactsarray[i].name}</div>
                        <div class="text-secondary d-flex align-items-center counts">${contactsarray[i].phone}</div>
                      </div>
                      </div>
                      <div>
                        <i class="fa-solid fa-phone bg-danger-subtle text-danger rounded-3 p-2 w-auto mt-2"></i>
                      </div>
                    </div>
                  </div>
       `
    }

    card += `
        <div class="col-md-6">
       <div class="card rounded-4 h-100 d-flex flex-column justify-content-between">
            <div class="p-3">
              <div class="d-flex align-items-center mb-2">
                <div class="avatar text-white bg-primary rounded-4 fw-bold ${contactsarray[i].fav == true ? 'favorite' : ''}
                ${contactsarray[i].emg == true ? 'emergency' : ''}"> ${getInitals(contactsarray[i].name)}
                </div>
                <div class="ms-3">
                  <div class="fw-bold fs-6 mb-1">${contactsarray[i].name}</div>
                  <div class="text-secondary d-flex align-items-center"><i
                      class="fa-solid fa-phone bg-primary-subtle text-primary rounded-3 me-2 w-auto"></i>${contactsarray[i].phone}
                  </div>
                </div>
              </div>
              ${contactsarray[i].email ? `
                <div class="mb-2">
                  <i class="fa-solid fa-envelope purple-color text-bg-purple rounded-3 me-2 w-auto"></i>
                  ${contactsarray[i].email}
                </div>` : ''
              }
              ${contactsarray[i].address ? `
                <div class="my-2">
                  <i class="fa-solid fa-location-dot text-success bg-success-subtle rounded-3 me-2 w-auto"></i>
                  ${contactsarray[i].address}
                 </div>` : ''
              }
              ${contactsarray[i].group ? `<span class="bg-warning-subtle px-2 py-1 rounded-3 fw-bold"
                style="font-size: 12px; color: #C76A23;"> ${contactsarray[i].group}</span>` : ''
              }
              ${contactsarray[i].emg == true ? `<span class="bg-danger-subtle text-danger px-2 py-1 rounded-3 fw-bold" style="font-size: 12px;">
                <i class="fa-solid fa-heart-pulse text-danger me-1 ps-0"></i>Emergency
              </span>` : ''}
            </div>
            <div class="card-footer">
              <div class="icons d-flex justify-content-between ">
                <div class="d-flex">
                  <button class= "buttons"><i class="fa-solid fa-phone text-success bg-success-subtle rounded-3 w-auto"></i></button>
                  <button class= "buttons" ><i class="fa-solid fa-envelope purple-color text-bg-purple rounded-3 w-auto"></i></button>
                </div>
                <div class="d-flex ">
                  <button class= "buttons ${contactsarray[i].fav == true ? 'active' : ''}" onclick ='toggleFav(${i})'>
                    <i class = "${contactsarray[i].fav ? 'fa-solid' : 'fa-regular'} fa-star star w-auto rounded-3"></i>
                  </button>
                  <button class= "buttons ${contactsarray[i].emg == true ? 'active' : ''}" onclick ='toggleEmg(${i})'>
                    <i class="${contactsarray[i].emg ? 'fa-solid fa-heart-pulse' : 'fa-regular fa-heart'} heart w-auto rounded-3"></i>
                  </button>
                  <button class= "buttons" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick ='preUpdateContact(${i})'>
                    <i class="fa-solid fa-pen pen w-auto rounded-3"></i></button>
                  <button class= "buttons" onclick ='deleteContact(${i})' >
                    <i class="fa-solid fa-trash trash w-auto rounded-3"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        `

  }

  ContactCard.innerHTML = card;
  favoriteList.innerHTML = favoriteCard;
  emergencyList.innerHTML = emergencyCard;
  //counts
  document.getElementById("totalCount").innerHTML = contactsarray.length;
  document.getElementById("favCount").innerHTML = favCount;
  document.getElementById("emgCount").innerHTML = emgCount;
  document.getElementById("contactsCount").innerHTML = contactsarray.length;
}

function getInitals(Cname) {
  if (!Cname) return '';
  Cname = Cname.trim();
  if (Cname.length == 0) return '';

  var firstchar = Cname.charAt(0).toUpperCase();
  var spaceindex = Cname.indexOf(" ");

  if (spaceindex !== -1 && spaceindex + 1 < Cname.length) {
    var secondchar = Cname.charAt(spaceindex + 1).toUpperCase();
    return firstchar + secondchar;
  }
  return firstchar;
}

function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#606773",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) {
      contactsarray.splice(index, 1);
      displayContacts(contactsarray);
      localStorage.setItem('contactslist', JSON.stringify(contactsarray));
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
      });
    }
  });

}

function toggleFav(index) {
  contactsarray[index].fav = !contactsarray[index].fav;
  displayContacts(contactsarray);
  localStorage.setItem('contactslist', JSON.stringify(contactsarray));
}

function toggleEmg(index) {
  contactsarray[index].emg = !contactsarray[index].emg;
  displayContacts(contactsarray);
  localStorage.setItem('contactslist', JSON.stringify(contactsarray));
}

function search() {
  var searchArr = [];
  for (var i = 0; i < contactsarray.length; i++) {
    if (contactsarray[i].name.toLowerCase().includes(searchInput.value.toLowerCase()) ||
      contactsarray[i].phone.toLowerCase().includes(searchInput.value.toLowerCase()) ||
      contactsarray[i].email.toLowerCase().includes(searchInput.value.toLowerCase())
    ) {
      searchArr.push(contactsarray[i])
    }
  }
  displayContacts(searchArr)
}

function preUpdateContact(index) {
  NameInput.value = contactsarray[index].name;
  PhoneInput.value = contactsarray[index].phone;
  EmailInput.value = contactsarray[index].email;
  AddressInput.value = contactsarray[index].address;
  NotesInput.value = contactsarray[index].notes;
  GroupInput.value = contactsarray[index].group;
  FavInput.checked = contactsarray[index].fav;
  EmgInput.checked = contactsarray[index].emg;

  updateBtn.classList.remove('d-none');
  saveBtn.classList.add('d-none');
  editIndex = index;
}

function updateContact() {
  var contact = {
    photo: PhotoInput.value,
    name: NameInput.value,
    phone: PhoneInput.value,
    email: EmailInput.value,
    address: AddressInput.value,
    group: GroupInput.value,
    notes: NotesInput.value,
    fav: FavInput.checked,
    emg: EmgInput.checked,
  }

  contactsarray.splice(editIndex, 1, contact);
  displayContacts(contactsarray)

  localStorage.setItem('contactslist', JSON.stringify(contactsarray))

  var exampleModal = document.getElementById('exampleModal');
  var moadl = bootstrap.Modal.getInstance(exampleModal);
  moadl.hide();

  resetModal()
  updateBtn.classList.add('d-none');
  saveBtn.classList.remove('d-none');

  Swal.fire({
    icon: "success",
    title: "Updated!",
    text: "Contact has been updated successfully.",
    showConfirmButton: false,
    timer: 1500
  });

}

//validation
var validInputs = document.querySelectorAll('.valid')
for (var i=0; i<validInputs.length; i++){
    validInputs[i].addEventListener('input',function(e){
     var inputId = e.target.id;
     var inputVal = e.target.value;
     validateInput(inputId,inputVal)
    })
}
function validateInput(id,value){
    var regex ={
        mName:/^[a-z\s]{2,50}$/,
        mPhone:/^01[0125][0-9]{8}$/
    }
    var ele = document.getElementById(id)
    if(regex[id].test(value)==true){
       ele.classList.add('is-valid')
       ele.classList.remove('is-invalid')
      ele.nextElementSibling.classList.replace('d-block','d-none')
      return true;

    }
    else{
        ele.classList.add('is-invalid')
         ele.classList.remove('is-valid')
        ele.nextElementSibling.classList.replace('d-none','d-block')
        return false;
    }
}


// displayContects(contactsarray)
