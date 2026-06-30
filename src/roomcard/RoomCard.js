import "./RoomCard.css";

function RoomCard({room}){

return(

<div className="room-card">

<h2>{room.name}</h2>

<p>Capacity : {room.capacity}</p>

<p>Floor : {room.floor}</p>

</div>

)

}

export default RoomCard;