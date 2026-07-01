export type DetailItem = {
  title: string;
  description?: string;
  meta?: string;
  details?: string[];
  status?: string;
};

export const profile = {
  name: "Jhilam Jana",
  role: "Assistant Professor (Senior Grade)",
  affiliation: "Institute of Engineering & Management, School of University of Engineering and Management, Kolkata",
  scholar: "PhD Research Scholar",
  department: "Department of Electronics and Telecommunication Engineering, Jadavpur University, Kolkata - 700032",
  email: "jhilamj.etce.rs@jadavpuruniversity.in",
};

export const skillSet = [
  { label: "EDA Tools", values: ["Mentor Graphics", "Xilinx", "Multisim", "KEIL", "Tanner", "Cadence Genus Solution Tool (TSMC18)"] },
  { label: "Hardware Description Languages", values: ["Verilog", "VHDL"] },
  { label: "Software Skills", values: ["C", "C++", "Python", "HTML"] },
  { label: "Assembly Programming", values: ["uP 8085", "uC 8051", "Embedded C"] },
  {
    label: "Hardware Expertise",
    values: [
      "8051 Microcontroller Board (Embedded Applications)",
      "Arduino Uno",
      "ESP32",
      "Node MCU",
      "Raspberry Pi",
      "PCB Fabrication & Design",
      "ZynQ Ultrascale+",
      "PyNQ Z2 FPGA Board (Processor Based System Design)",
    ],
  },
  { label: "Mathematical Tools", values: ["MATLAB"] },
];

export const subjectsTaught = [
  "Artificial Intelligence and Machine Learning (UG)",
  "Data Analytics (UG)",
  "Data Science using Python (UG)",
  "Cloud Computing and Internet of Things (UG)",
  "Artificial Intelligence and Machine Learning Laboratory (UG)",
  "Digital Electronics (UG)",
];

export const researchInterests = [
  "VLSI Architecture for Signal Processing",
  "Image Processing",
  "Digital VLSI Design",
  "Microelectronics Technology & IC Fabrication",
  "Artificial Intelligence & Soft Computing",
  "Error Correction Code and Cryptography",
  "Embedded Systems",
];

export const grants: DetailItem[] = [
  {
    title: "DEVI (Distress and Emergency-based Vigilance Intelligence)",
    meta: "Grant-in-Aid Project, Institute of Engineering & Management, School of University of Engineering and Management, Kolkata",
    status: "Ongoing",
  },
  {
    title: "ML-Driven Adaptive Secure Edge Computing System using FPGA-Accelerate Joint Encryption and Error Correction for IoT Application",
    meta: "Grant-in-Aid Project, Institute of Engineering & Management, School of University of Engineering and Management, Kolkata",
    status: "Ongoing",
  },
  {
    title: "DOT-Agriculture: IoT-based Innovative and Advanced Agricultural System",
    meta: "Grant-in-Aid Project, Institute of Engineering & Management, School of University of Engineering and Management, Kolkata",
    status: "Ongoing",
  },
  {
    title: "AI and IoT Based Smart and Intelligent Remote Health Monitoring System (AISIRHMS)",
    meta: "Seed Grant Support Project, Institution's Innovation Council (IIC), Jadavpur University",
    status: "22nd September 2023-22nd March 2024",
  },
];

export const projects: DetailItem[] = [
  {
    title: "Mind-Controlled Artificial Robotic Limb Design for Rehabilitative Applications",
    meta: "RUSA 2.0 Project",
    status: "14th August 2019-31st March 2020",
  },
  { title: "Electronic Rat Repellent Project using PIR Sensor & 8051 Microcontroller", meta: "M.Tech. Project" },
  { title: "Ultra Fast Acting Electronics Circuit Breaker", meta: "B.Tech. Project" },
];

