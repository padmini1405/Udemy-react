import Navbar from "../src/Components/Navbar"
import Categories from "../src/Components/Categories"
import Hero from "../src/Components/Hero"
import Recommended from "../src/Components/Recommented"
import Topics from "../src/Components/Topics"
import Popular from "../src/Components/Popular"
import Footer from "./Components/Footer"


function App(){
    return(
        <div>
            <Navbar></Navbar>
            <Categories></Categories>
            <Hero></Hero>
            <Recommended></Recommended>     
            <Topics></Topics> 
            <Popular></Popular>   
            <Footer></Footer>   
        </div>
    )
}

export default App