import react from "react";

const Register = ()=>{
    return(
        <> 
        <style>{`
           .body{
             background-color:black;
             height:100vh;
             display:flex;
             align-items:center;
             justify-content:center;
             background-color:#26242E;
           }
           .container{
             width:400px;
             height:500px;
             background-color:green; 
             border-radius:12px;
             display:flex;
             flex-direction:column;
             background-color:#1C1B22;
           }
            h1{
              margin:10px;
              margin-left:40px;
            }
            h4{
             margin-top:0px;
             margin-left:40px;
             margin-bottom:40px;
            }
           .inputBox:focus{
             outline:none;
             border-color:#A294c2;
           }
           .username{
            display:flex;
            gap:10px;
            padding:0px 0px 20px 40px;
           }
            .username>.inputBox{
              margin:0px 0px 0px 0px;
            width:140px;
            }
           .inputBox{
             outline:none;
             border-radius:5px;
             height:30px;
             width:300px;
             border:2px solid #2D2C35;
             background-color:#2D2C35;
             margin:0px 0px 20px 40px;
            }
            .btn{
             display:flex;
             margin:20px 0px 0px -4px;
             justify-content:center;
             }
            button{
              padding:0px;
              width:310px;
              border-radius:5px;
              height:30px;
              background-color:#6F5CC3;
          }    
        `}</style>
         <div className="body">
            <div className="container">
              <h1>Create an account</h1>
              <h4>Already have an account ? <a href="#">Login</a></h4>
              <div className="username">
                 <input type="text" placeholder="First name" className="inputBox"/>
                 <input type="text" placeholder="Last name" className="inputBox"/>
               </div>
              <input className="inputBox" type="email" placeholder="email" />
              <input className="inputBox" type="password" placeholder="Enter your password" />
              <div className="btn"><button>Create account</button></div>
            </div>
         </div>
        </>
    );
}

export default Register;