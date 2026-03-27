//banner component
import new_banner from "../assests/Images/new_banner.jpg"
// Hero Component 

function Hero(){
  return (
      <div class="student-image">
        <img src={new_banner} alt="student imgae"></img>
        <div class="student-image__offer">
            <h1>Build in-demand skills</h1>
            <p>Get access to 100+ courses from real-world experts with one subscription.</p>
            <button class="btn">Get Personal Plan</button>
        </div>
    </div>
  )
}

export default Hero