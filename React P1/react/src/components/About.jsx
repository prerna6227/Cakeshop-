import React from "react";
import "./About.jsx";

function About() {
  return (
    <div className="page about-page">
      <h1>About Us</h1>
      <img 
        src="https://images.unsplash.com/photo-1633464129147-777bdcc97c1d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXMlMjBzdG9yZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
        className="about-img"
      />
      <p>
       Welcome to StepStyle Shoes – Where Comfort Meets Fashion

At StepStyle Shoes, we believe footwear is more than just something you wear—
it’s a reflection of your personality, confidence, and style.
Our mission is to bring you shoes that make every step feel perfect.
      </p>

      <p>
       ✅ Our Promise

We focus on three things:

1. Quality

Every pair is made using premium materials to ensure long-lasting comfort and durability.

2. Style

Our designs follow the latest fashion trends, so you always step out looking your best.

3. Comfort

From cushioned insoles to lightweight soles, our shoes are created to support your feet all day.
      </p>


      <h3>🌸 Why Choose Us?</h3>
      <ul className="about-list">
        <li>Affordable prices</li>
        <li>All sizes available (Kids, Men, Women)</li>
        <li>Fast delivery & easy returns</li>
        <li>Trusted by thousands of customers</li>
      </ul>

     
    </div>
  );
}

export default About;
