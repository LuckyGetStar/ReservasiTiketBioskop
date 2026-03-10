/* ===============================
   DATA FILM
================================ */

const movies = [

{
id:1,
title:"Interstellar",
genre:"Sci-Fi / Space",
duration:"169 Menit",
price:50000,
poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"
},

{
id:2,
title:"The Dark Knight",
genre:"Action / Hero",
duration:"152 Menit",
price:45000,
poster:"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
},

{
id:3,
title:"Inception",
genre:"Sci-Fi / Mind",
duration:"148 Menit",
price:60000,
poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"
},

{
id:4,
title:"Avengers Endgame",
genre:"Action / Superhero",
duration:"181 Menit",
price:65000,
poster:"https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
},

{
id:5,
title:"John Wick",
genre:"Action / Thriller",
duration:"101 Menit",
price:50000,
poster:"https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg"
},

{
id:6,
title:"Kung Fu Panda",
genre:"Animation / Adventure",
duration:"92 Menit",
price:45000,
poster:"https://image.tmdb.org/t/p/w500/wWt4JYXTg5Wr3xBW2phBrMKgp3x.jpg"
}

];


/* ===============================
   VARIABLE
================================ */

let selectedMovie = null;
let selectedSeats = [];

const occupiedSeats = ['A3','A4','C5','D7','D8'];


/* ===============================
   RENDER MOVIES
================================ */

function renderMovies(){

const list = document.getElementById('movie-list');

list.innerHTML = movies.map(m => `

<div onclick="selectMovie(${m.id})"
class="glass rounded-[2rem] overflow-hidden cursor-pointer hover:scale-[1.03] transition-all">

<img src="${m.poster}" class="w-full h-72 object-cover">

<div class="p-6">

<span class="text-xs text-blue-400">${m.genre}</span>

<h3 class="text-xl font-bold">${m.title}</h3>

<p class="text-xs text-slate-400">${m.duration}</p>

<p class="font-bold mt-2">
Rp ${m.price}
</p>

</div>

</div>

`).join('');

}


/* ===============================
   SELECT MOVIE
================================ */

function selectMovie(id){

selectedMovie = movies.find(m => m.id === id);

document.getElementById('movie-view').classList.add('hidden');
document.getElementById('booking-view').classList.remove('hidden');

document.getElementById('summary-title').innerText = selectedMovie.title;
document.getElementById('summary-genre').innerText = selectedMovie.genre;
document.getElementById('summary-duration').innerText = selectedMovie.duration;

renderSeats();

}


/* ===============================
   BACK TO MOVIES
================================ */

function showMovies(){

document.getElementById('movie-view').classList.remove('hidden');
document.getElementById('booking-view').classList.add('hidden');
document.getElementById('history-view').classList.add('hidden');

}

/* ===============================
   RENDER SEATS
================================ */

function renderSeats(){

const grid = document.getElementById('seat-grid');

const rows = ['A','B','C','D','E'];

grid.innerHTML = rows.map(row => `

<div class="flex gap-2">

${[1,2,3,4,5,6,7,8].map(col => {

const id = row + col;
const isOcc = occupiedSeats.includes(id);

return `<div onclick="toggleSeat('${id}')"
id="seat-${id}"
class="seat ${isOcc?'occupied':''}">
${id}
</div>`;

}).join('')}

</div>

`).join('');

}


/* ===============================
   SELECT SEAT
================================ */

function toggleSeat(id){

if(occupiedSeats.includes(id)) return;

const el = document.getElementById(`seat-${id}`);

const index = selectedSeats.indexOf(id);

if(index > -1){

selectedSeats.splice(index,1);
el.classList.remove('selected');

}else{

selectedSeats.push(id);
el.classList.add('selected');

}

updateSummary();

}


/* ===============================
   UPDATE SUMMARY
================================ */

function updateSummary(){

const total = selectedSeats.length * selectedMovie.price;

document.getElementById('summary-seats').innerText =
selectedSeats.join(', ') || '-';

document.getElementById('summary-total').innerText =
"Rp " + total;

document.getElementById('btn-checkout').disabled =
selectedSeats.length === 0;

}


/* ===============================
   CHECKOUT
================================ */

function checkout(){

const time = document.getElementById("showtime").value;

document.getElementById('booking-view').classList.add('hidden');
document.getElementById('success-view').classList.remove('hidden');

document.getElementById('ticket-movie-title').innerText = selectedMovie.title;
document.getElementById('ticket-seats').innerText = selectedSeats.join(', ');
document.getElementById('ticket-time').innerText = time + " WIB";

document.getElementById('ticket-date').innerText =
new Date().toLocaleDateString('id-ID',{
weekday:'long',
day:'2-digit',
month:'short'
});

let randomCode = "CX-" + Math.floor(Math.random()*999999999);

document.getElementById('ticket-code').innerText = randomCode;


/* ===============================
   SIMPAN KE RIWAYAT
================================ */

let ticketData = {

movie: selectedMovie.title,
seats: selectedSeats.join(', '),
time: time + " WIB",
date: document.getElementById('ticket-date').innerText,
code: randomCode

};

saveTicketHistory(ticketData);

}


/* ===============================
   PRINT
================================ */

function printTicket(){

window.print();

}


/* ===============================
   SAVE HISTORY
================================ */

function saveTicketHistory(ticket){

let history = JSON.parse(localStorage.getItem("cinemaHistory")) || [];

history.push(ticket);

localStorage.setItem("cinemaHistory",JSON.stringify(history));

}


/* ===============================
   SHOW HISTORY
================================ */

function showHistory(){

document.getElementById("movie-view").classList.add("hidden");
document.getElementById("booking-view").classList.add("hidden");
document.getElementById("success-view").classList.add("hidden");

document.getElementById("history-view").classList.remove("hidden");

let history = JSON.parse(localStorage.getItem("cinemaHistory")) || [];

const list = document.getElementById("history-list");

if(history.length === 0){

list.innerHTML = "<p class='text-slate-400'>Belum ada tiket</p>";
return;

}

list.innerHTML = history.map((t,i)=>`

<div onclick="openTicket(${i})"
class="glass p-5 rounded-2xl cursor-pointer hover:scale-[1.02] transition">

<h3 class="text-xl font-bold">${t.movie}</h3>

<p class="text-slate-400 text-sm">
${t.date} • ${t.time}
</p>

<p class="text-blue-400">
Kursi: ${t.seats}
</p>

</div>

`).join("");
}


/* ===============================
   OPEN HISTORY TICKET
================================ */

function openTicket(index){

let history = JSON.parse(localStorage.getItem("cinemaHistory")) || [];

let ticket = history[index];

document.getElementById("history-view").classList.add("hidden");
document.getElementById("success-view").classList.remove("hidden");

document.getElementById('ticket-movie-title').innerText = ticket.movie;
document.getElementById('ticket-seats').innerText = ticket.seats;
document.getElementById('ticket-time').innerText = ticket.time;
document.getElementById('ticket-date').innerText = ticket.date;
document.getElementById('ticket-code').innerText = ticket.code;

}


/* ===============================
   INIT
================================ */

renderMovies();