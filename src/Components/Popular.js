//Popular Component 
import Python_tutorial from "../assests/Images/Python_tutorial.jpg"
import php_img from "../assests/Images/php_img.jpg";
import AI_img from "../assests/Images/AI_img.jpg";
import mysql_tutorial from "../assests/Images/mysql_tutorial.png"
import web_development from "../assests/Images/web_developement.avif"
import testing from "../assests/Images/testing.jpeg"
import aws from "../assests/Images/aws.jpg"
import java from "../assests/Images/java.webp"

function Popular(){
  return (
    <div class="popular">
        <h1 class="popular__title">Most Popular</h1>
        <p class="popular__subtitle">Pick the best fit</p>
        <div class="popular__container">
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
                <img src={AI_img} alt="python_course_image"></img>
                <h3>The AI Engineer Course 2026: Complete AI Engineer Bootcamp</h3>
                <p>Col Steele</p>
                <p>4.8 ⭐⭐⭐⭐</p>
                <p>1449 <del>4999</del></p>
            </div>
            <div class="course_card">
                <img src={mysql_tutorial} alt="python_course_image"></img>
                <h3>SQL for Data Analysis: Beginner MySQL Business Intelligence</h3>
                <p>John Agnel</p>
                <p>4.9 ⭐⭐⭐⭐</p>
                <p>449 <del>2599</del></p>
            </div>
            <div class="course_card">
                <img src={web_development} alt="web_developement_image"></img>
                <h3>Ultimate Web Development Course 2026 - Build Modern Websites</h3>
                <p>Haris Ali Khan</p>
                <p>3.5 ⭐⭐⭐</p>
                <p>549 <del>4999</del></p>
            </div>
            <div class="course_card">
                <img src={testing} alt="testing_course_image"></img>
                <h3>MasterClass Software Testing with Jira & Agile -Be a QA Lead</h3>
                <p>Rahul Shetty</p>
                <p>3.9 ⭐⭐⭐</p>
                <p>449 <del>2599</del></p>
            </div>
            <div class="course_card">
                <img src={aws} alt="aws_course_image"></img>
                <h3>Ultimate AWS Certified Solutions Architect Associate 2026</h3>
                <p>Stephane Maarek</p>
                <p>4.8 ⭐⭐⭐⭐</p>
                <p>1449 <del>1999</del></p>
            </div>
            <div class="course_card">
                <img src={java} alt="java_course_image"></img>
                <h3>Java Spring Framework, Spring Boot, Spring AI - Gen AI</h3>
                <p>Telusko</p>
                <p>4.9 ⭐⭐⭐⭐</p>
                <p>449 <del>3599</del></p>
            </div>
        </div>
    </div>
  )
}

export default Popular