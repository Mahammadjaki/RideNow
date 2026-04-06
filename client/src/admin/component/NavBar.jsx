import react from "react";

const NavBar = ()=>{
    return(
        <>
        <style>{`
            .sidebar{
                background-color:#2C362F;
                width:400px;
                height:98vh;
                margin:10px;
                border-radius:15px;
            }
            .title{
                margin:0;
                padding:10px;
            }
            .sub2{
                padding:10px;
                display:flex;
                flex-direction:column;
                gap:20px
                }
            .navItem{
                color:#FFFFFF;
                text-align:start;
                border:none;
                padding:5px;
                font-weight:500;
                font-size:1.2rem;
                background-color:#2C362F;
                diplay:flex;
                align-items:flex-start;
                cursor:pointer;
                border-radius:10px;
            }
            .navItem:hover{
                background-color:#566356;
                transform:scale(1.01);
            }
            .navItem:focus{
                background-color:#566356;
            }
            `}</style>
        <div className="sidebar">
            <div className="sub1"><h1 className="title">RideNow</h1></div>
            <div className="sub2">
                <button className="navItem">Dashboard</button>
                <button className="navItem">Car</button>
                <button className="navItem">Bike</button>
                <button className="navItem">Boooking</button>
                <button className="navItem">Client</button>
            </div>
        </div>
        </>
    );
}

export default NavBar;