// ✏️  All site content lives here. Edit this file to update the portfolio.

export const profile = {
  first: 'Gayatri',
  last: 'Parelkar',
  city: 'Mumbai',
  code: 'BOM',
  lede:
    'Computer engineering student and AI/ML intern from Mumbai. I write software, build things in 3D, and look up every single time a plane flies over.',
  rotating: ['software', 'dashboards', '3D worlds', 'AR experiences', 'data stories'],
  linkedin: 'https://linkedin.com/in/gayatriparelkar',
  github: 'https://github.com/gayatriparelkar',
  email: 'gayatriparelkar@gmail.com',
  resume: '', // e.g. './resume.pdf' after putting the file in /public
}

export const stats = [
  { value: '9.77', label: 'CGPA / 10' },
  { value: '05', label: 'projects landed' },
  { value: '01', label: 'internship flown' },
  { value: '∞', label: 'planes spotted' },
]

export const projects = [
  {
    flight: 'GAGA 101',
    time: 'APR 26',
    dest: 'AR JEWEL TRY-ON',
    title: 'AR Virtual Jewellery Try-On',
    gate: 'CV',
    status: 'LANDED',
    tags: ['Computer Vision', 'Face Tracking', '3D Rendering', 'Web'],
    blurb:
      'Built during my internship at Psitech: try on jewellery in real time through your camera.',
    points: [
      'Face tracking keeps 3D jewellery models anchored to the user as they move.',
      'Real-time 3D rendering inside an interactive web experience.',
      'Built for a professional client project during the internship.',
    ],
  },
  {
    flight: 'GAGA 202',
    time: 'MAY 25',
    dest: 'EDUTRACK',
    title: 'EduTrack',
    gate: 'PY',
    status: 'LANDED',
    badge: 'Copyright Registered',
    tags: ['Python', 'SQL', 'Data Visualization'],
    blurb:
      'Dashboards that look at student performance and wellbeing together to spot risk early.',
    points: [
      'Interactive dashboards and visualisations built with Python and SQL.',
      'Analyses attendance, assessment scores, daily habits and mental wellbeing (sample dataset).',
      'Surfaces early academic and wellness risk patterns through data.',
    ],
  },
  {
    flight: 'GAGA 303',
    time: 'MAR 25',
    dest: 'AERORUNWAY',
    title: 'AeroRunway Selector',
    gate: 'API',
    status: 'LANDED',
    tags: ['Python', 'OpenWeather API', 'Aviation'],
    blurb: 'Where my two worlds collide: picks the safest runway from live wind data.',
    points: [
      'Pulls real-time wind conditions from the OpenWeather API.',
      'Combines weather with airport runway datasets.',
      'Recommends the safest runway from wind direction and speed constraints.',
    ],
  },
  {
    flight: 'GAGA 404',
    time: 'OCT 25',
    dest: 'SOLAR SYSTEM 3D',
    title: '3D Solar System Animation',
    gate: '3D',
    status: 'LANDED',
    tags: ['Blender', 'Animation', '3D Modeling'],
    blurb: 'A scaled solar system animated in Blender, with real orbits and axial spin.',
    points: [
      'Keyframes, linear interpolation and cyclic modifiers for seamless loops.',
      'Scaled planetary models with realistic orbital motion.',
      'Axial rotation for every planet.',
    ],
  },
  {
    flight: 'GAGA 505',
    time: '2025',
    dest: 'YOLO TRY-ON',
    title: 'Virtual Try-On with YOLO',
    gate: 'ML',
    status: 'LANDED',
    tags: ['Python', 'YOLO', 'OpenCV', 'Deep Learning'],
    blurb: 'A custom-trained YOLO model that detects jewellery for virtual try-on.',
    points: [
      'Custom YOLO model detects and localises earrings, necklaces and rings.',
      'Works with uploaded photos or a live webcam feed.',
      'End-to-end pipeline, from training notebook to web app.',
    ],
  },
]

export const log = [
  {
    when: 'JUL 2023',
    tag: 'Takeoff',
    title: 'B.Tech in Computer Engineering',
    where: 'Ramrao Adik Institute of Technology, D. Y. Patil Deemed to be University',
    text: 'Started my degree in Navi Mumbai. Currently cruising at a 9.77/10 CGPA.',
  },
  {
    when: 'MAR 2025',
    tag: 'Climb',
    title: 'AeroRunway Selector',
    where: 'Personal project',
    text: 'The first time code and aviation met: live weather data picking the safest runway.',
  },
  {
    when: 'MAY 2025',
    tag: 'Climb',
    title: 'EduTrack, copyright registered',
    where: 'Personal project',
    text: 'Data dashboards for student performance and wellbeing.',
  },
  {
    when: 'OCT 2025',
    tag: 'Detour',
    title: 'Learned 3D in Blender',
    where: 'Self-taught',
    text: 'Animated a full solar system: orbits, axial spin and seamless loops.',
  },
  {
    when: 'APR – JUN 2026',
    tag: 'Cruise',
    title: 'AI/ML Engineer Intern',
    where: 'Psitech Consultancy Services, Navi Mumbai',
    text: 'Built an AR jewellery try-on with face tracking and real-time 3D, plus web development, deployment and testing across client projects.',
  },
  {
    when: 'NEXT',
    tag: 'Destination',
    title: 'To be announced',
    where: 'Maybe with you?',
    text: 'Open to internships and full-time roles in software and data. Boarding passes accepted.',
  },
]

export const skills = [
  { name: 'Python', cat: 'LANG' },
  { name: 'Java', cat: 'LANG' },
  { name: 'C', cat: 'LANG' },
  { name: 'HTML / CSS', cat: 'LANG' },
  { name: 'Pandas', cat: 'LIB' },
  { name: 'NumPy', cat: 'LIB' },
  { name: 'Matplotlib', cat: 'LIB' },
  { name: 'Seaborn', cat: 'LIB' },
  { name: 'Git', cat: 'TOOL' },
  { name: 'SQL', cat: 'TOOL' },
  { name: 'JIRA', cat: 'TOOL' },
  { name: 'Blender', cat: 'TOOL' },
  { name: 'Data Analysis', cat: 'DOM' },
  { name: 'Software Dev', cat: 'DOM' },
  { name: 'Data Viz', cat: 'DOM' },
  { name: '3D Modeling', cat: 'DOM' },
  { name: 'Computer Vision', cat: 'DOM' },
]

export const stamps = [
  // Same issuer = same shape and colour (NPTEL pair, cricket pair); the rest each stand alone.
  { top: 'CS50P', main: 'Python', bottom: 'Certified', shape: 'circle', color: 'accent' },
  { top: 'Samsung', main: 'Innovation Campus', bottom: 'AI Course', shape: 'rect', color: 'blue' },
  { top: 'NPTEL', main: 'Data Science', bottom: 'for Engineers', shape: 'circle', color: 'green' },
  { top: 'NPTEL', main: 'Soft Skills', bottom: 'Development', shape: 'circle', color: 'green' },
  { top: 'Copyright', main: 'EduTrack', bottom: 'Registered 2025', shape: 'oval', color: 'purple' },
  { top: 'Cricket · 2020', main: 'Player of the Series', bottom: 'IES Sports Center', shape: 'rect', color: 'ink' },
  { top: 'Cricket · 2020', main: 'Runner-Up', bottom: 'Intra-School', shape: 'rect', color: 'ink' },
]

export const offDuty = [
  'Plane spotting',
  'Researching commercial aircraft',
  'Reading air-accident investigations',
]
