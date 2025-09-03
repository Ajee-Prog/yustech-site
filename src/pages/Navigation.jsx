import React from "react";
import { Link } from "react-router-dom";


export default function Navigation(){
    return (
        <header className="yustech--header">
            <a href=""><img src="./images/yustechLogo2.png" className="yustech--header--image" /></a>
            <div className="yustech--header--wrapper">
                <h4  > 
                    <ul className="yustech--header--title mt-4">
                        <li className="nav-item yustech--home--list"> <Link className=" nav-link" to="/">Home</Link></li>
                        <li className="nav-item yustech--home--list"> <Link className=" nav-link" to="/courses">Courses</Link></li>
                        <li className="nav-item yustech--home--list"> <Link className=" nav-link" to="/services">Services</Link></li>
                        <li className="nav-item yustech--home--list"> <Link className=" nav-link" to="/products">Products</Link></li>
                        <li className="nav-item yustech--home--list"> <Link className=" nav-link" to="/portfolio">Portfolio</Link></li>
                        <li className="nav-item yustech--home--list"> <Link className=" nav-link" to="/blog">Blog</Link></li>
                        <li className="nav-item yustech--home--list"> <Link className=" nav-link" to="community">Community</Link></li>
                        <li className="nav-item yustech--home--list"> <Link className=" nav-link" to="/contact">Contact</Link></li>
                        <li className="nav-item yustech--home--list"> <Link className=" nav-link" to="/about">About Us</Link></li>
                    </ul>
                </h4>
                <h4 className="yustech--header--project" > React Nav test</h4>
            </div>




            {/* <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Features</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Pricing</a>
        </li>
        <li class="nav-item">
          <a class="nav-link disabled" aria-disabled="true">Disabled</a>
        </li>
      </ul>
    </div>
  </div>
</nav> */}
        </header>
    )
}