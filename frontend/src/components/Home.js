import img from '../images/background.jpg' 
import happy from '../images/happywoman.jpg' 
import sleep from '../images/woman-sleeping.jpg' 
import family from '../images/family.jpg'  
import { Link } from 'react-router-dom'

const Home = () => {
    return (  
        <div> 
            
            <div className='container text-center'>
            
                <div className='row align-items-center justify-content-between mt-5 mb-5'>

                    
                    <div className='col-md-9 '> 
                        <img src={img} alt='sunset' className='img-fluid text-center rounded-pill'></img>
                    </div>  

                    <div className='col-md-3'> 
                        <h1>Give Thanks</h1> 
                        <Link to='/signup'><button className='btn btn-outline-primary'>Create A Journal</button></Link>
                    </div> 


                    
                    
            
                </div> 

                <div className='row align-items-center justify-content-center mt-5 mb-5'>
 
                    <h1 className='mb-5 mt-5'>Our Misson</h1>
                    <p > 
                        Life is made up of many blessings that we can take for granted sometimes. By keeping a journal of everything 
                        you are thankful for, you can be reminded that life is a gift.
                    </p>
            
                </div>  

                <div className='row align-items-center justify-content-center mt-5 mb-5'>
 
                    <h1 className='mb-5 mt-5'>Benefits of Gradtitude Journaling </h1>  

                    


            
                </div> 

                <div className='row align-items-baseline justify-content-evenly mt-5 mb-5'>
 
                    <div class="card col-lg-3 mb-3 p-0">
                        <img src={happy} class="card-img-top " alt="..."></img>
                        <div class="card-body">
                            <h3>Reduced Stress</h3>
                            <p class="card-text">Gradtitude jouranling and reduce stress and improve your overall mood.</p>
                        </div>
                    </div> 

                    <div class="card col-lg-3 mb-3 p-0">
                        <img src={sleep} class="card-img-top" alt="..."></img>
                        <div class="card-body"> 
                            <h3>Improved Sleep</h3>
                            <p class="card-text">Graditidue jouranling can improve the quality of your sleep.</p>
                        </div>
                    </div> 

                    <div class="card col-lg-3 mb-3 p-0">
                        <img src={family} class="card-img-top" alt="..."></img>
                        <div class="card-body"> 
                            <h3>Increasesd patience</h3>
                            <p class="card-text">Graditidue jouranaling can improve your patience with your loved ones.</p>
                        </div>
                    </div>
                    
            
                </div> 

                


        
            
            </div>
        
        
        
        
        </div> 
        
     );
}
 
export default Home;