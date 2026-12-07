import React from 'react'

export default function About() {
    return (
        <div className="About">
            <div className="container">
                <div className="row">
                    <div className="col text-start pt-5">
                        <h1 className="mb-4">About Us</h1>
                        <p>Welcome to TextUtils – your go-to tool for quick and easy text manipulation.</p>
                        <p>We created this application to help users perform common text operations effortlessly. Whether you're a student, developer, writer, or just someone who works with text regularly, TextUtils offers a clean, fast, and responsive interface to handle your text formatting needs.</p>
                        <h3 className="mb-2">What You Can Do with TextUtils:</h3>
                        <p>🔠 Convert Text to Uppercase – Easily change all your text to uppercase.
                        🔡 Convert Text to Lowercase – Instantly convert text to lowercase
                        ✂️ Remove Extra Spaces – Clean up unnecessary spaces from your input.
                        📋 Copy Text – Copy your formatted text to clipboard with a single click.
                        🧹 Clear Text – Start fresh by clearing the text area in one tap.</p>
                        <h3 className="mb-2">Why We Built This</h3>
                        <p>We noticed that people often search online for basic text transformations. Instead of relying on multiple tools or manual editing, we built a single-page app where you can do it all in one place—quickly and for free.</p>
                        <h3 className="mb-2">Technologies Used</h3>
                        <ul>
                            <li>React JS</li>
                            <li>HTML5 & CSS3</li>
                            <li>JavaScript (ES6+)</li>
                        </ul>
                        <h3 className="mb-2">Our Mission</h3>
                        <p>To provide simple, useful, and efficient text utilities that save your time and improve productivity.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}