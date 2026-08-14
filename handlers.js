// Toggles the style with name styleName on the tag, with either the value or
// the default value.
function toggleStyle(el, styleName, value) {
  if (el.style[styleName] === '') {
    el.style[styleName] = value;
  } else {
    el.style[styleName] = '';
  }
}

function onFormSubmit(e) {
  var form = e.target;
  // Prevent the form from actually submitting
  e.preventDefault();

  // Print values of foo input and bar input together to response div
  var a1 = form.foo.value;
  var b1 = form.bar.value;
  document.getElementById("response").textContent = a1 + " " + b1;
}

function formAlert(e) {
  // The target is the button, so we get the form via e.target.form
  var form = e.target.form;
  var a1 = form.foo.value;
  var b1 = form.bar.value;
  alert("foo: " + a1 + "\nbar: " + b1);
}

function toggleBox(e) {
  var box = document.getElementById("box");
  // Toggle the display of the box
  toggleStyle(box, "display", "none");
}

function rotateColors(e) {
  var box = document.getElementById("box");

  // Clear any previous timers so multiple clicks don't overlap
  if (window.colorTimers) {
    window.colorTimers.forEach(clearTimeout);
  }
  window.colorTimers = [];

  // After 4 seconds → blue
  window.colorTimers.push(setTimeout(function () {
    box.style.backgroundColor = "blue";
  }, 4000));

  // After 8 seconds → green
  window.colorTimers.push(setTimeout(function () {
    box.style.backgroundColor = "green";
  }, 8000));

  // After 12 seconds → back to red, then stop
  window.colorTimers.push(setTimeout(function () {
    box.style.backgroundColor = "red";
  }, 12000));
}

function onTagButtonClick(e) {
  var el = e.target;
  var tagsEl = document.getElementById("tags");
  var tags;
  var i;

  if (el.id === "bold-btn") {
    // Toggle text color red on all <b> tags
    tags = tagsEl.getElementsByTagName("b");
    for (i = 0; i < tags.length; i++) {
      toggleStyle(tags[i], "color", "red");
    }
  } else if (el.id === "italic-btn") {
    // Toggle background color gray on all <i> tags
    tags = tagsEl.getElementsByTagName("i");
    for (i = 0; i < tags.length; i++) {
      toggleStyle(tags[i], "backgroundColor", "gray");
    }
  } else if (el.id === "underline-btn") {
    // Toggle border on all <u> tags
    tags = tagsEl.getElementsByTagName("u");
    for (i = 0; i < tags.length; i++) {
      toggleStyle(tags[i], "border", "1px solid blue");
    }
  }
}

function initCanvas() {
  var c = document.getElementById("canvas");
  var ctx = c.getContext("2d");
  // Fill the canvas with the color #ddd
  ctx.fillStyle = "#ddd";
  ctx.fillRect(0, 0, c.width, c.height);
}

function randomColor() {
  var r = (Math.random() * 256 | 0).toString(16);
  var g = (Math.random() * 256 | 0).toString(16);
  var b = (Math.random() * 256 | 0).toString(16);
  return "#" + r + g + b;
}

function drawBox(e) {
  var c = document.getElementById("canvas");
  var ctx = c.getContext("2d");
  var mouseX = e.offsetX;
  var mouseY = e.offsetY;

  // Random width between 50 and 200, height between 50 and 100
  var width = 50 + Math.random() * 150;
  var height = 50 + Math.random() * 50;

  // Center the rectangle around the click point
  var x = mouseX - width / 2;
  var y = mouseY - height / 2;

  // Fill with a random color
  ctx.fillStyle = randomColor();
  ctx.fillRect(x, y, width, height);
}
