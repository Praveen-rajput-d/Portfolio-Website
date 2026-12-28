import clogo from './assets/logo/clogo.png';
import CssLogo from './assets/logo/CssLogo.png';
import gitLogo from './assets/logo/gitLogo.png';
import html from './assets/logo/html.png';
import github from './assets/logo/github.png';
import intellize from './assets/logo/intellize.png';
import java from './assets/logo/java.png';
import javascript from './assets/logo/javascript.png';
import mysql from './assets/logo/mysql.png';
import postman from './assets/logo/postman.png';
import react from './assets/logo/react.jpg';
import springboot from './assets/logo/springboot.png';
import vscode from './assets/logo/vscode.png';
import cbse1 from './assets/logo/cbse1.jpg';
import btechlogo from './assets/logo/btechlogo.png';
import Student from './assets/logo/Student.png';
import Porfolio from './assets/logo/Porfolio.png';
import Problem from './assets/logo/Problem.png';
import showBook1 from './assets/ExperienceImages/showBook1.jpeg';
import ShowBook2 from './assets/ExperienceImages/ShowBook2.jpeg';
import ShowBook3 from './assets/ExperienceImages/ShowBook3.jpeg';
import ShowBook4 from './assets/ExperienceImages/ShowBook4.jpeg';
import ShowBook5 from './assets/ExperienceImages/ShowBook5.jpeg';
import ShowBook6 from './assets/ExperienceImages/ShowBook6.jpeg';
import ShowBook7 from './assets/ExperienceImages/ShowBook7.jpeg';
import ShowBook8 from './assets/ExperienceImages/ShowBook8.jpeg';
import ShowBook9 from './assets/ExperienceImages/ShowBook9.jpeg';
import ShowBook10 from './assets/ExperienceImages/ShowBook10.jpeg';
import ShowBook11 from './assets/ExperienceImages/ShowBook11.jpeg';
import ShowBook12 from './assets/ExperienceImages/ShowBook12.jpeg';
import ShowBook13 from './assets/ExperienceImages/ShowBook13.jpeg';

import Employee1 from './assets/ExperienceImages/Employee1.jpeg';
import Employee2 from './assets/ExperienceImages/Employee2.jpeg';
import Employee3 from './assets/ExperienceImages/Employee3.jpeg';
import Employee4 from './assets/ExperienceImages/Employee4.jpeg';
import Employee5 from './assets/ExperienceImages/Employee5.jpeg';
import Employee6 from './assets/ExperienceImages/Employee6.jpeg';
import Employee7 from './assets/ExperienceImages/Employee7.jpeg';
import Employee8 from './assets/ExperienceImages/Employee8.jpeg';

import Problem1 from './assets/ExperienceImages/Problem1.jpeg';
import Problem2 from './assets/ExperienceImages/Problem2.jpeg';
import Problem3 from './assets/ExperienceImages/Problem3.jpeg';
import Problem4 from './assets/ExperienceImages/Problem4.jpeg';
import Problem5 from './assets/ExperienceImages/Problem5.jpeg';
import Problem6 from './assets/ExperienceImages/Problem6.jpeg';
import Problem7 from './assets/ExperienceImages/Problem7.jpeg';
import Problem8 from './assets/ExperienceImages/Problem8.jpeg';


import Project2 from './assets/ExperienceImages/Project2.png';



//skills section 
 export const skillInfomation=[
    {
        title:'Frontend',
        skills:[
            {name:'HTML', logo:html},
            {name:'CSS', logo:CssLogo},
            {name:'JavaScript',logo:javascript},
            {name:'React',logo:react}
        ],
    },
    {
        title:'Backend',
        skills:[
            {name:'SpringBoot' ,logo:springboot},
             {name:'MYSQL' ,logo:mysql},

        ],
    },
    {
        title:'Languages',
        skills:[
            {name:'Java', logo:java},
            {name:'C',logo:clogo},
            {name:'JavaScript',logo:javascript}
        ],
    },

    {
        title:'Tools',
        skills:[
            {name:'Git', logo:gitLogo},
            {name:'GitHub',logo:github},
            {name:'PostMan',logo:postman},
            {name:'VSCode',logo:vscode},
            {name:'INtellize',logo:intellize}
        ]
    }
];

