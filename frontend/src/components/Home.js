import img from '../images/background.jpg' 
import happy from '../images/happywoman.jpg' 
import sleep from '../images/woman-sleeping.jpg' 
import family from '../images/family.jpg'  
import { Link } from 'react-router-dom'

const Home = () => {
    return (  
        <div className='text-center'> 
            
            <section className='pt-5 pb-5'> 
            
                <div className='container'>
                
                    <div className='row align-items-center justify-content-between'>

                        
                        <div className='col-md-9 '> 
                            <img src={img} alt='sunset' className='img-fluid text-center rounded-pill'></img>
                        </div>  

                        <div className='col-md-3'> 
                            <h1>Give Thanks</h1> 
                            <Link to='/signup'><button className='btn btn-outline-primary'>Create A Journal</button></Link>
                        </div>  

                    </div>  
                </div> 
            
            </section>
            
            <section className='bg-body-secondary pt-5 pb-5'> 
                
                <div className='row align-items-center justify-content-center'>
                     
                    <div className='container'>
                        <h1>Our Misson</h1>
                        <p > 
                            Life is made up of many blessings that we can take for granted sometimes. By keeping a journal of everything 
                            you are thankful for, you can be reminded that life is a gift.
                        </p> 
                    </div>
            
                </div>   

            </section>

            <section className=' pt-5 pb-5'>
                
                <div className='container' >
                
                    <div className='row align-items-center justify-content-center'>
    
                        <h1 className='mb-3'>Benefits of Gradtitude Journaling </h1>  

                    </div> 

                    <div className='row align-items-baseline justify-content-evenly'>
    
                        <div className="card col-lg-3 mb-3 p-0">
                            <img src={happy} className="card-img-top " alt="..."></img>
                            <div className="card-body">
                                <h3>Reduced Stress</h3>
                                <p className="card-text">Gradtitude jouranling and reduce stress and improve your overall mood.</p>
                            </div>
                        </div> 

                        <div className="card col-lg-3 mb-3 p-0">
                            <img src={sleep} className="card-img-top" alt="..."></img>
                            <div className="card-body"> 
                                <h3>Improved Sleep</h3>
                                <p className="card-text">Graditidue jouranling can improve the quality of your sleep.</p>
                            </div>
                        </div> 

                        <div className="card col-lg-3 mb-0 p-0">
                            <img src={family} className="card-img-top" alt="..."></img>
                            <div className="card-body"> 
                                <h3>Increasesd patience</h3>
                                <p className="card-text">Graditidue jouranaling can improve your patience with your loved ones.</p>
                            </div>
                        </div>
                        
                
                    </div>   

                </div>
            
            </section>

                


        
           
        
        
        
        
        </div> 
        
     );
}
 
export default Home;