export const certifications: DetailItem[] = [
  {
    title: "Digital Design & Implementation on Agimus Pine Xilinx Spartan 6 and Agimus FLAX A7 Xilinx Artix 7 FPGA Online Certification Course",
    description: "Online Certification Course (Certificate Id: ZBW1C8-000009)",
    meta: "Agimus Technologies, 5th September-6th September, 2020",
    details: [
      "Hardware Modelling Using Verilog",
      "Digital Design and Implementation on Agimus Pine Xilinx Spartan 6 and Agimus FLAX A7 Xilinx Artix 7 FPGA Board",
    ],
  },
  {
    title: "Gateway to Data Science using Python Online Certification Course",
    description: "Online Certification Course (Certificate Id: YIVH5Y-CE000034)",
    meta: "Agimus Technologies, 10th August-14th August, 2020",
  },
  {
    title: "Industrial IoT Online Certification Course",
    description: "Online Certification Course",
    meta: "Agimus Technologies, 19th May-23rd May, 2020",
    details: [
      "Embedded system",
      "Arduino uno",
      "Lora and LoraWAN",
      "Different wireless technology",
      "IOT Architecture",
      "MQTT Protocol",
      "Network Server registration",
      "Application Server registration",
      "Real Time Data Monitoring and Event Triggering",
    ],
  },
  {
    title: "NPTEL Online Certification Course",
    description: "Online Certification Course",
    meta: "Indian Institute of Technology (IIT) Kharagpur, 2017",
    details: ["Hardware Modelling Using Verilog"],
  },
  { title: "Indian Oil Corporation Training", description: "Winter Industrial Training", meta: "Indian Oil Corporation Limited, Haldia, 2015" },
  {
    title: "NSIC Training",
    description: "Summer Industrial Training",
    meta: "National Small Industries Corporation Limited, Dashnagar, Howrah, 2015",
    details: ["PIR Sensor", "Ultrasonic Sensor", "Microwave", "Tomography Detector"],
  },
];

export const fdps = [
  "Participated in Faculty Development Programme on \"Generative AI and Agentic Systems: Transforming Intelligent Computing\", organized by University of Engineering and Management (UEM), Kolkata, held during 20th April-24th April, 2026.",
  "Participated in Faculty Development Programme on \"Agentic AI and AI Security: Challenges, Risks and Defense Strategies\", organized by University of Engineering and Management (UEM), Kolkata, held during 23rd March-27th March, 2026.",
  "Participated in Faculty Development Programme on \"Project Management in the AI Era\", organized by University of Engineering and Management (UEM), Kolkata, held during 23rd March-27th March, 2026.",
  "Participated in Faculty Development Programme on \"Fostering Institutional Research Synergy and Creative Teaching Frameworks\", organized by University of Engineering and Management (UEM), Kolkata, held during 16th March-21st March, 2026.",
  "Participated in Faculty Development Programme on \"Emerging Computational Paradigms and Research Frontiers\", organized by Bengal College of Engineering and Technology, Durgapur, held during 13th January-17th January, 2026.",
  "Participated in Faculty Development Programme on \"Entrepreneurship, Innovation and Capital Venture\", organized by Electronics and Telecommunication Engineering Department, Jadavpur University, held during 18th February-25th February, 2021.",
];

