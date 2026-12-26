export const conference = {
  acronym: "CIPHER-2028",
  title:
    "2nd International Conference on Intelligent Processing, Hardware, Electronics, and Radio Systems (CIPHER-2028)",
  theme:
    "Convergence of Intelligent Processing, Advanced Hardware, and Emerging Electronic and Radio Technologies for Next-Generation Intelligent Systems",
  dates: "24–26 March 2028",
  dateNote: "Proposed dates are tentative; the organizers remain flexible.",
  venue:
    "Dr B R Ambedkar National Institute of Technology, Jalandhar, Punjab, India",
  venueShort: "NIT Jalandhar · Punjab, India",
  proceedingsUrl:
    "https://ieeexplore.ieee.org/xpl/conhome/11523725/proceeding",
  firstEdition: {
    submissions: 928,
    acceptedAndPublished: 264,
    disclosure:
      "Figures reported in the conference proposal; not independently verified.",
  },
} as const;

export type Track = {
  title: string;
  chairs: string[];
  topics: string[];
};

export const tracks: Track[] = [
  {
    title: "Intelligent Processing, Artificial Intelligence and Emerging Computing",
    chairs: [
      "Prof. Arun K. Khosla, NIT Jalandhar",
      "Dr. Nagendra Pratap Singh, NIT Jalandhar",
      "Dr. Manjeet Singh, NIT Jalandhar",
      "Dr. Bodile Roshan Mukindrao, NIT Jalandhar",
    ],
    topics: [
      "Artificial Intelligence and Machine Learning",
      "Deep Learning and Generative AI",
      "Computer Vision and Image Processing",
      "Signal and Biomedical Signal Processing",
      "Natural Language Processing and Data Analytics",
      "Edge AI, TinyML and Intelligent Computing",
      "Quantum and Neuromorphic Computing",
      "High-Performance and Cloud Computing",
      "Explainable AI and Trustworthy Computing",
    ],
  },
  {
    title: "VLSI, Semiconductor Technologies and Electronic Hardware",
    chairs: [
      "Prof. Ashish Raman, NIT Jalandhar",
      "Dr. Ankur Kumar, NIT Jalandhar",
      "Dr. Kundan Kumar, NIT Jalandhar",
      "Dr. Pheiroijam Pooja, NIT Jalandhar",
    ],
    topics: [
      "Digital, Analog and Mixed-Signal VLSI Design",
      "ASIC Design, FPGA Prototyping and Verification",
      "RTL-to-GDSII Design and Physical Design",
      "Semiconductor Devices and Fabrication Technologies",
      "Nanoelectronics and Emerging Transistor Technologies",
      "ADCs, DACs and Data Converter Architectures",
      "RFIC, Analog IC and Power Management Circuits",
      "AI Hardware Accelerators and Neuromorphic Hardware",
      "Hardware Security and Low-Power Circuit Design",
    ],
  },
  {
    title: "Communication, RF, Microwave and Antenna Systems",
    chairs: [
      "Dr. Deepti Kakkar, NIT Jalandhar",
      "Dr. Rohit Singh, NIT Jalandhar",
      "Dr. Kappala Vinod Kiran, NIT Jalandhar",
    ],
    topics: [
      "5G/6G and Next-Generation Communication Systems",
      "Wireless and Optical Communication",
      "MIMO and Massive MIMO Systems",
      "RF and Microwave Circuit Design",
      "Antenna Design and Phased Array Systems",
      "Millimeter-Wave and Terahertz Technologies",
      "Radar, Satellite and Remote Sensing Systems",
      "Metamaterials and Reconfigurable Intelligent Surfaces",
      "Software-Defined and Cognitive Radio",
      "Wireless Sensor Networks and IoT Communication",
    ],
  },
  {
    title: "Embedded Systems, IoT, Robotics and Intelligent Automation",
    chairs: [
      "Dr. Sukwinder Singh, NIT Jalandhar",
      "Dr. Pawan Kumar Verma, NIT Jalandhar",
      "Dr. Sachchidanand, NIT Jalandhar",
    ],
    topics: [
      "Embedded Systems and Hardware-Software Co-Design",
      "Internet of Things (IoT) and Industrial IoT",
      "Edge and Fog Computing",
      "Cyber-Physical Systems and Smart Sensors",
      "Robotics and Autonomous Systems",
      "Intelligent Control and Industrial Automation",
      "UAVs and Autonomous Navigation",
      "Digital Twins and Smart Manufacturing",
      "Real-Time Computing Systems",
    ],
  },
  {
    title: "Biomedical Electronics, Power and Sustainable Technologies",
    chairs: [
      "Prof. B. S. Saini, NIT Jalandhar",
      "Dr. Tarun Chaudhary, NIT Jalandhar",
      "Dr. V. Narasimha Nayak, NIT Jalandhar",
    ],
    topics: [
      "Biomedical Instrumentation and Electronics",
      "Wearable and Implantable Devices",
      "AI-Enabled Healthcare and Medical Diagnostics",
      "Biomedical IC Design and Healthcare Monitoring",
      "Power Electronics and Intelligent Motor Drives",
      "Electric Vehicles and Battery Management Systems",
      "Renewable Energy and Smart Grid Technologies",
      "Energy-Efficient and Green Electronics",
      "Energy Harvesting and Sustainable Computing",
    ],
  },
];