//Education Information
export const education=[
    {
        id:0,
        img:btechlogo,
        school:"Quantum University, Roorkee, Uttarakhand",
        date:"Aug 2023-July 2027",
        grade:"7.88",
        desc:"Pursuing a B.Tech in Computer Science and Engineering at Quantum University, with a strong focus on software development, full-stack technologies, and problem-solving. Gaining practical experience through academic projects and continuous learning.",
        degree:"Bachelor of Technology -BTECH (Computer Science)",

    },
       {
        id:1,
        img:cbse1,
        school:"Spring Field School, Bahadrabad, Haridwar",
        date: "Apr 2021 - March 2023",
        grade:"80%",
        desc:"I completed my class 12th Education from Spring Field School Bahadrabad, Haridwar under the CBSE board.",
        degree:"CBSE(XII)",
    },
    {
        id:2,
        img:cbse1,
        school:"Spring Field School, Bahadrabad, Haridwar",
        date: "Apr 2020 - March 2021",
        grade:"75%",
        desc:"I completed my class 10th Education from Spring Field School Bahadrabad, Haridwar under the CBSE board.",
        degree:"CBSE(X)",
    },
   
];

//Experience and journey details
 export const Experiences=[
    {
        date:"2026-Present",
        title:"Java Full Stack Development",
        role:"Academic Project Developer",
        description:"Developed practical knowledge of Java Full Stack Development through academic projects. Worked with Java, Spring Boot, React.js, and MySQL to build REST APIs, implement CRUD operations, and develop backend functionality.",
        logo:java,
        technologies:["Java","Spring Boot", "React.js","MYSQL"],
        images:[showBook1,ShowBook2,ShowBook3,ShowBook4,ShowBook5,ShowBook6,ShowBook7,ShowBook8,ShowBook9,ShowBook10,ShowBook11,ShowBook12,ShowBook13],
    

    },
    {
        date:"2026-Present",
        title:"Employee Management System",
        role:"Backend Developer",
        description:"Developed a Employee Management System using Spring Boot and MySQL, implementing RESTful APIs, CRUD operations, DTOs, service-layer architecture, and JWT-based authentication to manage Employees in Companies.",
        logo:Student,
        technologies:["Java","SpringBoot","MYSQL"],
        images:[Employee1,Employee2,Employee3,Employee4,Employee5,Employee6,Employee7,Employee8],
    },
    // {
    //     date:"2026-Present",
    //     title:"Personal Porfolio Website",
    //     role:"Frontend Developer",
    //     description:"Designed and developed a responsive personal portfolio website using React.js and Tailwind CSS. Implemented interactive UI components, animations, reusable components, and responsive layouts to showcase technical skills and projects.",
    //     logo:Porfolio,
    //     technologies:["React.js"]
    // },
    {
        date:"Ongoing",
        title:"Problem Solving",
        role:"Java Programmer",
        description:"Practicing Data Structures and Algorithms using Java to strengthen logical thinking, problem-solving abilities, and programming fundamentals. Solving coding challenges to improve efficiency and prepare for technical interviews.",
        logo:Problem,
        technologies:["Java","Date Structures","Algorithms","LeetCode","Problem Solving"],
        images:[Problem1,Problem2,Problem3,Problem4,Problem5,Problem6,Problem7,Problem8],

    }
]

//Projects Related Information
export const projectinformation=[
    {
        id:0,
        title:"ShowBook - Online Movie Ticket Booking Application",
        technologies:["Java","SpringBoot","MySQL","React.js"],
        desc:"Developed a full-stack movie ticket booking platform using React.js and Spring Boot, featuring JWT authentication, role-based access, real-time seat selection, secure booking and payment workflows, QR-based tickets, and an admin dashboard for managing movies, theatres, shows, and bookings.",
        githubLink:"https://github.com/Praveen-rajput-d/Book-Movie-Project",
        liveApplication:"https://book-movie-project-frontend.onrender.com/",
        images:Project2,
    }
]