export const seminars = [
  "Participated in Industry Workshop on \"Generative AI\", Speaker: Dr. Tanushyam Chattopadhyay, Adani AI Labs, organized by Computer Society of India, Kolkata Chapter, 6th July, 2024.",
  "Participated in Seminar on \"NANOSYSTEMS: LAB TO FAB\", organized by IEEE-IISc VLSI Chapter, held during 22nd July, 2023.",
  "Participated in Seminar on \"Exploring the Latest Breakthroughs in Analog & RF IC Research: Insights from the Eindhoven University of Technology\", organized by IEEE-IISc VLSI Chapter, held during 19th July, 2023.",
  "Participated in Seminar on \"Ultra Low Power SAR ADCs, Sensor Interfaces, and Temperature Sensors\", organized by IEEE-IISc VLSI Chapter, held during 16th June, 2023.",
  "Participated in Webinar on \"Technical Paper Writing\", organized by Dept. of Electronics and Communication Engineering, Central Institute of Technology Kokrajhar, held during 29th April, 2023.",
  "Participated in Two Weeks Online Joint Faculty Development Programme on \"Designing With FPGAs (Intel)\" organized by Electronics and ICT Academies under the \"Scheme of financial assistance for setting up of Electronics and ICT Academies\" of MeitY, Govt. of India, held during 12th-17th March, 2022.",
  "Participated in One Day Seminar on \"Automotive Embedded Systems\", organized by Dept. of ETCE, Jadavpur University, held on 26th February, 2022.",
  "Participated in Webinar on \"Recent Advances in Emerging Electronics\", organized by P.G. Dept. of Electronic Science & Technology, Berhampur University, held during 22nd-23rd February, 2022.",
  "Participated in International Seminar on \"Enhancing the velocity of capacity building and inclusive growth through women empowerment\", organized by IQAC and Development of Management & Social Science, Haldia Institute of Technology, Haldia, held on 8th March, 2021.",
  "Participated in Faculty Development Programme (FDP) organized by Dept. of ETCE, Jadavpur University, 2021.",
  "Participated in \"IEP on FPGA Based Embedded Systems- Covering Swadeshi Microprocessors\", organized by NIELIT CALICUT, supported through C2SD (SMDP-III) Project, held during 30th November-11th December, 2020.",
  "Participated in the Special Public Lecture on \"Granular Mining, Uncertainty Modelling and Data Science: Concepts, Models and Challenges\" by Prof. Sankar K. Pal, FNA, FASc, FTWAS, FIEEE, FIAPR National Science Chair and Emeritus Professor, Distinguished Scientist and former Director Indian Statistical Institute, Kolkata, India on September 26, 2020.",
  "Participated in the webinar titled \"Cryptography, Network Security and Cyber Security\" held on 26th September, 2020 Organized Jointly by MAULANA ABUL KALAM AZAD UNIVERSITY OF TECHNOLOGY, WEST BENGAL (MAKAUT, WB) and Islamic University of Science & Technology (IUST), Jammu & Kashmir.",
  "Participated in Math Works webinar on Software-Defined Radio using MATLAB and Simulink on September 24, 2020, organized by Math Works.",
  "Participated in TEQIP-III Sponsored One-Week Webinar on \"Recent Trends in Signal Processing and Communications (RTSPC-20)\" organised by Dept. of ECE, NIT Silchar, held during 10th - 14th September 2020.",
  "Participated in One day International Webinar on \"Microelectronics, Artificial Intelligence, Machine Learning & Internet of Things (MAMI-2020)\" in collaboration with CoreEL Technologies India Pvt Ltd on 13th Sept.2020 along with 1st International Science Exhibition Congress Symposium (SECS-2020), organized by IETE & ISVE Ranchi Centre on 12-13th Sept.2020 with support of BSNL at ARTTC, BSNL Hazaribag Road Ranchi.",
  "Participated in the webinar titled \"Cryptography, Network Security and Cyber Security\" held on 12th September, 2020 Organized Jointly by MAULANA ABUL KALAM AZAD UNIVERSITY OF TECHNOLOGY, WEST BENGAL (MAKAUT, WB) and Islamic University of Science & Technology (IUST), Jammu & Kashmir.",
  "Participated in the International Webinar on \"Composite Materials for Aerospace Engineering\" (Certificate No: VUQIKI-CE000006), organized by Department of Mechanical Engineering, Younus College of Engineering and Technology, Kollam, Kerala on 12th September, 2020.",
  "Participated in the webinar titled \"Cryptography, Network Security and Cyber Security\" held on 5th September, 2020 Organized Jointly by MAULANA ABUL KALAM AZAD UNIVERSITY OF TECHNOLOGY, WEST BENGAL (MAKAUT, WB) and Islamic University of Science & Technology (IUST), Jammu & Kashmir.",
  "Participate in National Workshop on \"Technical writing and presentation with Latex\", organized by the Department of Micro & Nano Electronics, School of Electronics Engineering (SENSE), Vellore Institute of Technology, Vellore, 29-30th August, 2020.",
  "Participated in One-day Webinar on \"Opportunities and challenges in converting ideas into products\", organized by TIFAC-CORE in Automotive Infotronics jointly with School of Information Technology and Engineering, VIT Vellore on 29th august, 2020.",
  "Participated in the webinar titled \"Cryptography, Network Security and Cyber Security\" held on 28 August, 2020 Organized Jointly by MAULANA ABUL KALAM AZAD UNIVERSITY OF TECHNOLOGY, WEST BENGAL (MAKAUT, WB) and Islamic University of Science & Technology (IUST), Jammu & Kashmir.",
  "Participated in International Virtual Conference on Emerging Trends and Challenges in \"Circuits to System Design (IETCCSD 2020)\" on 6th and 7th August, 2020, Vellore Institute of Technology.",
  "Participated in the webinar titled \"Cryptography, Network Security and Cyber Security\" held on 06 August, 2020 Organized Jointly by MAULANA ABUL KALAM AZAD UNIVERSITY OF TECHNOLOGY, WEST BENGAL (MAKAUT, WB) and Islamic University of Science & Technology (IUST), Jammu & Kashmir.",
  "Participated in \"Springer Nature Webinar for Jadavpur University Faculties and Researchers on Scientific writing for Journals\", organized by Springer on 30th July, 2020.",
  "Participated in online webinar on \"Artificial Intelligence for Autonomous Driving\" (Certificate ID: Q17RFK-CE000103) organized by Agimus Technologies in association with SJB Institute Technology on 27th July, 2020.",
  "Participated in webinar on \"Artificial Intelligence for Autonomous Vehicles\" (Certificate ID: Z41DU4-CE000046) conducted by Department of Mechanical Engineering, SJB Institute Technology, Bengaluru, 27th July, 2020.",
  "Participated in the virtual symposium on \"COVID-19 Disease Control- Opportunities and Challenges for Drug Discovery and Development; Drug Repurposing and Alternative Medicine\", organized by Centre for Bio-Separation Technology (CBST) at Vellore Institute of Technology (VIT), Vellore, India during 24th-25th July 2020.",
  "Participated in the webinar on \"AI & ML based Industry 4.0 and beyond\" delivered by Dr. Ajith Abraham, Director Machine Intelligence Research Labs, USA, organized by the Department of Electronics & Communication Engineering, Amity School of Engineering & Technology, Amity University Jharkhand, India on 23rd July 2020.",
  "Participated in webinar titled \"Advance Driver Assistance System (ADAS)\", organized by Artificial Intelligence Club of Vermana Institute of Technology, Bengaluru on 20th July, 2020.",
  "Participate in One-day Virtual Conference on Careers in \"Cyber Security Analysis and Auditing\", organized by TIFAC-CORE in Automotive Infotronics, VIT Vellore & School of Information Technology and engineering, VIT Vellore in association with FIXNIX, USA on 19th july, 2020.",
  "Participated in the International Webinar on \"Artificial Intelligence in cloud computing and IoT\" (Certificate No: 7VXYVC-CE000088) in collaboration with IEEE SB Galgotias University, 18th July 2020.",
  "Participated in the National Webinar on \"Nuances of Scientific Publishing\" (Certificate No: AXH9IO-CE000186) in collaboration with IEEE SB Galgotias University, 18th July 2020.",
  "Participate in Webinar of \"Engineering Made Easy with Visual Learning Online Classrooms and E-Platforms\" in associated with Vrook (Agimus technologies) on 12th July, 2020.",
  "Participated in the virtual symposium on \"COVID-19 Disease Control - Opportunities and Challenges for Vaccines, Bio-therapeutics and Diagnostics\", organized by Centre for Bio-Separation Technology (CBST) at Vellore Institute of Technology (VIT), Vellore, India during 9th - 10th July 2020.",
  "Participate in International Virtual Conference on \"Recent Trends in Plant Genetics and Genomics\", organized by VIT School of Agricultural Innovations & Advanced Learning (VAIAL), Vellore Institute of Technology, Vellore, 7th July, 2020.",
  "Participate in Webinar of \"Machine Learning in Our Daily Life\" delivered by Dr. Pramod Kumar-Sr. Manager at Agimus Technologies on 7th July, 2020, organized jointly by Agimus Technologies Pvt. Ltd. & Sigma Institute of Engineering (Polytechnic), Vandodara, Gujarat.",
  "Participate in International Virtual Conference on \"Wearable Technologies & Applications: Emerging Trends and Innovation (WeTA 2020)\", organized by the Centre for Wearable Technologies & Applications, School of Electronics Engineering, Vellore Institute of Technology, Vellore, 26th-27th June, 2020.",
  "Participate in Partial Virtual Workshop on \"PYNQ\" Python Productivity for ZYNQ & Its Applications\", organized by Agimus Technologies, 25th June, 2020.",
  "Participated Online Webinar on \"Artificial Intelligence in our daily life\" organized by Agimus Technologies, 24th June, 2020.",
  "Participate in Xilinx Webinar on \"Introduction of XILINX RFSoC\", in association with CoreEL Technologies and Xilinx, 19th June, 2020.",
  "Participate in Stratasys Webinar on \"Additive Manufacturing in Academics\", in association with CoreEL Technologies and Stratasys, 13th April 2020.",
  "Participate in Mentor Webinar on \"Full custom design flow using 45 nm with Tanner Tool\", in association with CoreEL Technologies and Mentor, 8th April 2020.",
  "Participate in 2-days Workshop on \"Writing Quality Research Articles for Publication\" at Jadavpur University, Kolkata, 2019.",
  "Participate in workshop on \"Writing Patent Application\" under the aegis of CAST (Centre for Development of Appropriate Social Technologies), an idea incubation centre under RUSA 2.0 at Jadavpur University, Kolkata, 2019.",
  "Participate in One day awareness Programme on \"Importance of Intellectual property Rights\" (TEQIP program), at Jadavpur University, Kolkata, 2019.",
  "Participate in 2nd training program on \"Anti Plagiarism Software: use and benefit\", at Jadavpur University, Kolkata, 2019.",
  "Participate in Winter School on \"Microcontroller & Embedded Systems (WISMES-2017)\", at Haldia Institute of Technology, Haldia, 2017.",
];

