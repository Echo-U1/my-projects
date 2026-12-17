import { Link } from "react-router-dom";
import './profile.css';

const team = [
    {
        id: 1,
        picture: 'https://getwallpapers.com/wallpaper/full/b/6/8/205553.jpg', // Add a valid URL or use a placeholder image
        name: 'Yuwan Jerico M. Cayso',
        position: 'CEO, Designer, Developer',
        description: 'The founder of Imagine Worlds, responsible for the company’s strategic direction, designing the website, and developing its functionalities.',
        contact: 'yuwan@example.com',
        linkedin: 'https://linkedin.com/in/yuwan-cayso',
        responsibilities: [
            "Oversees company operations and vision.",
            "Designed and developed the company website.",
            "Leads the company’s strategic initiatives and expansion."
        ]
    },
    {
        id: 2,
        picture: 'https://i.pinimg.com/originals/c2/dd/7f/c2dd7f72388a2f6584519747dcbcfed0.jpg', // Add a valid URL or use a placeholder image
        name: 'Echo Timer',
        position: 'Keyboard Designer',
        description: 'Designs high-performance, visually striking keyboards for gamers, focusing on aesthetics and functionality.',
        contact: 'echo@example.com',
        linkedin: 'https://linkedin.com/in/echo-aldiver',
        responsibilities: [
            "Designs custom gaming keyboards.",
            "Ensures optimal functionality and aesthetics.",
            "Collaborates with the development team for product innovation."
        ]
    },
    {
        id: 3,
        picture: 'https://www.thedigitalfix.com/wp-content/sites/thedigitalfix/2023/10/william-afton-matthew-lillard-fnaf-movie.jpeg', // Add a valid URL or use a placeholder image
        name: 'William Afton',
        position: 'Sales Manager',
        description: 'Handles sales strategies, client relationships, and ensures customer satisfaction.',
        contact: 'william@example.com',
        linkedin: 'https://linkedin.com/in/william-afton',
        responsibilities: [
            "Develops sales strategies and approaches.",
            "Fosters relationships with key clients and partners.",
            "Manages customer service and feedback processes."
        ]
    },
];

export default function Profile() {
    return (
        <div className="company">
            {team.map((member) => (
                <div key={member.id} className="member-card">
                    <Link className="prodName" to={`/company/${member.id}`} state={{ member }}>
                        <img className='profile' src={member.picture} alt="Profile" />
                        <h1 className="name">{member.name}</h1>
                    </Link>
                    <h2>{member.position}</h2>
                    <p>{member.description}</p>
                    <p><strong>Contact:</strong> <a href={`mailto:${member.contact}`}>{member.contact}</a></p>
                    <p><strong>LinkedIn:</strong> <a href={member.linkedin} target="_blank" rel="noopener noreferrer">{member.linkedin}</a></p>
                    <h3>Responsibilities:</h3>
                    <ul>
                        {member.responsibilities.map((responsibility, index) => (
                            <li key={index}>{responsibility}</li>
                        ))}
                    </ul>
                    <hr />
                </div>
            ))}
        </div>
    );
}
