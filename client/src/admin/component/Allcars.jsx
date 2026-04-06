import react from 'react';
import NavBar from "./NavBar"
import pic from "./bmw_m5_manhart_racing_mh5_700_2018_4k_2-3840x2160.jpg"

const Allcars = ()=>{
    return(
        <>
            <style>{`
                .page{
                    display:flex;
                }
                .container{
                    background-color:white;;
                    width:100%;
                    height:98vh;
                    margin:10px;
                    border-radius:15px;
                    display:flex;
                    gap:20px;
                }

                .part1{
                    background-color:#2C362F;
                    width:65%;
                    max-height:98vh;
                    border-radius:15px;
                    padding:15px;
                    display:flex;
                    gap:20px;
                    flex-wrap:wrap;
                    overflow:auto;
                    align-content:flex-start;
                }
                .card{
                    height:400px;
                    width:300px;
                    background-color:white;
                    border-radius:10px;
                }
                
                .card-img{
                    width:100%;
                    height:60%;
                    background-image:url(${pic});
                    background-size:cover;
                    background-position:center;
                    border-radius:10px;
                }
                
                h2{
                    color:black;
                    margin:0px;
                }
                h4{
                    color:grey;
                    font-size:0.9rem;
                    margin: 0;
                }
                .price>h2{
                 color:green;
                }
                .b-p{
                    display:flex;
                    margin:10px;
                    justify-content:space-between;
                }
                .part2{
                    background-color:#2C362F;
                    width:35%;
                    height:98vh;
                    border-radius:15px;
                }  
                .details{
                    display:flex;
                    justify-content:space-between;
                    margin:10px;
                    margin-top:40px;
                }
            `}</style>
            <div className="page">
                <NavBar/>
            <div className="container">
            <div className="part1">
                <div className="card">
                <div className="card-img"></div>
                    <div className="b-p">
                        <div className="brand">
                          <h2>Toyota</h2>
                          <h4>sports</h4>
                        </div>
                       <div className="price">
                         <h2>$80</h2>
                        <h4>per day</h4>
                       </div>
                    </div>
                    <div className="details">
                        <h4>manual</h4>
                        <h4>petrol</h4>
                        <h4>Availabel</h4>
                    </div>
                </div>
            </div>
            <div className="part2"></div>
            </div>
            </div>
        </>     
    );
}

export default Allcars;