export const achievements = [
  "Presented a paper on \"Delay and Power Efficient Lifting and Systolic Array Architectures for 2D-DWT\", 5th IEEE International Conference on Applied Electromagnetics, Signal Processing, Communication (AESPC), KIIT Bhubaneswar, Dec. 2025.",
  "Presented a paper on \"An Efficient DWT Architecture for Feature Extraction from EEG Signal in BCI Applications,\" 1st International Conference on Sustainable Communication, Machine Intelligence, and Metaverse (SCMIM), MCKV Institute of Engineering, Lilua, Howrah, India, Springer, 2025.",
  "Presented a paper on \"Design and Implementation of IoT-Based System for Tracking and Monitoring of Suspected COVID-19 Patient\" in the 2nd International Conference on Advances in VLSI and Embedded Systems (AVES 2021), held on Sardar Vallabhbhai National Institute of Technology, Surat, India, December 2021.",
  "Presented a paper on \"An Area Efficient VLSI Architecture for 1-D and 2-D Discrete Wavelet Transform (DWT) and Inverse Discrete Wavelet Transform (IDWT)\", International Conference on Devices for Integrated Circuit (DevIC 2021), Kalyani Govt. Engg. College, May 2021.",
  "Presented a paper on \"An Android Application Controlled Car for Human Safety against COVID-19\" in the International Conference on IoT and its Applications (ICIA 2020), NIT Jamshedpur, India, on December 2020.",
  "Presented a paper on \"Contribution of Information Communication Technology as a Novel Approach for Women Empowerment\" in International Seminar on \"Enhancing the velocity of capacity building and inclusive growth through women empowerment\", organized by IQAC and Development of Management & Social Science, Haldia Institute of Technology, Haldia, held on 8th March, 2021.",
  "Selected as a Quarter Finalist in the Swadeshi Microprocessor Challenge 2020, organized by the \"Ministry of Electronics and Information Technology (MeitY)\", Government of India.",
  "Presented a paper on \"A Cost-Effective Design Approach for Tracking and Monitoring Suspected COVID-19 Patient in Quarantine\" in the 7th International Conference on Microelectronics, Circuits & Systems (MICRO2020), at Delhi Technological University, Delhi, India on 25th July, 2020.",
  "Presented a paper on \"An Approach to Reduce Power Consumption and Delay of Single Error Correction Codes in WSNs for IoT Applications\" in the International Conference on Computers and Devices for Communication (CODEC2019) at Hotel Taj Gateway, Kolkata, 2019.",
  "Presented a paper on \"Design and Evaluation of Neale Based Multi-bit Adjacent Error Correcting Codec for SRAM\" in the International Conference on Communication, Devices and Computing (ICCDC 2019) at Haldia Institute of Technology, Haldia, 2019.",
  "Presented a paper on \"Design and Development of Electronics Pest Repellent Using PIR Sensor and 8051 Micro-controller\" in the International Conference on Information Technology and Applied Mathematics (ICITAM 2019) at Haldia Institute of Technology, Haldia, 2019.",
  "Participate in International Conference on Communication, Devices and Computing (ICCDC 2017) at Haldia Institute of Technology, Haldia, 2017.",
  "Presented on a paper on \"Implementation of Virtual Touch Screen Using Digital Image Processing and Infra-red Spectrum\" in Prayukti 2017 at Haldia Institute of Technology, Haldia, 2017.",
];

