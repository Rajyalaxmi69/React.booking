/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;*/
import React, { useState, useEffect } from "react";
import SlotList from "./components/SlotList";
import BookedSlots from "./components/BookedSlots";

function App() {

const slotTimes = [
"9:00 AM - 9:30 AM",
"9:30 AM - 10:00 AM",
"10:00 AM - 10:30 AM",
"10:30 AM - 11:00 AM",
"11:00 AM - 11:30 AM",
"12:00 AM -12:30 AM",
];

const [bookings, setBookings] = useState([]);

useEffect(() => {
const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
setBookings(savedBookings);
}, []);

useEffect(() => {
localStorage.setItem("bookings", JSON.stringify(bookings));
}, [bookings]);

const bookSlot = (slot) => {

const name = prompt("Enter your name");

if (!name) return;

if (bookings.find(b => b.slot === slot)) {
alert("Slot already booked!");
return;
}

setBookings([...bookings, { name, slot }]);
};

return (

<div className="container">

<h1>Slot Booking System</h1>

<SlotList
slots={slotTimes}
bookings={bookings}
bookSlot={bookSlot}
/>

<BookedSlots bookings={bookings} />

</div>
);
}

export default App;

