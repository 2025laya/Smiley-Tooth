import logo from "./image/logo.png";
import blue from "./image/blue5.png";
import { useState } from "react";
import Swal from 'sweetalert2';
export default function Signin({setpage}) {
  const [form, setform] = useState({
     fullname:"",
     email: "",
     password: "",
   });
   function gotosignup(){
    setpage("signup");
   }
   function emailchange(event) {
     setform({ ...form, email: event.target.value });
   }
   function passwordchange(event) {
     setform({ ...form, password: event.target.value });
   }
   function namechange(event){
     setform({...form,fullname:event.target.value});
   }
   function phonchange(event){
     setform({...form,phon:event.target.value})
   }
   async function submit(event) {
     event.preventDefault();
     console.log(form.fullname,form.email, form.password,form.phon);
     const data={fullname:form.fullname,email:form.email,password:form.password,phon:form.phon};
     console.log("register data", data);
   
   try{
     const response = await fetch("http://localhost:5000/api/auth/register",{
       method:'POST',
       headers:{
         'content-Type':"application/json"
       },
       body:JSON.stringify(data)
     });
     const result= await response.json();
     if(!response.ok){
       Swal.fire({
                  title: "Incorrect password or email",        
                  text: result.msg,   
                  icon: 'error',        
                  confirmButtonText:'Ok',
                  confirmButtonColor: '#d33', 
                  timer: 3000  
                 }) 
                 return;
     }
     console.log("success",result);
          Swal.fire({
                  title: "Success!",        
                  text:   "The operation was completed successfully",   
                  icon: 'success',        
                  confirmButtonText:'Ok',
                  confirmButtonColor: '#3085d6', 
                  timer: 1000  
                 }) 
               //   .then(()=>{
               //  props.setpage('home');})
   }
   catch(error){
 console.error("error",error)
   }}
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        // background: " linear-gradient(135deg, #FFFFFF 0%, #92afd5 55%, #E3F0FF 100%)",
                background: " linear-gradient(to right, #4692f6 , #f8fafc)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "3%",
          alignItems: "center",
          justifyContent: "center",
          paddingLeft: "7%",
          width:"45%"
        }}
      >
        <div
          style={{
            marginbottom: "20px:",
            marginLeft: "60px",
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
            alignItems: "center",
          }}
        >
          <img src={logo} alt="logo" style={{ width: "7%" }} />
          <h2 style={{ fontSize: "50px" }}>Smiley Tooth</h2>
        </div>

        <h2 style={{ marginLeft: "60px" }}>Sign   In</h2>
    
         <h4 style={{ marginLeft: "60px" }}>welcome to your smile portal</h4>
        <form  onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "20%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5%" }}>
            <i class="fa-regular fa-envelope"></i>

            <input
              name="email"
              type="email"
              value={form.email}
              placeholder="Email"
              onChange={emailchange}
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                backgroundColor: " linear-gradient(to right, #f8fafc, #17191c)",
                fontSize: "20px",
              }}
              required
            />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "5%" }}>
            <i class="fa-solid fa-lock"></i>

            <input
              name="password"
              type="text"
              value={form.password}
              onChange={passwordchange}
              placeholder="password"
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                fontSize: "20px",
              }}
              required
            />
          </div>
          <div>
          <button onClick={submit}
            style={{
              marginLeft: "55px",
              width: "250px",
              background: "linear-gradient(90deg, #3B82F6 0%, #4DA3F8 50%, #60B5FA 100%)",
              
              border: "none",
              boxShadow: "gray 3px -2px 8px 0px",
              color: "#ffffff",
              padding: "8px",
              borderRadius: "30px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "20px",
            }}
          >
            Sign In
          </button>
            <button style={{border:"none" ,backgroundColor:"transparent",width:"60%",marginTop:"10px"}} onClick={gotosignup}> Sign Up</button>
              </div>
        </form>
      </div>
      <img src={blue} alt="blue" style={{ width: "55%" }} />
    </div>
  );
}