export const professionalMemberships = ["International Association for Engineers (No. 230114)"];

export const journals = [
  "Sayan Tripathi, Jhilam Jana and Jaydeb Bhaumik \"ASIC and FPGA Based Implementation of Efficient and Scalable SEC-DED-DAEC Codes of Shorter Dimension\", Analog Integrated Circuits and Signal Journal, Springer, July 2025 (Under Review).",
  "Jhilam Jana, Ritesh Sur Chowdhury, and Jaydeb Bhaumik, \"FPGA Implementation of Compact and Low Power Multiplierless Architectures for DWT and IDWT\", Journal of Real-Time Image Processing, Springer, vol. 21, no. 1, pp. 19, January, 2024.",
  "Ritesh Sur Chowdhury, Jhilam Jana, Sayan Tripathi and Jaydeb Bhaumik, \"Improved DWT and IDWT Architectures for Image Compression\", Microprocessors and Microsystems, Elsevier, vol. 104, p.104990, December, 2023.",
  "Sayan Tripathi, Jhilam Jana and Jaydeb Bhaumik, \"New Low Power and Fast SEC-DAEC and SEC-DAEC-TAEC Codes for Memories in Space Application\", Integration, The VLSI Journal, Elsevier, vol. 89, pp. 56-72, Mar.2023.",
  "Sayan Tripathi, Raj Kumar Maity, Jhilam Jana, Jagannath Samanta, and Jaydeb Bhaumik, \"FPGA Based Low Area Multi-bit Adjacent Error Correcting Codec for SRAM Application\", Journal of Radioelectronics and Communications Systems, Springer, vol. 63, no. 10, pp. 543-552, December 2020.",
];

