export type Education = {
  school: string;
  degree: string;
  cgpa: string;
  dates: string;
  location: string;
  /** Schooling before the degree, shown as one quiet line. */
  earlier?: string;
  coursework: string[];
};

export const education: Education = {
  school: "BSA Crescent Institute of Science and Technology",
  degree: "B.Tech Computer Science and Engineering",
  cgpa: "9.43 / 10.0",
  dates: "Aug 2024 - May 2028",
  location: "Chennai, India",
  earlier: "Before that: Kendriya Vidyalaya, AFS Tambaram (CBSE), 2022 - 2024",
  coursework: [
    "Data Structures",
    "Object Oriented Programming",
    "Database Management Systems",
    "Artificial Intelligence",
    "Data Mining and Warehousing",
    "Programming for Problem Solving",
  ],
};

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  note?: string;
  link?: string;
};

export const certifications: Certification[] = [
  {
    name: "Fundamentals of Object Oriented Programming",
    issuer: "NPTEL, IIT Roorkee",
    date: "May 2025",
    note: "12 weeks",
  },
  {
    name: "Digital Business Skills",
    issuer: "HP",
    date: "Dec 2024",
  },
  {
    name: "Problem Solving Through Programming in C",
    issuer: "NPTEL, IIT Kharagpur",
    date: "Nov 2024",
    note: "Elite",
  },
  {
    name: "Career Essentials in Generative AI",
    issuer: "Microsoft and LinkedIn",
    date: "Mar 2024",
    link: "https://www.linkedin.com/learning/certificates/c4ca568297b5e28400d2c0e4e67fd778cdd412cc8dde2551ca94467cd50a877d",
  },
];
