import React from "react";
import '../CSS/Slot.css';
function SlotList({ slots, bookings, bookSlot }) {

return (

<div>

<h2>Available Slots</h2>

<table>

<thead>
<tr>
<th>Slot Time</th>
<th>Status</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{slots.map((slot, index) => {

const booked = bookings.find(b => b.slot === slot);

return (

<tr key={index}>

<td>{slot}</td>

<td>{booked ? "Booked" : "Available"}</td>

<td>
{booked ? (
<button disabled>Booked</button>
) : (
<button onClick={() => bookSlot(slot)}>Book</button>
)}
</td>

</tr>

);

})}

</tbody>

</table>

</div>

);

}

export default SlotList;
