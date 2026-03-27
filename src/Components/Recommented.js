// Recommended component
import Python_tutorial from "../assests/Images/Python_tutorial.jpg"
import php_img from "../assests/Images/php_img.jpg";
import AI_img from "../assests/Images/AI_img.jpg";
import mysql_tutorial from "../assests/Images/mysql_tutorial.png"

function Recommended(){
  return (
    <div class="recommended">
        <h1 class="recommended__title">Recommended For You</h1>
        <p>Pick the best fit</p>
        <div class="recommended__container">
            <div class="course_card">
                <img src={Python_tutorial} alt="python_course_image"></img>
                <h3>The Complete Python Bootcamp From Zero to Hero in Python</h3>
                <p>Jose Portilla</p>
                <p>4.6 ⭐⭐⭐</p>
                <p>549 <del>1999</del></p>
            </div>
            <div class="course_card">
                <img src={php_img} alt="php_course_image"></img>
                <h3>Laravel & PHP Mastery: Build 5 Real-World Projects</h3>
                <p>Piotr jura</p>
                <p>3.9 ⭐⭐⭐</p>
                <p>449 <del>1599</del></p>
            </div>
            <div class="course_card">
                <img src={AI_img} alt="AI_course_image"></img>
                <h3>The AI Engineer Course 2026: Complete AI Engineer Bootcamp</h3>
                <p>Col Steele</p>
                <p>4.8 ⭐⭐⭐⭐</p>
                <p>1449 <del>4999</del></p>
            </div>
            <div class="course_card">
                <img src={mysql_tutorial} alt="sql_course_image"></img>
                <h3>SQL for Data Analysis: Beginner MySQL Business Intelligence</h3>
                <p>John Agnel</p>
                <p>4.9 ⭐⭐⭐⭐</p>
                <p>449 <del>2599</del></p>
            </div>
        </div>
    </div>
  )
}

export default Recommended