export const milestones = [
  { name: "Full Paper Submission", date: "30 September 2027" },
  { name: "Acceptance Notification", date: "25 November 2027" },
  { name: "Camera Ready Paper Submission", date: "25 December 2027" },
  { name: "Early Bird Registration", date: "10 January 2028" },
  { name: "Regular Registration", date: "25 January 2028" },
  { name: "Conference", date: conference.dates },
] as const;

export const registrationFees = [
  {
    category: "Corporate Professionals",
    indiaIEEE: "₹8,800",
    indiaNonIEEE: "₹11,000",
    internationalIEEE: "$280",
    internationalNonIEEE: "$350",
  },
  {
    category: "Academicians",
    indiaIEEE: "₹8,000",
    indiaNonIEEE: "₹10,000",
    internationalIEEE: "$240",
    internationalNonIEEE: "$300",
  },
  {
    category: "Research Scholars / PG / UG Students",
    indiaIEEE: "₹6,800",
    indiaNonIEEE: "₹8,500",
    internationalIEEE: "$200",
    internationalNonIEEE: "$250",
  },
  {
    category: "Participants (Attendees)",
    indiaIEEE: "₹2,000",
    indiaNonIEEE: "₹2,500",
    internationalIEEE: "$120",
    internationalNonIEEE: "$150",
  },
] as const;

export const speakers = [
  { session: "Inaugural Session / Plenary Talk", name: "Prof. Sudeb Dasgupta", affiliation: "IIT Roorkee" },
  { session: "Inaugural Session / Plenary Talk", name: "Prof. Manish Gaur", affiliation: "Director, IIIT Una" },
  { session: "Invited Expert Talk", name: "Prof. Prerna Gaur", affiliation: "Director, NSUT-West Campus" },
  { session: "Invited Expert Talk", name: "Mr. Preet Yadav", affiliation: "NXP Semiconductor" },
  { session: "Invited Expert Talk", name: "Prof. Rajendra Singh", affiliation: "IIT Delhi" },
  { session: "Invited Expert Talk", name: "Prof. Manoj Saxsena", affiliation: "DU" },
  { session: "Invited Expert Talk", name: "Prof. Mukesh Kumar", affiliation: "IIT Indore" },
  { session: "Invited Expert Talk", name: "Prof. Santosh Kumar Vishvakarma", affiliation: "IIT Indore" },
  { session: "Invited Expert Talk", name: "Prof. Bharmjeet", affiliation: "Director NIT" },
  { session: "Invited Expert Talk", name: "Prof. Aditya Billore", affiliation: "IIM Indore" },
  { session: "Invited Expert Talk", name: "Prof. Mufti Mahmud", affiliation: "KFUPM Saudi Arabia" },
  { session: "Invited Expert Talk", name: "Prof. David Brown", affiliation: "NTU UK" },
  { session: "Valedictory Session / Plenary Talk", name: "Prof. Ram Bilas Pachori", affiliation: "Director, IIIT Kottayam" },
] as const;

export const homepageSpeakers = [
  { name: "Prof. Sudeb Dasgupta", affiliation: "IIT Roorkee" },
  { name: "Prof. Manish Gaur", affiliation: "Director, IIIT Una" },
  { name: "Prof. Prerna Gaur", affiliation: "Director, NSUT-West Campus" },
  { name: "Mr. Preet Yadav", affiliation: "NXP Semiconductor" },
  { name: "Prof. Rajendra Singh", affiliation: "IIT Delhi" },
  { name: "Prof. Manoj Saxsena", affiliation: "DU" },
  { name: "Prof. Mukesh Kumar", affiliation: "IIT Indore" },
  { name: "Prof. Santosh Kumar Vishvakarma", affiliation: "IIT Indore" },
  { name: "Prof. Bharmjeet", affiliation: "Director NIT" },
  { name: "Prof. Aditya Billore", affiliation: "IIM Indore" },
  { name: "Prof. Mufti Mahmud", affiliation: "KFUPM Saudi Arabia" },
  { name: "Prof. David Brown", affiliation: "NTU UK" },
  { name: "Prof. Ram Bilas Pachori", affiliation: "Director, IIIT Kottayam" },
] as const;

export const contacts = [
  {
    name: "Prof. Ashish Raman",
    position: "Conference Chair",
    email: "ramana@nitj.ac.in",
    phone: "9888217273",
  },
  {
    name: "Dr. Ankur Kumar",
    position: "Organizing Secretary",
    email: "ankurkumar@nitj.ac.in",
    phone: "9837012205",
  },
] as const;

export const editionScope = [
  "Artificial Intelligence and Machine Learning",
  "VLSI and Semiconductor Technologies",
  "Analog and Mixed-Signal Integrated Circuits",
  "Advanced Communication Systems",
  "RF and Microwave Engineering",
  "Antenna Technologies",
  "5G/6G Communication",
  "Embedded Systems",
  "Internet of Things",
  "Cyber-Physical Systems",
] as const;
