// "use client";
// import axios from "axios";
// import Image from "next/image";
// import { ChangeEvent, useEffect, useState } from "react";

// export default function Home() {
  
//   const[frm,setfrm]=useState({ name:"",email:"",contact:"",subject:""  })
//   const[shw,setshw]=useState([])
  
  
//   function datainsert(e: React.ChangeEvent<HTMLInputElement>){
//     const{name,value}=e.target
//     setfrm({...frm,[name]:value})

//   }

//   function datasubmit(e: React.FormEvent<HTMLFormElement>){
//     e.preventDefault();
//     // axios.post('http://localhost:3003/Student',frm)
//     // axios.post("https://cms.maitretech.com/chintu/items/practice171",frm)
//     axios.post("https://cms.maitretech.com/chintu/items/practice171",frm)
    
   
//     // .post("https://cms.maitretech.com/chintu/items/practice17", frm)
  
//     .then(response=>{
//     alert('data insert')

//     setfrm({
//       name:"",
//       email:"",
//       contact:"",
//       subject:""
//     });
//   })
//   }

//   useEffect(()=>{
//     // axios.get('http://localhost:3003/Student')
    
//     // axios.get("https://cms.maitretech.com/chintu/items/practice171?fields=*.*")
//     // .get("https://cms.maitretech.com/chintu/items/practice17?fields=*.*")
//    axios.get("https://cms.maitretech.com/chintu/items/practice171?fields=*.*")
//     .then(res=>{
//       setshw(res.data)
//     })
//   })




//   return (
    
//     <>
    
//     <h1 className="text-center font-bold bg-blue-900 text-white capitalize">contact form</h1>

//     <form onSubmit={datasubmit} >
//       name: <input type="text" name="name" value={frm.name} onChange={datainsert}/>
//       email: <input type="email" name="email" value={frm.email} onChange={datainsert}/>
//       contact: <input type="number" name="contact" value={frm.contact} onChange={datainsert} />
//       subject: <input type="text" name="subject" value={frm.subject} onChange={datainsert}/>

//       <input type="submit" value='submit'/>

//     </form>

// <table className="w-64 border-2 mt-10">
//   <tbody>
//   <tr>
//     <th>ID</th>
//     <th>NAME</th>
//     <th>EMAIL</th>
//     <th>CONTACT</th>
//     <th>SUBJACT</th>
//   </tr>

//   {
//     shw.map((e)=>{
//       return(<>
//       <tr>

//         <td>{e.id}</td>
//         <td>{e.name}</td>
//         <td>{e.email}</td>
//         <td>{e.contact}</td>
//         <td>{e.subject}</td>
      
//       </tr>
//       </>)
//     })
//   }
//   </tbody>
// </table>

//     </>

//         );
// }

"use client";
import axios from "axios";
import { ChangeEvent, useEffect, useState } from "react";

export default function Home() {
  const [frm, setFrm] = useState({
    name: "",
    email: "",
    contact: "",
    subject: "",
  });
  const [shw, setShw] = useState<any[]>([]); // Make sure `shw` is always an array

  // Input field handling function
  function datainsert(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFrm({ ...frm, [name]: value });
  }

  // Form submit function
  function datasubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // Prevent default form submission
    axios
      .post("https://cms.maitretech.com/chintu/items/practice171", frm)
      .then((response) => {
        alert("Data inserted successfully!");

        // Clear the form fields after submission
        setFrm({
          name: "",
          email: "",
          contact: "",
          subject: "",
        });
      })
      .catch((error) => {
        console.error("Error during data submission:", error);
        alert("Error: Something went wrong while submitting the data.");
      });
  }

  // Fetching data on component mount
  useEffect(() => {
    axios
      .get("https://cms.maitretech.com/chintu/items/practice171?fields=*.*")
      .then((res) => {
        // Check if res.data is an array before setting state
        if (Array.isArray(res.data)) {
          setShw(res.data); // Set `shw` only if it's an array
        } else {
          console.error("Received data is not an array:", res.data);
          alert("Error: Data format is invalid.");
        }
      })
      .catch((error) => {
        console.error("Error fetching data", error);
        alert("Error: Unable to fetch data. Please check the server.");
      });
  }, []); // Empty dependency array to run the effect only once on mount

  return (
    <>
      <h1 className="text-center font-bold bg-blue-900 text-white capitalize">
        Contact Form
      </h1>

      {/* Form for submitting data */}
      <form onSubmit={datasubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={frm.name}
            onChange={datainsert}
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={frm.email}
            onChange={datainsert}
          />
        </div>
        <div>
          <label>Contact:</label>
          <input
            type="number"
            name="contact"
            value={frm.contact}
            onChange={datainsert}
          />
        </div>
        <div>
          <label>Subject:</label>
          <input
            type="text"
            name="subject"
            value={frm.subject}
            onChange={datainsert}
          />
        </div>

        <input type="submit" value="Submit" />
      </form>

      {/* Table to display the fetched data */}
      <table className="w-full border-2 mt-10">
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>EMAIL</th>
            <th>CONTACT</th>
            <th>SUBJECT</th>
          </tr>
        </thead>
        <tbody>
          {/* Ensure shw is an array before using .map() */}
          {Array.isArray(shw) &&
            shw.map((e: any) => {
              return (
                <tr key={e.id}>
                  <td>{e.id}</td>
                  <td>{e.name}</td>
                  <td>{e.email}</td>
                  <td>{e.contact}</td>
                  <td>{e.subject}</td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </>
  );
}
