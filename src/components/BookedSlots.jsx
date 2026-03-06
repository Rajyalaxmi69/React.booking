import React from "react";
import '../CSS/Slot.css';
function BookedSlots({ bookings }) {

return (

<div>

<h2>Booked Slots</h2>

<table>

<thead>
<tr>
<th>Name</th>
<th>Slot</th>
</tr>
</thead>

<tbody>

{bookings.map((booking, index) => (

<tr key={index}>

<td>{booking.name}</td>
<td>{booking.slot}</td>

</tr>

))}

</tbody>

</table>

</div>

);

}

export default BookedSlots;
