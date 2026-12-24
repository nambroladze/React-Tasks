import Review from "./components/Review";
import { useState } from "react";

function App() {
  // 1.უნდა შევაგროვოთ სტუდენტის სახელი და ინტერესი usestate variable-ებში
  // 2. ასევე გამოვიტანოთ input-ში რასაც იუზერში შეიყვანს და
  // 3. გადავცეთ Review კომპონენტს სწორი prop-ები და მათი მნიშვნელობები (Review.jsx კოდი არ არის შესაცვლელი)

  return (
    <>
      <section id="feedback">
        <h2>Please share something about you</h2>
        <p>
          <label>Your interests and hobbies</label>
          <textarea defaultValue="your interests" />
        </p>
        <p>
          <label>Your Name</label>
          <input type="text" defaultValue="your name" />
        </p>
      </section>
      <section id="draft">
        <h2>Your feedback</h2>
        <Review />
      </section>
    </>
  );
}

export default App;