export const patents = [
  "Filled and Request for Examination: \"WIRELESS MARINE UNDERWATER ROVER SYSTEM FOR ECOSYSTEM MONITORING\", 2024, Application No. 202631066377. (with Soumyadeep Kar, Himadri Sekhar Giri, Suman Khara, Sayan Tripathi, Arijit Dhali, Prof. Jaydeb Bhaumik and Dr. Chinmoy Ghorai)",
  "Filled and Hearing: \"ELECTROCUTION DETECTION AND ALERT SYSTEM (EDAS)\", 2024, Application No. 202531033525. (with Arijit Dhali, Prabuddha Bikash Chatterjee, Sayan Tripathi, Prof. Jaydeb Bhaumik and Dr. Chinmoy Ghorai)",
  "Granted: \"Smart Guard: An Anti-theft Tracking System\", Indian Patent No.: 570974, Date of Grant 22.09.25. (with Arijit Dhali, Sayan Tripathi, Prof. Jaydeb Bhaumik and Dr. Chinmoy Ghorai)",
  "Granted: \"An IoT based Real-time Portable Low-power Secure Health Condition Monitoring Device\", Indian Patent No.: 551018, Date of Grant 25.09.24. (with Sayan Tripathi, Asfak Ali, Dr. Chinmoy Ghorai, and Prof. Jaydeb Bhaumik)",
];

export const copyrights = [
  "Software Copyright: \"A Comprehensive Recommendation Dataset for Precision Agriculture System in Rural Villages of West Bengal\" Patent: L-142965/2024, February 2024. (with Sayan Tripathi, Asfak Ali and Prof. Jaydeb Bhaumik)",
  "Software Copyright: \"Environment Safety: Insights from Air Quality Monitoring and Gas Leakage Detection and Prevention Dataset\" Patent: L-143388/2024, February 2024. (with Sayan Tripathi and Prof. Jaydeb Bhaumik)",
];

