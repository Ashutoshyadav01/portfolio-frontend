import React, { useEffect, useState } from "react";
import styles from "./Contact.module.css";
import { getImageUrl } from "../../utils";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    purpose: "",
  });

  useEffect(() => {
    console.log(formData.name + " " + formData.age + " " + formData.purpose);
  }, [formData]);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
  
    fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Success:", data);
        setFormData(
          {
            name: "",
            age: "",
            purpose: "",
          }
        )
        alert("Form submitted successfully!"); // Optional feedback for user
      })
    
      .catch((error) => {
        console.error("Error:", error);
        alert("Error submitting form. Check console for details.");
      });
  }
  
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Contact Me</h2>
        <form onSubmit={handleSubmit} className={styles.formRow}>
          <input
            type="text"
            name="name"
            placeholder="Enter your name.."
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="age"
            placeholder="Enter your age.."
            onChange={handleChange}
            required
          />
          <textarea
            type="text"
            name="purpose"
            placeholder="Enter the purpose"
            onChange={handleChange}
            required
          />
          <button type="submit" className={styles.submitButton}>
            Submit
          </button>
        </form>
      </div>
      <ul className={styles.links}>
        <li className={styles.link}>
          <img src={getImageUrl("contact/emailIcon.png")} alt="Email icon" />
          <a href="mailto:ashuyadav5028246@gmail.com">
            ashuyadav5028246@gmail.com
          </a>
        </li>
        <li className={styles.link}>
          <img
            src={getImageUrl("contact/linkedinIcon.png")}
            alt="LinkedIn icon"
          />
          <a href="https://www.linkedin.com/ashutosh-kumar-2b0071228/">
            linkedin.com/ashutosh-kumar
          </a>
        </li>
        <li className={styles.link}>
          <img src={getImageUrl("contact/githubIcon.png")} alt="Github icon" />
          <a href="https://github.com/Ashutoshyadav01">github.com/Ashutosh</a>
        </li>
      </ul>
    </footer>
  );
};
