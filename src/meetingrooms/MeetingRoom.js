import "./MeetingRoom.css";

import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";
import RoomCard from "../roomcard/RoomCard";

function MeetingRooms(){

const rooms=[

{
id:1,
name:"Conference Room",
capacity:15,
floor:1
},

{
id:2,
name:"Training Hall",
capacity:40,
floor:2
},

{
id:3,
name:"Board Room",
capacity:20,
floor:3
},

{
id:4,
name:"Discussion Room",
capacity:10,
floor:1
}

]

return(

<div>

<Navbar/>

<div className="meeting-container">

<Sidebar/>

<div className="meeting-content">

<h1>Meeting Rooms</h1>

<div className="room-grid">

{
rooms.map((room)=>(
<RoomCard
key={room.id}
room={room}
/>
))
}

</div>

</div>

</div>

</div>

)

}

export default MeetingRooms;