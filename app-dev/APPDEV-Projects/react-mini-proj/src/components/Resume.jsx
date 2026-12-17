import { useLocation } from "react-router-dom";
import { useState } from "react";

export default function Resume() {
    const location = useLocation();
    const member = location.state?.member;

    // Retrieve initial vouch points from localStorage or set to 0
    const [vouchPoints, setVouchPoints] = useState(() => {
        const savedPoints = localStorage.getItem(`vouchPoints_${member?.id}`);
        return savedPoints ? parseInt(savedPoints) : 0;
    });

    const [hasVouched, setHasVouched] = useState(() => {
        return localStorage.getItem(`hasVouched_${member?.id}`) === "true";
    });

    // Handle vouching
    const handleVouch = () => {
        if (!hasVouched) {
            const newPoints = vouchPoints + 1;
            setVouchPoints(newPoints);
            setHasVouched(true);
            // Save to localStorage
            localStorage.setItem(`vouchPoints_${member?.id}`, newPoints);
            localStorage.setItem(`hasVouched_${member?.id}`, "true");
        }
    };

    if (!member) {
        return <p>Developer information is not available.</p>;
    }

    return (
        <div className="resume-page">
            <div className="header">
                <img
                    src={member.picture || "https://via.placeholder.com/150"}
                    alt={`${member.name} Profile`}
                    className="profile-picture"
                />
                <div className="header-content">
                    <h1>{member.name}</h1>
                    <h2>{member.position}</h2>
                    <p className="description">{member.description}</p>
                </div>
            </div>

            {/* About Section */}
            <div className="about-section">
                <h3>About {member.name}</h3>
                <p>
                    {member.name} is a skilled {member.position} contributing to building exceptional
                    user experiences for the Imagine Worlds: KeyDream web application.
                </p>
            </div>

            {/* Skills Section */}
            <div className="skills-section">
                <h3>Skills</h3>
                <ul>
                    <li>HTML, CSS, JavaScript</li>
                    <li>React.js and Redux</li>
                    <li>Responsive Design & Web Accessibility</li>
                    <li>Version Control with Git/GitHub</li>
                    <li>Database Management: MySQL, MongoDB</li>
                </ul>
            </div>

            {/* Education Section */}
            <div className="education-section">
                <h3>Education</h3>
                <ul>
                    <li>
                        <strong>Bachelor of Science in Computer Science</strong> - University of Technology
                        <br />
                        Graduated: 2022
                    </li>
                </ul>
            </div>

            {/* Experience Section */}
            <div className="experience-section">
                <h3>Experience</h3>
                <ul>
                    <li>
                        <strong>Frontend Developer</strong> - Imagine Worlds: KeyDream (2022–Present)
                        <br />
                        Designed and developed responsive web components for the Imagine Worlds website using React.js, ensuring cross-platform compatibility.
                    </li>
                    <li>
                        <strong>Software Development Intern</strong> - Innovative Labs (2021–2022)
                        <br />
                        Built internal tools to improve team productivity, conducted debugging, and tested web applications to ensure reliability.
                    </li>
                </ul>
            </div>

            {/* Projects Section */}
            <div className="projects-section">
                <h3>Projects</h3>
                <ul>
                    <li>
                        <strong>Imagine Worlds Website</strong> - Developed an interactive e-commerce platform for artisan keyboards using React.js and CSS.
                    </li>
                    <li>
                        <strong>Portfolio Website</strong> - Created a personal portfolio to showcase web development projects and skills using React and Tailwind CSS.
                    </li>
                </ul>
            </div>

            {/* Certifications Section */}
            <div className="certifications-section">
                <h3>Certifications</h3>
                <ul>
                    <li>React Developer Certification - React Academy</li>
                    <li>Full Stack Development - FreeCodeCamp</li>
                </ul>
            </div>

            {/* Vouch Feature */}
            <div className="vouch-section">
                <h3>Vouch for {member.name}</h3>
                <button
                    onClick={handleVouch}
                    disabled={hasVouched}
                    className={hasVouched ? "vouch-button disabled" : "vouch-button"}
                >
                    {hasVouched ? "Vouched" : `Vouch for ${member.name}`}
                </button>
                <p>Vouch Points: {vouchPoints}</p>
            </div>
        </div>
    );
}