export const conferences = [
  "Parambrata Maitra, Nilanjana Pal, Parag Chowdhury, Swapnil Roy, Purba Chakraborty and Jhilam Jana, \"A Comparative of Deep Learning Architectures: CNN-BiLSTM-Attention vs. Gated Recurrent Unit Variants for EEG Motor Imagery Signal Classification\", 1st IEEE International Conference on Computational Intelligence in Electrical and Electronics Systems, IEM, Saltlake, December. 2026 (Submitted).",
  "Soujit Chel, Jhilam Jana and Sayan Tripathi, \"Design and Implementation of a Real-Time Video Processing Framework Using OpenCV-Based Spatial Filtering and Multi-Thread Python Architecture\", 4th IEEE International Conference on Industrial Electronics: Developments & Applications (ICIDeA), KIIT Bhubaneswar, October, 2026 (Submitted).",
  "Binit Podder, Debakshi Saha, Stuti Sinha, Subhangi Chatterjee, Subhamoy Saha and Jhilam Jana, \"SHG APEX: An AI-Driven Ledger Analysis and Financial Inclusion\", 4th IEEE International Conference on Industrial Electronics: Developments & Applications (ICIDeA), KIIT Bhubaneswar, October, 2026 (Submitted).",
  "Jhilam Jana, Sayan Tripathi and Jaydeb Bhaumik, \"Delay and Power Efficient Lifting and Systolic Array Architectures for 2D-DWT\", 5th IEEE International Conference on Applied Electromagnetics, Signal Processing, & Communication (AESPC), KIIT Bhubaneswar, Dec. 2025.",
  "Sohon Sen, Somsubhra Datta, Jhilam Jana, Sayan Tripathi and Jaydeb Bhaumik, \"Hybrid Wavelet-Based Image Compression with Zigzag Scanning, RLE and Huffman Coding\", 5th IEEE International Conference on Applied Electromagnetics, Signal Processing, & Communication (AESPC), KIIT Bhubaneswar, Dec. 2025.",
  "Sayan Tripathi, Jhilam Jana and Jaydeb Bhaumik, \"Optimized SEC-OLS Code Architecture for Enhanced Area, Delay, and Power Efficiency\", 5th IEEE International Conference on Applied Electromagnetics, Signal Processing, & Communication (AESPC), KIIT Bhubaneswar, Dec. 2025.",
  "Sayan Tripathi, Jhilam Jana and Jaydeb Bhaumik, \"Implementation of NIST Lightweight Cryptography Finalists on Raspberry Pi and FPGA for Resource Constraints Applications\", 5th International Conference on Communication, Devices and Computing (ICCDC 2025), Nov. 2025 (Accepted).",
  "Jhilam Jana, Sayan Tripathi, and Jaydeb Bhaumik, \"An Efficient DWT Architecture for Feature Extraction from EEG Signal in BCI Applications,\" 1st International Conference on Sustainable Communication, Machine Intelligence, and Metaverse (SCMIM), MCKV Institute of Engineering, Lilua, Howrah, India, Springer, 2025.",
  "Jhilam Jana, Sayan Tripathi, Soham Pramanik, Anubhav Saha, Supratim Sarkar, Jyotishko Dey, and Jaydeb Bhaumik, \"Revolutionizing Agriculture: Multipurpose Agricultural Rover (MAR),\" 1st International Conference on Sustainable Communication, Machine Intelligence, and Metaverse (SCMIM), MCKV Institute of Engineering, Lilua, Howrah, India, Springer, 2025. (Selected as Best Paper).",
  "Jhilam Jana, Sayan Tripathi, Soumojit Ghosh and Jaydeb Bhaumik, \"IoT for Smart Monitoring and Automated Irrigation in Agriculture\", Int. conf. on \"Advanced Computing and Applications (ICACA 2024)\", CSE (AIML) & CSE (DS) Techno Main Saltlake, February 2024.",
  "Sayan Tripathi, Jhilam Jana and Jaydeb Bhaumik, \"An Improved (24, 16) OLS Code for Single Error Correction-Double Adjacent Error Correction-Triple Adjacent Error Correction\", COMSYS-2022, IIT Ropar, Punjab, Dec. 2022.",
  "Sayan Tripathi, Jhilam Jana and Jaydeb Bhaumik, \"FPGA and ASIC Based Design of Fast and Low Power SEC-DAEC and SEC-DAEC-TAEC Codecs\", 5th Int. Conf. on VLSI, Communication and Signal Processing (VCAS 2022), Oct. 2022, MNNIT Allahabad.",
  "Jhilam Jana, Samik Basu, Sayan Tripathi, Amlan Chakrabarti and Jaydeb Bhaumik, \"Design and Implementation of IoT-Based System for Tracking and Monitoring of Suspected COVID-19 Patient\", 2nd Int. Conf. on Advances in VLSI and Embedded Systems (AVES 2021), Sardar Vallabhbhai National Institute of Technology, Surat, India, Advances in VLSI and Embedded Systems, LNEE, vol. 962, pp. 163-173, Dec. 2021.",
  "Jhilam Jana, Sayan Tripathi, Ritesh Sur Chowdhury, Akash Bhattacharya and Jaydeb Bhaumik, \"An Area Efficient VLSI Architecture for 1-D and 2-D Discrete Wavelet Transform (DWT) and Inverse Discrete Wavelet Transform (IDWT)\", Int. conf. on \"Devices for Integrated Circuit (DevIC 2021), Kalyani Govt. Engg. College, May 2021, pp. 378-382 (IEEE Xplore).",
  "Jhilam Jana, Sayan Tripathi, Akash Bhattacharya, Ritesh Sur Chowdhury, Angana Karmakar, Deep Ranjan and Jaydeb Bhaumik, \"An Android Application Controlled Car for Human Safety against COVID-19\", Int. conf. on IoT and its Applications (ICIA 2020), NIT Jamshedpur, India, Springer, pp. 3-12, Dec. 2020.",
  "Sayan Tripathi, Jhilam Jana and Jaydeb Bhaumik, \"Design of Power Efficient SEC Orthogonal Latin Square (OLS) Codes,\" 3rd Int. Conf. on Computing and Communication Systems (I3CS2020), North-Eastern Hill University, Shillong, India, LNNS, Springer, vol. 170, Aug. 2020, pp.593-600.",
  "Jhilam Jana, Sayan Tripathi, Ritesh Sur Chowdhury, Akash Bhattacharya, Angana Karmakar, Deep Ranjan and Jaydeb Bhaumik, \"A Cost-Effective Design Approach for Tracking and Monitoring Suspected COVID-19 Patient in Quarantine\", 7th International Conference on Microelectronics, Circuits & Systems (MICRO2020), July, 2020.",
  "Jhilam Jana, Sayan Tripathi, Jagannath Samanta, Jaydeb Bhaumik and Soma Barman, \"An Approach to Reduce Power Consumption and Delay of Single Error Correction Codes in WSNs for IoT Applications\", December, 2019. In 7th International Conference on Computers and devices for Communication (CODEC).",
  "Sayan Tripathi, Jhilam Jana, Jagannath Samanta, and Jaydeb Bhaumik, \"Fast and Power Efficient SEC-DED and SEC-DED-DAEC Codes in IoT based Wireless Sensor Networks\", October, 2019. In TENCON2019-2019 IEEE Region 10 Conference (TENCON) (pp. 540-545), IEEE.",
  "Sayan Tripathi, Jhilam Jana, Sayan Mandal, Debraj Pal, Koushik Das, Asim Kumar Jana and Malay Kumar Pandit, \"Cost Efficient Bluetooth Controlled Robot Car For Material Handling\", ICCDC2019, 2019, published in Lecture Notes in Electrical Engineering (LNEE), Springer Nature Singapore Pte Ltd).",
  "Sayan Tripathi, Jhilam Jana, Jagannath Samanta, and Suvam Barui, \"Modern Smart Classroom based Touch Technology using Digital Image-Processing\", ICCDC2019, 2019, published in Lecture Notes in Electrical Engineering (LNEE), Springer Nature Singapore Pte Ltd).",
  "Sayan Tripathi, Jhilam Jana, Jagannath Samanta, Aman Raj, Deep Ranjan, and Mayank Pratap Singh, \"Design and Evaluation of Neale Based Multi-bit Adjacent Error Correcting Codec for SRAM\", ICCDC2019, 2019, published in Lecture Notes in Electrical Engineering (LNEE), Springer Nature Singapore Pte Ltd).",
  "Sayan Tripathi, Jhilam Jana, Jagannath Samanta, Amandeep Anand, Chandrabhan Kumar, and Gautam Raj, \"FPGA and ASIC Implementation of SEC-DED-DAEC Codes for SRAM Application\", ICCDC2019, 2019, published in Lecture Notes in Electrical Engineering (LNEE), Springer Nature Singapore Pte Ltd).",
  "Jhilam Jana, Sayan Tripathi, Asim Kumar Jana and Malay Kumar Pandit, \"Design and Development of Electronics Pest Repellent Using PIR Sensor and 8051 Micro-controller\", ICITAM2019, 2019, published on proceedings as Edited Book of Springer Series \"Advances in Intelligent Systems and Computing\", Springer.",
];

