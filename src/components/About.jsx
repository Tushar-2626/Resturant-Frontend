import React from 'react'
import {Link} from "react-router-dom";
import {HiOutlineArrowNarrowRight} from 'react-icons/hi';

const About = () => {
  return (
    <section className='about' id='about'>
        <div className="container">
            <div className="banner">
                <div className="top">
                    <h1 className="heading">ABOUT US</h1>
                    <p>The only thing we're serious about is food.</p>
                </div>
                <p className='mid'>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aspernatur reiciendis animi sed quaerat provident neque aut distinctio, quae impedit veritatis numquam? Impedit doloremque veritatis quis eum? Unde et porro saepe voluptatem natus praesentium voluptatibus doloremque cum, culpa recusandae quos officia a id aut harum aliquid, quis deserunt rem, asperiores doloribus.
                </p>
                <Link to={"/"}>
                Explore Menu { " " } 
                <span>
                    <HiOutlineArrowNarrowRight />
                </span>
                </Link>
            </div>
            <div className="banner">
                <img src="/about.png" alt="about" />
            </div>
        </div>

    </section>
  )
}

export default About