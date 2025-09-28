// ch = 47-48 EVENTS

// 5)
var count = 0;
var counterDisplay = document.getElementById('counterValue');

function increaseCounter() {
    count++;
    counterDisplay.innerHTML = count;
}

function decreaseCounter() {
    count--;
    counterDisplay.innerHTML = count;
}

// ch = 49-52 EVENTS
// 1 )
function displayData() {
    var username = document.getElementById('username').value;
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;

    var displayDiv = document.getElementById('displayDiv');

  document.write(
    displayDiv.innerHTML = "<h3>Form Submission Data:</h3><p><strong>Username:</strong> "
    ,username,"</p><p><strong>Email:</strong> ",email,
    "</p><p><strong>Password:</strong> ",password,"</p> " );
};

// 2)

function toggleDetails() {
  var shortDetails = document.getElementById('shortDetails');
  var fullDetails = document.getElementById('fullDetails');
  var readMoreBtn = document.getElementById('readMoreBtn');

  if (fullDetails.style.display === 'none') {
    shortDetails.style.display = 'none';
    fullDetails.style.display = 'inline';
    readMoreBtn.innerHTML = 'Read less';
  } else {
    shortDetails.style.display = 'inline';
    fullDetails.style.display = 'none';
    readMoreBtn.innerHTML = 'Read more';
  }
};

// 3)

