import { JobDetail } from "@/components/careers/JobDetail";

// Sample job data - in real app, this would come from a database or API
const jobData = {
  "cpp-developer": {
    title: "C/C++ Developer, N3+",
    jobDescription: [
      "Perform C/C++ programming on Windows operating systems.",
      "Develop, modify, and deploy software adhering to high-quality coding standards and best practices in software development and testing (such as testing, source control, release management) to ensure software quality.",
      "Maintain existing projects and develop additional features as requested by clients.",
      "Knowledge of other programming languages such as PHP and Python is an advantage.",
      "Perform tasks assigned by the team lead."
    ],
    requirements: [
      "Basic knowledge of C, C++, and object-oriented programming (OOP).",
      "Basic knowledge of data structures and algorithms.",
      "Japanese language proficiency at N3 level or higher.",
      "Proficient in using source code management tools such as Git or SVN.",
      "Knowledge of MFC is an advantage.",
      "Passionate about implementing technical improvements to enhance customer experience.",
      "Strong logical thinking skills.",
      "Open-minded, eager to learn, and a team player.",
      "Good spoken English is an advantage."
    ],
    benefits: [
      "Opportunity to work in a professional, modern and dynamic environment. Challenge yourself with attractive projects, big enough challenges at home and abroad.",
      "An open and dynamic working environment, encouraging the exchange of ideas, empowering, allowing you to work and create in your own way. The talents and achievements of each employee are treasured, and excellent employees are rewarded every year.",
      "Opportunities for capacity development, support for professional certificates to serve the job. Some advanced certificates will cover the full cost of studying and taking the exam.",
      "Received training in technical skills as well as insurance system operations from leading experts in insurance technology.",
      "The project has a hot-trend domain, constantly updating the latest technologies",
      "Working in a professional process environment, with technology experts from different countries and regions",
      "Review salary 1-2 times/year. Monthly salary bonus policy 13. Holiday bonus, 2/9, company birthday,...",
      "Mode of vacation, team building.",
      "Participating in social insurance fully according to State regulations",
      "Comprehensive visit policy for employees and relatives: birthday, marriage, childbirth, illness, etc.",
      "Diversified and rich sports and cultural activities: football club, chess, badminton, ...",
      "Working time: 8:30 a.m. to 5:30 p.m. Monday-Friday"
    ],
    location: "No.2, Lane 4, Vong Thi, Tay Ho, Ha Noi",
    email: "contact@vaixgroup.com",
    salary: "Negotiation"
  },
  "comtor-n2": {
    title: "Comtor, N2+",
    jobDescription: [
      "Participating in project meetings, exchanging requirements, and clarifying business processes with Japanese clients (online/offline).",
      "Interpreting and translating: Requirements documents, designs, specifications, emails, chats, and meetings.",
      "Supporting BA/PM/Dev/Tester in accurately communicating business requirements.",
      "Monitoring progress and confirming with clients.",
      "Assisting in testing and evaluating the product before delivery, ensuring all functions meet client requirements."
    ],
    requirements: [
      "Japanese language proficiency at N2 level or equivalent.",
      "Good teamwork and communication skills.",
      "Enthusiastic and responsible in work.",
      "Experience working in Japan is an advantage.",
      "Experience working in an outsourcing company for the Japanese market is an advantage.",
      "Good English is a plus."
    ],
    benefits: [
      "Opportunity to work in a professional, modern and dynamic environment. Challenge yourself with attractive projects, big enough challenges at home and abroad.",
      "An open and dynamic working environment, encouraging the exchange of ideas, empowering, allowing you to work and create in your own way. The talents and achievements of each employee are treasured, and excellent employees are rewarded every year.",
      "Opportunities for capacity development, support for professional certificates to serve the job. Some advanced certificates will cover the full cost of studying and taking the exam.",
      "Received training in technical skills as well as insurance system operations from leading experts in insurance technology.",
      "The project has a hot-trend domain, constantly updating the latest technologies.",
      "Working in a professional process environment, with technology experts from different countries and regions.",
      "Review salary 1-2 times/year. Monthly salary bonus policy 13. Holiday bonus, 2/9, company birthday,...",
      "Mode of vacation, team building.",
      "Participating in social insurance fully according to State regulations.",
      "Comprehensive visit policy for employees and relatives: birthday, marriage, childbirth, illness, etc.",
      "Diversified and rich sports and cultural activities: football club, chess, badminton, ...",
      "Working time: 8:30 a.m. to 5:30 p.m. Monday-Friday"
    ],
    location: "No.2, Lane 4, Vong Thi, Tay Ho, Ha Noi",
    email: "contact@vaixgroup.com",
    salary: "Negotiation"
  },
  "react-native-developer": {
    title: "React Native Developer",
    jobDescription: [
      "Design and build applications for mobile apps.",
      "Collaborate with cross-platform and product development teams to define interfaces and ensure feature interoperability.",
      "Identify performance improvements and efficiency optimizations for implementation, build, and deployment of the technology.",
      "Architect and build our React Native applications with clean code.",
      "May be required to perform other related duties as required."
    ],
    requirements: [
      "Under 30 years old.",
      "At least 1-2 years experience working with React Native.",
      "Experience using tools such as Android Studio, Xcode, and Git.",
      "Experience integrating REST APIs or GraphQL.",
      "Knowledge of NodeJS and Ionic is a plus.",
      "Enthusiastic, eager to learn, and ambitious.",
      "Strong logical thinking and presentation skills.",
      "Excellent communication and programming presentation skills.",
      "Proficiency in English or Japanese (basic reading/writing and communication) is a plus.",
      "Knowledge of Flutter with over 1000 users is a plus.",
      "Having a demo app with over 1000 users on the Apple Store or Google Play is a plus."
    ],
    benefits: [
      "Opportunity to work in a professional, modern and dynamic environment. Challenge yourself with attractive projects, big enough challenges at home and abroad.",
      "An open and dynamic working environment, encouraging the exchange of ideas, empowering, allowing you to work and create in your own way. The talents and achievements of each employee are treasured, and excellent employees are rewarded every year.",
      "Opportunities for capacity development, support for professional certificates to serve the job. Some advanced certificates will cover the full cost of studying and taking the exam.",
      "Received training in technical skills as well as insurance system operations from leading experts in insurance technology.",
      "The project has a hot-trend domain, constantly updating the latest technologies.",
      "Working in a professional process environment, with technology experts from different countries and regions.",
      "Review salary 1-2 times/year. Monthly salary bonus policy 13. Holiday bonus, 2/9, company birthday,...",
      "Mode of vacation, team building.",
      "Participating in social insurance fully according to State regulations.",
      "Comprehensive visit policy for employees and relatives: birthday, marriage, childbirth, illness, etc.",
      "Diversified and rich sports and cultural activities: football club, chess, badminton, ...",
      "Working time: 8:30 a.m. to 5:30 p.m. Monday-Friday"
    ],
    location: "No.2, Lane 4, Vong Thi, Tay Ho, Ha Noi",
    email: "contact@vaixgroup.com",
    salary: "Negotiation"
  },
  "test-lead-mechanical": {
    title: "Test Lead",
    jobDescription: [
      "Design mechanical structures, parts and sub-assemblies according to instruction manuals.",
      "Create machining drawings for sub-assemblies and overall assembly drawings.",
      "Create assembly drawings for precision machined parts, bent plates, welded frames, pipes in the design received from the client.",
      "Procedure: Read the client's request email, analyze the job content, understand the instruction manual, and contact a supervisor if you have any questions.",
      "Determine the workload and the sequence of steps, then implement the work according to the arranged sequence."
    ],
    requirements: [
      "25-35 years old.",
      "Japanese language proficiency at N3 level or higher, plus good communication skills.",
      "Professional skills: Knowledge of creating manufacturing and assembly drawings according to JIS standards, proficient in using AutoCAD and Office software, experience working with 3D software such as Inventor, ICAD, and SolidWorks.",
      "Soft skills: Excellent teamwork skills, strict adherence to instructions from superiors and clients, quick and meticulous in work, eager to learn overtime to meet deadlines if needed, passionate about work and aspiring to lead a team.",
      "Personality: Sociable, friendly, able to listen and share concerns in work activities, respectful of clients, superiors, and colleagues, enthusiastic, and active participation in all company activities.",
      "Experience: Previously participated in machinery design projects, creating detailed machining drawings and assembly drawings for Japanese companies."
    ],
    benefits: [
      "Opportunity to work in a professional, modern and dynamic environment. Challenge yourself with attractive projects, big enough challenges at home and abroad.",
      "An open and dynamic working environment, encouraging the exchange of ideas, empowering, allowing you to work and create in your own way. The talents and achievements of each employee are treasured, and excellent employees are rewarded every year.",
      "Opportunities for capacity development, support for professional certificates to serve the job. Some advanced certificates will cover the full cost of studying and taking the exam.",
      "Received training in technical skills as well as insurance system operations from leading experts in insurance technology.",
      "The project has a hot-trend domain, constantly updating the latest technologies.",
      "Working in a professional process environment, with technology experts from different countries and regions.",
      "Review salary 1-2 times/year. Monthly salary bonus policy 13. Holiday bonus, 2/9, company birthday,...",
      "Mode of vacation, team building.",
      "Participating in social insurance fully according to State regulations.",
      "Comprehensive visit policy for employees and relatives: birthday, marriage, childbirth, illness, etc.",
      "Diversified and rich sports and cultural activities: football club, chess, badminton, ...",
      "Working time: 8:30 a.m. to 5:30 p.m. Monday-Friday"
    ],
    location: "No.2, Lane 4, Vong Thi, Tay Ho, Ha Noi",
    email: "contact@vaixgroup.com",
    salary: "Negotiation"
  },
  "test-lead-it": {
    title: "Test Lead",
    jobDescription: [
      "Read and understand the requirements of an IT project.",
      "Analyze project requirements.",
      "Create test case documents.",
      "Review test cases for team members.",
      "Train team members in testing skills.",
      "Develop testing procedures.",
      "Take responsibility for product quality."
    ],
    requirements: [
      "Over 3 years experience as a tester. Experience as a test leader is a significant advantage.",
      "Strong general knowledge of the IT industry.",
      "Completed a course related to system testing.",
      "Proficient in Excel.",
      "Ability to work in a team, guide and train junior testers is an advantage.",
      "Ability to read and understand English/Japanese documents is an advantage."
    ],
    benefits: [
      "Opportunity to work in a professional, modern and dynamic environment. Challenge yourself with attractive projects, big enough challenges at home and abroad.",
      "An open and dynamic working environment, encouraging the exchange of ideas, empowering, allowing you to work and create in your own way. The talents and achievements of each employee are treasured, and excellent employees are rewarded every year.",
      "Opportunities for capacity development, support for professional certificates to serve the job. Some advanced certificates will cover the full cost of studying and taking the exam.",
      "Received training in technical skills as well as insurance system operations from leading experts in insurance technology.",
      "The project has a hot-trend domain, constantly updating the latest technologies.",
      "Working in a professional process environment, with technology experts from different countries and regions.",
      "Review salary 1-2 times/year. Monthly salary bonus policy 13. Holiday bonus, 2/9, company birthday,...",
      "Mode of vacation, team building.",
      "Participating in social insurance fully according to State regulations.",
      "Comprehensive visit policy for employees and relatives: birthday, marriage, childbirth, illness, etc.",
      "Diversified and rich sports and cultural activities: football club, chess, badminton, ...",
      "Working time: 8:30 a.m. to 5:30 p.m. Monday-Friday"
    ],
    location: "No.2, Lane 4, Vong Thi, Tay Ho, Ha Noi",
    email: "contact@vaixgroup.com",
    salary: "Negotiation"
  },
  "python-developer": {
    title: "Python Developer",
    jobDescription: [
      "Participate in website development and feature development based on client requirements from Japanese clients.",
      "Collaborate and exchange work with Team Members and Team Leaders.",
      "Participate in requirements analysis, coding, API documentation, and unit testing using Python.",
      "Participate in database design and architecture.",
      "Capable of handling both backend and frontend development is a plus."
    ],
    requirements: [
      "From 25 to 35 years old.",
      "Experienced in programming with Python and Django framework for over 1 year.",
      "Ability to provide technical solutions for projects.",
      "Ability to review code.",
      "Strong teamwork and communication skills.",
      "Enthusiastic and responsible in work.",
      "Experience in leading a team is an advantage.",
      "Good English or Japanese language skills is a plus."
    ],
    benefits: [
      "Opportunity to work in a professional, modern and dynamic environment. Challenge yourself with attractive projects, big enough challenges at home and abroad.",
      "An open and dynamic working environment, encouraging the exchange of ideas, empowering, allowing you to work and create in your own way. The talents and achievements of each employee are treasured, and excellent employees are rewarded every year.",
      "Opportunities for capacity development, support for professional certificates to serve the job. Some advanced certificates will cover the full cost of studying and taking the exam.",
      "Received training in technical skills as well as insurance system operations from leading experts in insurance technology.",
      "The project has a hot-trend domain, constantly updating the latest technologies.",
      "Working in a professional process environment, with technology experts from different countries and regions.",
      "Review salary 1-2 times/year. Monthly salary bonus policy 13. Holiday bonus, 2/9, company birthday,...",
      "Mode of vacation, team building.",
      "Participating in social insurance fully according to State regulations.",
      "Comprehensive visit policy for employees and relatives: birthday, marriage, childbirth, illness, etc.",
      "Diversified and rich sports and cultural activities: football club, chess, badminton, ...",
      "Working time: 8:30 a.m. to 5:30 p.m. Monday-Friday"
    ],
    location: "No.2, Lane 4, Vong Thi, Tay Ho, Ha Noi",
    email: "contact@vaixgroup.com",
    salary: "Negotiation"
  },
  "php-laravel-lead": {
    title: "PHP Laravel Lead",
    jobDescription: [
      "Developing projects for domestic and international clients in e-commerce systems, cryptocurrency exchanges, insurance systems, asset management, transportation management, tourism, production, etc.",
      "The scope of work ranges from clarifying client requirements, writing system design documents for development, testing, deployment, and system operation for clients.",
      "Designing the system base code.",
      "Managing the PHP backend team, and reporting directly to the project manager.",
      "Dividing tasks, managing team progress."
    ],
    requirements: [
      "Experienced in PHP programming and Laravel framework for over 3 years.",
      "Ability to provide technical solutions for projects.",
      "Ability to review code at the spec level.",
      "Excellent teamwork and communication skills.",
      "Enthusiastic and responsible in work.",
      "Experience in leading a team is an advantage.",
      "Good English or Japanese language skills is a plus."
    ],
    benefits: [
      "Opportunity to work in a professional, modern and dynamic environment. Challenge yourself with attractive projects, big enough challenges at home and abroad.",
      "An open and dynamic working environment, encouraging the exchange of ideas, empowering, allowing you to work and create in your own way. The talents and achievements of each employee are treasured, and excellent employees are rewarded every year.",
      "Opportunities for capacity development, support for professional certificates to serve the job. Some advanced certificates will cover the full cost of studying and taking the exam.",
      "Received training in technical skills as well as insurance system operations from leading experts in insurance technology.",
      "The project has a hot-trend domain, constantly updating the latest technologies.",
      "Working in a professional process environment, with technology experts from different countries and regions.",
      "Review salary 1-2 times/year. Monthly salary bonus policy 13. Holiday bonus, 2/9, company birthday,...",
      "Mode of vacation, team building.",
      "Participating in social insurance fully according to State regulations.",
      "Comprehensive visit policy for employees and relatives: birthday, marriage, childbirth, illness, etc.",
      "Diversified and rich sports and cultural activities: football club, chess, badminton, ...",
      "Working time: 8:30 a.m. to 5:30 p.m. Monday-Friday"
    ],
    location: "No.2, Lane 4, Vong Thi, Tay Ho, Ha Noi",
    email: "contact@vaixgroup.com",
    salary: "Negotiation"
  },
  "account-manager-vaix-japan": {
    title: "Account Manager - Vaix Japan",
    jobDescription: [
      "Approach new clients for selling and take care of the current clients.",
      "Convert client service inquiries into successful campaigns.",
      "Business development: analyze facts, contribute the right direction, make a communication plan.",
      "Consultant: recommend to the client the right direction.",
      "Be responsible for the team's KPIs (New leads, Billing, and Profit).",
      "Cooperate with other team members (billing, profit, client building, people development, and process improvement).",
      "Contribute to working process improvement (internal, inter-companies, and external)."
    ],
    requirements: [
      "Japanese language proficiency equivalent to N2 or higher, with excellent communication skills in a business environment.",
      "Experience in B2B sales is an advantage (IT, software, and services are a plus).",
      "High sense of responsibility and pro-activeness in work.",
      "Willingness to learn independently and as part of a team.",
      "Ability to work independently and withstand pressure.",
      "Soft skills: Good verbal, presentation, and time management skills.",
      "Strong communication and interpersonal skills to communicate effectively with internal and external people.",
      "Ability to work effectively under high pressure with cross-functional teams.",
      "Respect for commitments and trustworthiness."
    ],
    benefits: [
      "Opportunity to work in a professional, modern and dynamic environment. Challenge yourself with attractive projects, big enough challenges at home and abroad.",
      "An open and dynamic working environment, encouraging the exchange of ideas, empowering, allowing you to work and create in your own way. The talents and achievements of each employee are treasured, and excellent employees are rewarded every year.",
      "Opportunities for capacity development, support for professional certificates to serve the job. Some advanced certificates will cover the full cost of studying and taking the exam.",
      "Received training in technical skills as well as insurance system operations from leading experts in insurance technology.",
      "The project has a hot-trend domain, constantly updating the latest technologies.",
      "Working in a professional process environment, with technology experts from different countries and regions.",
      "Review salary 1-2 times/year. Monthly salary bonus policy 13. Holiday bonus, 2/9, company birthday,...",
      "Mode of vacation, team building.",
      "Participating in social insurance fully according to State regulations.",
      "Comprehensive visit policy for employees and relatives: birthday, marriage, childbirth, illness, etc.",
      "Diversified and rich sports and cultural activities: football club, chess, badminton, ...",
      "Working time: 8:30 a.m. to 5:30 p.m. Monday-Friday"
    ],
    location: "Ryokoma Building, 11th Floor, 4-6-2 Muromachi, Nihonbashi, Chuo-ku, Tokyo, Japan",
    email: "contact@vaixgroup.com",
    salary: "Negotiation"
  },
  "project-manager-n2": {
    title: "Project Manager, N2+",
    jobDescription: [
      "Developing projects for domestic and international clients in e-commerce systems, cryptocurrency exchanges, insurance systems, asset management, transportation management, tourism, and hospitality.",
      "The scope of work ranges from clarifying client requirements, writing system design documents for development, testing, deployment, and system operation for clients.",
      "Designing the base code for the system.",
      "Project management.",
      "Dividing tasks and managing the progress of team tasks, and reporting directly to the project manager."
    ],
    requirements: [
      "Experienced in programming with PHP, Python, Laravel framework, and Django for over 3 years.",
      "Ability to provide technical solutions for projects.",
      "Ability to review code at the spec level.",
      "Excellent teamwork and communication skills.",
      "Experience leading a team is an advantage.",
      "Japanese language proficiency at N2 level or higher.",
      "Experience working in Japan at N2 level or higher is an advantage.",
      "Good English skills are a plus."
    ],
    benefits: [
      "Opportunity to work in a professional, modern and dynamic environment. Challenge yourself with attractive projects, big enough challenges at home and abroad.",
      "An open and dynamic working environment, encouraging the exchange of ideas, empowering, allowing you to work and create in your own way. The talents and achievements of each employee are treasured, and excellent employees are rewarded every year.",
      "Opportunities for capacity development, support for professional certificates to serve the job. Some advanced certificates will cover the full cost of studying and taking the exam.",
      "Received training in technical skills as well as insurance system operations from leading experts in insurance technology.",
      "The project has a hot-trend domain, constantly updating the latest technologies.",
      "Working in a professional process environment, with technology experts from different countries and regions.",
      "Review salary 1-2 times/year. Monthly salary bonus policy 13. Holiday bonus, 2/9, company birthday,...",
      "Mode of vacation, team building.",
      "Participating in social insurance fully according to State regulations.",
      "Comprehensive visit policy for employees and relatives: birthday, marriage, childbirth, illness, etc.",
      "Diversified and rich sports and cultural activities: football club, chess, badminton, ...",
      "Working time: 8:30 a.m. to 5:30 p.m. Monday-Friday"
    ],
    location: "No.2, Lane 4, Vong Thi, Tay Ho, Ha Noi",
    email: "contact@vaixgroup.com",
    salary: "Negotiation"
  },
  "flutter-developer": {
    title: "Python Developer",
    jobDescription: [
      "Designing, developing, testing, maintaining, and deploying software in the Flutter framework and Dart language.",
      "Developing user interface components and implementing them by following well-known Flutter / Dart workflows and practices.",
      "Communicating with product and engineering leads to implement business and project objectives.",
      "Code review of team members' commits as part of CI/CD cycle.",
      "Participate in testing, quality assurance and bug fixes as part of the CI/CD cycle."
    ],
    requirements: [
      "From 25 to 35 years old.",
      "At least 1-2 years of experience working with Flutter.",
      "Experience using tools such as Android Studio, Xcode, and Git.",
      "Experience integrating REST APIs or GraphQL.",
      "Knowledge of NodeJS and Ionic is an advantage.",
      "Enthusiastic, eager to learn, and ambitious.",
      "Strong logical thinking and programming skills.",
      "Excellent communication and presentation skills.",
      "Proficiency in English or Japanese (basic reading/writing and communication) is an advantage.",
      "Knowledge of React Native is an advantage.",
      "Having a demo app with over 1000 users on the Apple Store or Google Play is an advantage."
    ],
    benefits: [
      "Opportunity to work in a professional, modern and dynamic environment. Challenge yourself with attractive projects, big enough challenges at home and abroad.",
      "An open and dynamic working environment, encouraging the exchange of ideas, empowering, allowing you to work and create in your own way. The talents and achievements of each employee are treasured, and excellent employees are rewarded every year.",
      "Opportunities for capacity development, support for professional certificates to serve the job. Some advanced certificates will cover the full cost of studying and taking the exam.",
      "Received training in technical skills as well as insurance system operations from leading experts in insurance technology.",
      "The project has a hot-trend domain, constantly updating the latest technologies.",
      "Working in a professional process environment, with technology experts from different countries and regions.",
      "Review salary 1-2 times/year. Monthly salary bonus policy 13. Holiday bonus, 2/9, company birthday,...",
      "Mode of vacation, team building.",
      "Participating in social insurance fully according to State regulations.",
      "Comprehensive visit policy for employees and relatives: birthday, marriage, childbirth, illness, etc.",
      "Diversified and rich sports and cultural activities: football club, chess, badminton, ...",
      "Working time: 8:30 a.m. to 5:30 p.m. Monday-Friday"
    ],
    location: "No.2, Lane 4, Vong Thi, Tay Ho, Ha Noi",
    email: "contact@vaixgroup.com",
    salary: "Negotiation"
  },
  "c-plus-plus-fresher": {
    title: "C C++ Fresher",
    jobDescription: [
      "C/C++ Programming on Windows Operating System.",
      "Develop, modify, and deploy software adhering to high-quality coding standards and best practices in software development and testing (such as testing, source control, release management) to ensure software quality.",
      "Maintain existing projects and develop additional features as requested by clients.",
      "Perform tasks assigned by the team lead.",
      "Designing, coding, and testing systems/functions after completion.",
      "Developing and managing programming schedules according to plan.",
      "Researching and keeping abreast of new technologies."
    ],
    requirements: [
      "Bachelor's degree or higher in Computer Science, Electronics, Information Science, or related fields such as Physics, Mathematics, or other engineering.",
      "Basic knowledge of C, C++, and object-oriented programming (OOP).",
      "Basic knowledge of data structures and algorithms.",
      "Proficient in using source code management tools such as Git or SVN.",
      "Knowledge of MFC is an advantage.",
      "Passionate about implementing technical improvements to enhance customer experience.",
      "Strong logical thinking skills.",
      "Open-minded, eager to learn, and a team player.",
      "Good spoken English is an advantage.",
      "Knowledge of Japanese is an advantage."
    ],
    benefits: [
      "Opportunity to work in a professional, modern and dynamic environment. Challenge yourself with attractive projects, big enough challenges at home and abroad.",
      "An open and dynamic working environment, encouraging the exchange of ideas, empowering, allowing you to work and create in your own way. The talents and achievements of each employee are treasured, and excellent employees are rewarded every year.",
      "Opportunities for capacity development, support for professional certificates to serve the job. Some advanced certificates will cover the full cost of studying and taking the exam.",
      "Received training in technical skills as well as insurance system operations from leading experts in insurance technology.",
      "The project has a hot-trend domain, constantly updating the latest technologies.",
      "Working in a professional process environment, with technology experts from different countries and regions.",
      "Review salary 1-2 times/year. Monthly salary bonus policy 13. Holiday bonus, 2/9, company birthday,...",
      "Mode of vacation, team building.",
      "Participating in social insurance fully according to State regulations.",
      "Comprehensive visit policy for employees and relatives: birthday, marriage, childbirth, illness, etc.",
      "Diversified and rich sports and cultural activities: football club, chess, badminton, ...",
      "Working time: 8:30 a.m. to 5:30 p.m. Monday-Friday"
    ],
    location: "No.2, Lane 4, Vong Thi, Tay Ho, Ha Noi",
    email: "contact@vaixgroup.com",
    salary: "Negotiation"
  },
  "javascript-developer": {
    title: "JavaScript Developer",
    jobDescription: [
      "Develop microservice backend according to BA requirements.",
      "Design microservice integrated solutions based on microservice architecture.",
      "Build and optimize APIs and web services (SOAP/REST, gRPC, GraphQL).",
      "Ensure security, scalability, and performance in integrated solutions.",
      "Write technical documentation and user manuals.",
      "Collaborate with the DevOps team to implement CI/CD."
    ],
    requirements: [
      "From 25 to 35 years old.",
      "Experience of 1 year or more in JavaScript is preferred, with the following skills being a plus:",
      "Proficient in pure JavaScript.",
      "Knowledge of ReactJS or VueJS frameworks is a plus.",
      "Experience working with Kintone is an advantage.",
      "Strong programming skills such as analyzing and providing solutions to problems.",
      "Ability to quickly understand and grasp project flows and other people's code.",
      "Strong logical and programming thinking skills.",
      "Excellent communication and presentation skills.",
      "Basic English or Japanese reading/writing and communication skills are an advantage.",
      "Candidates with Japanese reading/writing skills or experience working with Japanese clients are preferred."
    ],
    benefits: [
      "Opportunity to work in a professional, modern and dynamic environment. Challenge yourself with attractive projects, big enough challenges at home and abroad.",
      "An open and dynamic working environment, encouraging the exchange of ideas, empowering, allowing you to work and create in your own way. The talents and achievements of each employee are treasured, and excellent employees are rewarded every year.",
      "Opportunities for capacity development, support for professional certificates to serve the job. Some advanced certificates will cover the full cost of studying and taking the exam.",
      "Received training in technical skills as well as insurance system operations from leading experts in insurance technology.",
      "The project has a hot-trend domain, constantly updating the latest technologies.",
      "Working in a professional process environment, with technology experts from different countries and regions.",
      "Review salary 1-2 times/year. Monthly salary bonus policy 13. Holiday bonus, 2/9, company birthday,...",
      "Mode of vacation, team building.",
      "Participating in social insurance fully according to State regulations.",
      "Comprehensive visit policy for employees and relatives: birthday, marriage, childbirth, illness, etc.",
      "Diversified and rich sports and cultural activities: football club, chess, badminton, ...",
      "Working time: 8:30 a.m. to 5:30 p.m. Monday-Friday"
    ],
    location: "No.2, Lane 4, Vong Thi, Tay Ho, Ha Noi",
    email: "contact@vaixgroup.com",
    salary: "Negotiation"
  }
};

type JobKey = keyof typeof jobData;

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = jobData[slug as JobKey];

  if (!job) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-lg text-gray-500">Job not found</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <JobDetail
        title={job.title}
        jobDescription={job.jobDescription}
        requirements={job.requirements}
        benefits={job.benefits}
        location={job.location}
        email={job.email}
        salary={job.salary}
        applyLink={`/careers/${slug}/apply`}
      />
    </main>
  );
}
