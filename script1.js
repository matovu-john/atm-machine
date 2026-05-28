const openRadiosFormButton = document.getElementById('openRadiosFormButton');
const radiosForm = document.getElementById('radiosForm');
const radioButton = document.getElementById('radioButton');
const addStyles = function(element, className) {
  element.classList.add(className);
};
openRadiosFormButton.addEventListener('click', function () {
  addStyles(radiosForm, 'unhide');
  addStyles(radioButton, 'unhide');
   
});
/*
const updateBalance = function (notesCount, selectedValue, index, display) {
   let balance = notesCount * selectedValue;
   cassette[index].balance += balance;
    display.textContent = `${cassette[index].balance.toLocaleString()} UGX`;
  
};
*/
const updateScreen = function (display, balance) {
    display.textContent = `${balance.toLocaleString()} UGX`;
  };

const convertToNumber = function (string) {
  return Number(string);
};
/*
const formatMoney = function (money) {
  return money.toLocaleString() + ' UGX';
}
*/
const createRadioTracker = function (radios) {
  let currentValue = null;
  radios.forEach(function (radio) {
    radio.addEventListener('change', function() {
      currentValue = radio.value;
    });
  });
      return function getCurrentValue() {
    return currentValue
  }
};
const radios = document.querySelectorAll('input[name="note"]');
const getNoteValue = createRadioTracker(radios);
//let selected = convertToNumber(getNoteValue);

const fiftyK = document.getElementById('fiftyK');
const twentyK = document.getElementById('twentyK');
const tenK = document.getElementById('tenK');
const fiveK = document.getElementById('fiveK');
const twoK = document.getElementById('twoK');
const oneK = document.getElementById('oneK');
/*
const cassette = [
  {note: '50k', balance: 0},
  {note: '20k', balance: 0},
  {note: '10k', balance: 0},
  {note: '5k', balance: 0},
  {note: '2k', balance: 0},
  {note: '1k', balance: 0}
];
*/
let grandBalance = [];
  const update = function (display, index, name) {
  display.textContent = grandBalance[index].name
};
        fetch('https://atm-backend-u5o8.onrender.com/get-array', {
         // method: 'POST',
          //  headers: {'Content-Type': 'application/json'},
         //   body: JSON.stringify(selected * notesCount)
          
        })
        .then ((response) => {
          return response.json();
        })
        .then ((arr) => {
          console.log('From server: ', arr);
          //updateScreen(fiftyK, amount);
        grandBalance = arr;
          console.log(grandBalance);
          //update(twentyK, 1, twentyK);
          fiftyK.textContent = `${grandBalance[0].fiftyK.toLocaleString()} UGX`;
          twentyK.textContent = `${grandBalance[1].twentyK.toLocaleString()} UGX`;
          tenK.textContent = `${grandBalance[2].tenK.toLocaleString()} UGX`;
          fiveK.textContent = `${grandBalance[3].fiveK.toLocaleString()} UGX`;
          twoK.textContent = `${grandBalance[4].twoK.toLocaleString()} UGX`;
          oneK.textContent = `${grandBalance[5].oneK.toLocaleString()} UGX`;
        });

const notesInput = document.getElementById('notesInput');
let notesCount = 0;
radioButton.addEventListener('click', function () {

    notesCount = convertToNumber(notesInput.value);
  
  console.log(notesCount);
  let selected = null; 
  
  if (notesInput.value === '') {
    console.log('Please Input the number of notes you would like to add');
    return;
  }
  
  else if (notesInput.value.includes('.')){
      console.log('Input must not include decimals');
    return;
  }
  
  else if (notesInput.value <= 0) {
    console.log('Please enter a positive number');
    return;
  }
    
  else  {
    selected = convertToNumber(getNoteValue());
  
  }

  
  if (selected === null) {
    console.log('Please select the Note you want to update');
    return;
  }

  
  let balance = 0;
  if (selected !== null){
      if (selected === 50000) {
        // updateBalance(notesCount, selected, 0, fiftyK);
        
      
        fetch('https://atm-backend-u5o8.onrender.com/deposit-50k', {
          method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(selected * notesCount)
          
        })
        .then ((response) => {
          return response.json();
        })
        .then ((amount) => {
          console.log('From server: ', amount);
          updateScreen(fiftyK, amount);
        });
      
        console.log(typeof selected);
    } 
      
      else if(selected === 20000) {
         // updateBalance(notesCount, selected, 1, twentyK);

                fetch('https://atm-backend-u5o8.onrender.com/deposit-20k', {
          method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(selected * notesCount)
        })
                .then ((response) => {
          return response.json();
        })
        .then ((amount) => {
          console.log('From server: ', amount);
          updateScreen(twentyK, amount);
        });
    } 
      
      else if (selected === 10000){
       // updateBalance(notesCount, selected, 2, tenK);

      fetch('https://atm-backend-u5o8.onrender.com/deposit-10k', {
          method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(selected * notesCount)
        })
        .then ((response) => {
          return response.json();
        })
        .then ((amount) => {
          console.log('From server: ', amount);
          updateScreen(tenK, amount);
        });
    }
      
      else if (selected === 5000){
        //updateBalance(notesCount, selected, 3, fiveK);

               fetch('https://atm-backend-u5o8.onrender.com/deposit-5k', {
          method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(selected * notesCount)
        })
        .then ((response) => {
          return response.json();
        })
        .then ((amount) => {
          console.log('From server: ', amount);
          updateScreen(fiveK, amount);
        });

        console.log(selected * notesCount);
    }
      
      else if (selected === 2000){
        //updateBalance(notesCount, selected, 4, twoK);

             fetch('https://atm-backend-u5o8.onrender.com/deposit-2k', {
          method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(selected * notesCount)
        })
        .then ((response) => {
          return response.json();
        })
        .then ((amount) => {
          console.log('From server: ', amount);
          updateScreen(twoK, amount);
        });
    } 
      
      else if (selected === 1000){
        //updateBalance(notesCount, selected, 5, oneK);

            fetch('https://atm-backend-u5o8.onrender.com/deposit-1k', {
          method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(selected * notesCount)
        })
        .then ((response) => {
          return response.json();
        })
        .then ((amount) => {
          console.log('From server: ', amount);
          updateScreen(oneK, amount);
        });
    }
  } 
});

