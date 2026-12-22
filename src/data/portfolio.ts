export const portfolio = {
  // Optional override. Otherwise the first image in public/images is used.
  profileImage: undefined as string | undefined,
  name: "Sangeetha K.",
  role: "Software Developer",
  email: "sangeethakaliraj94@gmail.com",
  phone: "9344543446",
  location: "Madurai, Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/sangeetha-kaliraj/",
  introduction: "Passionate about programming, technology, and building meaningful digital solutions.",
  about: "My name is Sangeetha K. I am currently pursuing my second year of Computer Science and Engineering at Sengunthar Engineering College. I am interested in programming, web development, and technology. I have basic knowledge of Python and HTML, and I am continuously learning new skills to improve my technical knowledge. I have also participated in projects such as FormFriend, an AI-powered government application form guide. My goal is to become a skilled software professional and build a successful career in the IT field.",
  education: {
    degree: "Bachelor of Engineering (B.E.)",
    department: "Computer Science and Engineering",
    year: "II Year",
    institution: "Sengunthar Engineering College",
    location: "Tiruchengode, Namakkal, Tamil Nadu, India",
  },
  skills: [
    { name: "Python", category: "Programming Languages", mark: "Py" },
    { name: "Java", category: "Programming Languages", mark: "Ja" },
    { name: "HTML", category: "Web Technologies", mark: "H" },
    { name: "CSS", category: "Web Technologies", mark: "C" },
  ],
  projects: [
    {
      name: "FormFriend",
      category: "AI-Powered Application Guide",
      description: "FormFriend is an AI-powered application guide designed to help users understand government application forms. It provides explanations of form purposes, required fields, necessary documents, and application procedures through multilingual support.",
      status: "Completed and deployed",
      technologies: ["Python", "Streamlit", "Groq AI", "Gemini AI"],
      features: ["Government application form guidance", "AI-generated explanations", "Multilingual support", "Document requirement explanations"],
      artwork: "form",
    },
    {
      name: "Student Management System",
      category: "Software Development Project",
      description: "A student management application designed to organize and manage student-related information efficiently.",
      status: "Under Development",
      technologies: [],
      features: [],
      artwork: "records",
    },
  ],
} as const;

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