export const resourcePerson = [
  "One month Summer Internship Program on \"VLSI Design and Microelectronics Technology\", organized by IC Design & Fabrication Centre, Dept. of ETCE, Jadavpur University, 2024.",
  "5 weeks Summer Internship Training Programme on \"Embedded Systems and IoT\", organized by IC Design & Fabrication Centre, Dept. of ETCE, Jadavpur University, July-August, 2024.",
  "One month Summer Internship Program on \"VLSI Design and Microelectronics Technology\", organized by IC Design & Fabrication Centre, Dept. of ETCE, Jadavpur University, 2023.",
  "5 weeks Summer Internship Training Programme on \"Embedded Systems and IoT\", organized by IC Design & Fabrication Centre, Dept. of ETCE, Jadavpur University, July-August, 2023.",
  "One-week short term course on \"Embedded System and IoT\", organized by IC Design & Fabrication Centre, Dept. of ETCE, Jadavpur University, January, 2023.",
];

export const extraCurricular = ["Completed CHITRA SAGAR (M. FINE) 7th Year from Surabharati Sangeet Parishad in the subject of Painting."];

export const metrics = [
  { label: "Journal Publications", value: journals.length.toString() },
  { label: "Conference Papers", value: conferences.length.toString() },
  { label: "Patents", value: patents.length.toString() },
  { label: "Research Grants", value: grants.length.toString() },
];
