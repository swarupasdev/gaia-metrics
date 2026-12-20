import EarthScene from './EarthScene'

function Hero(){
  return(  
    <section className="relative h-screen w-full overflow-hidden">
        <EarthScene/>
        <div className="relative z-10 flex h-screen items-center justify-center">
            {/*Branding will go here*/}
        </div>
    </section>
  )  
}

export default Hero