import "./Dashboard.css";

import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";

function Dashboard(){

return(

<div>

<Navbar/>

<div className="dashboard-container">

<Sidebar/>

<div className="dashboard-content">

<h1>Dashboard</h1>

<div className="cards">

<div className="card">
<h2>10</h2>
<p>Total Rooms</p>
</div>

<div className="card">
<h2>6</h2>
<p>Bookings</p>
</div>

<div className="card">
<h2>4</h2>
<p>Available</p>
</div>

</div>

</div>

</div>

</div>

)

}

export default Dashboard;