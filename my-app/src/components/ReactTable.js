import React from "react";
import './ReactTable.css';
const ReactTable = () => {
    const data=[
        { name:'Navya',email:'navyatejareddy@gmail.com',age:21,city:'kadapa'},
        { name:'Kavya',email:'kavya123@gmail.com',age:21,city:'kurnool'},
        { name:'divya',email:'divya999@gmail.com',age:21,city:'hyderabad'},
        { name:'gnanu',email:'gnanu88@gmail.com',age:21,city:'chennai'},
        { name:'supriya',email:'supriya12#@gmail.com',age:21,city:'banglore'},
        { name:'vanaja',email:'vani123@gmail.com',age:21,city:'vizag'},
        { name:'manasa',email:'manu123@gmail.com',age:21,city:'new york'},
        { name:'yeshu',email:'yeshu77@gmail.com',age:21,city:'anantapur'},
        { name:'pravallika',email:'pravs23@gmail.com',age:21,city:'chicago'},
        { name:'keerthi',email:'keerthi66@gmail.com',age:21,city:'tirupati'}
    ];
        
        
    return(
        <div>
            <h2 align="left">Table</h2>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>City</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((user,index)=>(
                      <tr key={index}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.age}</td>
                        <td>{user.city}</td>

                      </tr>


                    
                    ))
                    }

                </tbody>

            </table>
        </div>
    );

    
};
export default ReactTable;
