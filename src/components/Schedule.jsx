import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Schedule() {

const data = {
  "All Days":[
    {time:"09:00 AM - 09:30 AM",title:"Registration & Welcome Coffee"},
    {time:"09:30 AM - 10:30 AM",title:"Opening Keynote"},
    {time:"10:45 AM - 12:00 PM",title:"Leadership Panel Discussion"},
    {time:"01:00 PM - 02:00 PM",title:"Networking Lunch"},
    {time:"02:00 PM - 03:30 PM",title:"Breakout Workshops"},
    {time:"03:45 PM - 04:45 PM",title:"Closing Keynote"},
    {time:"04:45 PM - 05:00 PM",title:"Certificate Distribution"}
  ],

  "12 Oct":[
    {time:"09:00 AM - 10:00 AM",title:"AI Conference"},
    {time:"10:30 AM - 12:00 PM",title:"React Workshop"},
    {time:"01:00 PM - 03:00 PM",title:"Networking Session"}
  ],

  "13 Oct":[
    {time:"09:00 AM - 11:00 AM",title:"Business Seminar"},
    {time:"12:00 PM - 02:00 PM",title:"Startup Pitch"}
  ],

  "14 Oct":[
    {time:"09:00 AM - 11:00 AM",title:"Closing Ceremony"},
    {time:"11:30 AM - 01:00 PM",title:"Certificate Distribution"}
  ]
};

const [day,setDay]=useState("All Days");

return(
<>
<Navbar/>

<section className="schedule-page">

<h1>Event Schedule</h1>
<p>
Plan your day with our carefully designed event schedule.
Attend inspiring sessions, networking opportunities and interactive workshops.
</p>

<div className="schedule-tabs">

{Object.keys(data).map((item)=>(

<button
key={item}
className={day===item ? "active-tab":""}
onClick={()=>setDay(item)}
>
{item}
</button>

))}

</div>

<div className="timeline">

{data[day].map((event,index)=>(

<div className="timeline-item" key={index}>

<div className="time-box">
{event.time}
</div>

<div className="timeline-dot"></div>

<div className="timeline-text">
{event.title}
</div>

</div>

))}

</div>

</section>

<Footer/>

</>
);

}

export default Schedule;