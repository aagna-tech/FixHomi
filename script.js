// BOOKING DATABASE
function bookService() {
  let name = document.getElementById("name").value.trim();
  let service = document.getElementById("service").value.trim();

  if(name === "" || service === "") {
    document.getElementById("msg").innerText = "⚠ Fill all fields!";
    return;
  }

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  let newBooking = {
    name: name,
    service: service,
    time: new Date().toLocaleString()
  };

  bookings.push(newBooking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  document.getElementById("msg").innerText = "✅ Booked Successfully!";

  countServices();
}


// TRACKING SYSTEM
function startTracking() {
  let steps = [
    {text:"Assigned", id:"step1", value:30},
    {text:"On Way", id:"step2", value:70},
    {text:"Arrived", id:"step3", value:100}
  ];

  let i = 0;

  document.getElementById("progressBar").style.width = "0%";
  document.querySelectorAll(".steps span").forEach(s => s.classList.remove("active"));

  function next() {
    if(i < steps.length){
      document.getElementById("statusText").innerText = steps[i].text;
      document.getElementById("progressBar").style.width = steps[i].value + "%";
      document.getElementById(steps[i].id).classList.add("active");

      i++;
      setTimeout(next, 2000);
    }
  }

  next();
}


// SERVICE COUNT
function countServices() {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  let plumbing = 0, electrical = 0, cleaning = 0, carpentry = 0;

  bookings.forEach(b => {
    let s = b.service.toLowerCase();

    if(s.includes("plumb")) plumbing++;
    else if(s.includes("elect")) electrical++;
    else if(s.includes("clean")) cleaning++;
    else if(s.includes("carp")) carpentry++;
  });

  document.getElementById("plumbingCount").innerText = plumbing;
  document.getElementById("electricalCount").innerText = electrical;
  document.getElementById("cleaningCount").innerText = cleaning;
  document.getElementById("carpentryCount").innerText = carpentry;
}

// run on load
countServices();