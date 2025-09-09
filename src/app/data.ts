import { Profile } from './_Classes/profile';

export const PROFILE: Profile = {
  name: 'Yesubalasingam',
  title: 'Web Developer',
  location: 'Kallakurichi, Tamilnadu, India',
  email: 'yesubalasingam20@gmail.com',
  projects: [
    {
      name: 'GACN-Goverment Arts College Nandanam Clg website',
      owner: 'Yesubalasingam',
      icon: ['fab' , 'angular'],
      url: 'https://github.com/Yesu-bs/gacn/tree/master/gacn',
      image: 'assets/images/gacn.png',
      images: ['assets/images/gacn.png', 'assets/images/gacn.png'],
      private: false,
      enddate: new Date(2024, 9, 1),
      current: false,
      skills: [
        { name: 'HTML ,CSS ,JS', group: 'Front End' },
        { name: 'Bootstrap', group: 'Front End' },
        { name: 'PHP ,Mysql', group: 'Back End' }
      ],
      info: '<p>This is GACN College website. You are looking at it right now.</p>' +
      '<p><a href=\' https://github.com/Yesu-bs/gacn/tree/master/gacn\'>github</a>.</p>'
    },
    {
      name: 'Anual Academic Audit Department Project',
      owner: 'Yesubalasingam',
      icon: ['fab' , 'angular'],
      url: 'https://github.com/Yesu-bs/college_project/tree/main/CS_AAA',
      image: 'assets/images/aaa.png',
      images: ['assets/images/aaa.png', 'assets/images/aaa.png'],
      private: false,
      enddate: new Date(2023, 5, 1),
      skills: [
        { name: 'HTML ,CSS ,JS', group: 'Front End' },
        { name: 'Bootstrap', group: 'Front End' },
        { name: 'PHP ,Mysql', group: 'Back End' }
      ],
      info: '<p>This is our Department Website for maintaing their anual academic details.</p>' +
      '<p>For more info visit <a href=\'github.com/Yesu-bs/college_project/tree/main/CS_AAA\'></a>github</p>'
    },{
      name: 'Fitness App',
      owner: 'Yesubalasingam',
      icon: ['fab' , 'angular'],
      url: 'https://github.com/Yesu-bs/Fitness_management_Systsm',
      image: 'assets/images/fitness.png',
      images: ['assets/images/fitness.png', 'assets/images/fitness.png'],
      private: false,
      enddate: new Date(2022, 4, 30),
      skills: [
        { name: 'HTML ,CSS ,JS', group: 'Front End' },
        { name: 'Bootstrap', group: 'Front End' },
        { name: 'JSP ,Servlet ,Mysql', group: 'Back End' }
      ],
      info: '<p>This is my Personal website.</p>' +
      '<p>For more info visit <a href=\'github.com/Yesu-bs/college_project/tree/main/CS_AAA\'></a>github</p>'
    },
  ],
  roles: [
    {
      title: 'Full Stack Developer Intern',
      company: 'Isthara Parks Pvt. Ltd., Hyderabad',
      location: 'Kondapur, Hyderabad, Telangana',
      url: '',
      startdate: new Date(2025, 4, 1),
      current: true,
      positions: [
        {
          title: 'FullStack Developer Intern',
          company: 'Isthara Parks Pvt. Ltd., Hyderabad',
          startdate: new Date(2025, 4, 1),
          current: true
        },
        
      ],
      info: '<p>I was employed as a Full stack Developer Intern . I have worked on building several websites for a range of customers throughout my time at Isthara Parks.</p>' +
      'Role duties;' +
        '<ul>' +
          '<li>Helping with web design</li>' +
          '<li>Helping with creating apis</li>' +
          '<li>Creating websites to customer specification</li>' +
          '<li>working with their erp enhancements</li>' +
        '</ul>',
      projects: [
        {
          name: 'Company',
          owner: 'Isthara Parks Pvt. Ltd., Hyderabad',
          role: 'Intern',
          private: true,
          startdate: new Date(2025, 4, 30),
          enddate: new Date(2025, 9, 30),
          current: false,
          image: 'assets/images/isthara.png',
          images: ['assets/images/isthara.png', 'assets/images/isthara.png'],
          
        },
       
      ]
    },
    {
      title: 'Front end Developer Intern',
      company: 'Elysium Technologies Private Limited',
      location: 'Madurai, Tamilnadu, India',
      url: '',
      startdate: new Date(2024, 12, 1),
      enddate: new Date(2025, 3, 31),
      current: false,
      info: '<p>Worked with  Engineered reusable UI components (data tables, forms) using Angular for internal projects.</p>'
    },
    {
      title: 'Back End Developer Intern',
      company: 'Qantler Technologies',
      location: 'Tiruchirappalli,Tamilnadu, India',
      url: '',
      startdate: new Date(2024, 5, 1),
      enddate: new Date(2024, 6, 30),
      current: false,
      info: '<p>Worked with backend Technologies.</p>'
    }
  ],
  certificates: [
    {
      name: 'LeetCode Problem Solver',
      owner: 'Self',
      role: 'Achievement',
      private: false,
      startdate: new Date(2023, 1, 1),
      image: 'assets/images/leetcode.png',
      url: 'https://leetcode.com/u/yesubalasingam/',
      info: '<p>Solved 380+ coding problems, showing strong DSA proficiency.</p>'
    },
    {
      name: 'Java Programming - Udemy',
      owner: 'Udemy',
      role: 'Certificate',
      private: false,
      startdate: new Date(2024, 5, 1),
      image: 'assets/images/udemy.png',
      url: 'https://drive.google.com/file/d/1G06ztHtgkq9MfquADFRXH4wq9V7xaEJH/view?usp=drivesdk ',
      info: '<p>Certified in Java, OOP, and application development.</p>'
    },
    {
      name: 'YouTube Content Creator',
      owner: 'Techie Bala',
      role: 'Content',
      private: false,
      image: 'assets/images/utube.png',
      url: 'https://www.youtube.com/@TechieBala',
      info: '<p>Run a channel focused on DSA in Java (Tamil).</p>'
    },
    {
      name: 'Symposium Prize Winner',
      owner: 'Bishop Heber College',
      role: 'Award',
      private: false,
      image: 'assets/images/symp.png',
      info: '<p>Won Technical Debugging prize at Bishop Heber College symposium.</p>'
    }
  ],
  
  
  qualifications: [
    {
      name: 'Master of Computer Application',
      location: 'Tiruchirappalli',
      grade: 'First Class Honours',
      startdate: new Date (2023, 6, 1),
      enddate: new Date (2025, 5, 30),
      current: false,
      icon: ['fas' , 'graduation-cap'],
      info: '<p>Complted MCA.</p>'
    },
    {
      name: 'Bachelor of Computer Application',
      location: 'Tiruchirappalli',
      grade: 'First Class Honours',
      startdate: new Date (2019, 6, 1),
      enddate: new Date (2022, 5, 30),
      current: false,
     
      info: '<p>Complted BCA.</p>'
    },
    {
      name: 'HSC',
      location: 'Bharathi Matric Hr Sec School',
      grade: '74.26%',
      startdate: new Date (2018, 6, 1),
      enddate: new Date (2019, 4, 30),
      icon: ['fas' , 'book-open'],
      info: '<p>Completed Hsc with 74.16%.</p>'
    },
    {
      name: 'SSLC',
      location: 'Government Hr Sec School',
      grade: '90.40%',
      startdate: new Date (2016, 6, 1),
      enddate: new Date (2017, 4, 30),
      icon: ['fas' , 'book-open'],
      info: '<p>Completed SSLC with 90.40%.</p>'
    },
  ],
  skills: [
    { name: 'Web Design', group: 'Key Skills', level: 90 },
    { name: 'Problem Solving', group: 'Key Skills', level: 90 },
    { name: 'Team Work', group: 'Key Skills', level: 80 },
    { name: 'Angular', group: 'Technologies', level: 60 },
    { name: 'JQuery', group: 'Technologies', level: 80 },
    { name: 'PHP', group: 'Technologies', level: 90 },
    { name: 'HTML', group: 'Technologies', level: 90 },
    { name: 'CSS', group: 'Technologies', level: 90 },
    { name: 'Javascript', group: 'Technologies', level: 90 },
    { name: 'Bootstrap', group: 'Technologies', level: 80 },
    { name: 'Wordpress', group: 'Technologies', level: 80 },
    { name: 'My SQL', group: 'Technologies', level: 70 },
    { name: 'Git', group: 'Technologies', level: 80 },
  ],
  linkedin: 'https://www.linkedin.com/in/yesubalasingam-p-615964256/',
  
  github: 'https://github.com/Yesu-bs',
  stackoverflow: '',
  mailto: 'yesubalasingam20@gmail.com',
  about: '<p>Hi, I\'m Yesubalasingam, a passionate Full-Stack Developer.</p>' +
  '<p>I specialize in Java, Spring Boot, Angular, React, MySQL, JSP, and PHP. I enjoy solving problems with Data Structures & Algorithms and building scalable applications.</p>' +
  '<p>This portfolio highlights my projects, skills, and journey as a developer. I love exploring new technologies and continuously improving myself.</p>' +
  '<p>For more details, feel free to connect with me on <a href="https://www.linkedin.com/in/yesubalasingam-p-615964256" target="_blank">LinkedIn</a>.</p>'

};
