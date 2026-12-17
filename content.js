/* ============================================================
   EDIT THIS FILE ONLY. It holds every word, link and photo.

   - Keep the backticks ` ` around your text. Apostrophes are fine.
   - Keep the comma at the end of each line.
   - Anything starting with TODO shows highlighted on the site.
     Replace it, or delete it to leave the spot empty.
   - Photos: put the file in the "photos" folder, then write its
     path, for example  photo: `photos/headshot.jpg`,
   ============================================================ */
window.SITE = {

  name:     `Riley Spellman`,
  role:     `Aspiring Event Planner and Marketing Professional`,
  intro:    `I am passionate about creating memorable experiences, from intimate celebrations to large-scale corporate and community events. You can count on me to bring creativity, attention to detail, and a hands-on approach to every stage of the planning process.`,

  /* Large photos: the homepage, and the wide one above Contact */
  hero: { photo: `photos/hero.jpg`, note: `Portrait in a red dress aboard a classic wooden boat` },
  wide: { photo: `photos/wide.jpg`, note: `Laughing through the hatch of a boat on the water` },

  about: {
    photo:      `photos/headshot.jpg`,
    photoNote:  `Professional portrait`,
    /* A line starting with ## becomes a small heading */
    paragraphs: [
      `Originally from West Des Moines, Iowa, I am majoring in Communication Studies at the University of Iowa, with a minor in Business Administration and a certificate in Event Management.`,
      `I have always loved bringing people together and have been drawn to the creativity, organization, and attention to detail that go into creating a memorable event.`,
      `## How I work`,
      `Two of my greatest strengths are leadership and adaptability. As the project team leader for the Green Bandana Project basketball tournament, I recognized the importance of understanding each team member's individual strengths and creating an environment where everyone felt comfortable taking initiative.`,
      `Through my experience in hospitality at 401 Oak, I have also learned how to think on my feet, anticipate guest needs, and adapt to unexpected situations.`,
      `## What's next`,
      `I am eager to explore all areas of the event management industry through internships, job shadowing, and hands-on opportunities. Whether it is assisting with behind-the-scenes planning or supporting day-of execution, I am excited to contribute wherever needed, learn from experienced professionals, and gain a deeper understanding of what makes an event succeed.`,
    ],
  },

  /* TO ADD AN EVENT: copy everything from { to }, including the comma,
     paste it below the last one, and change the words. */
  events: [
    {
      title:   `Green Bandana Project`,
      details: `Project team leader. Hawkeyes Support Hawkeyes: Men's Mental Health Basketball Tournament, University of Iowa`,
      story: [
        `Asking for help is hard, so we started with a game. This basketball tournament brought students together for an afternoon of play and put mental health resources within arm's reach.`,
        `The day supported the Green Bandana Project, a student-led University of Iowa program. Carrying a green bandana tells others that you are an ally who can point them toward support.`,
        `As project team leader, I coordinated client communication, sponsorship outreach, participant registration, tournament scheduling, and volunteer responsibilities.`,
        `Some students wanted to play but did not have a team. I created an individual registration option and grouped those participants into teams, so they could join in too.`,
        `We hosted a three-hour tournament across three courts, promoting men's mental health awareness and connecting participants with campus resources through Tippie Thrive.`,
      ],
      photos: [
        { photo: `photos/event-1.jpg`, note: `The event team beneath the tournament banner` },
        { photo: `photos/event-2.jpg`, note: `Wristbands, bandanas and resource cards for guests` },
        { photo: `photos/event-3.jpg`, note: `Welcoming players at the check-in table` },
        { photo: `photos/event-4.jpg`, note: `A close game on court` },
        { photo: `photos/event-5.jpg`, note: `Our referees, whistles at the ready` },
        { photo: `photos/event-6.jpg`, note: `Buttons, prizes and a thank-you to our donors` },
        { photo: `photos/event-7.jpg`, note: `The Hawkeyes Support Hawkeyes button` },
        { photo: `photos/event-8.jpg`, note: `Pizza, cookies and water, ready courtside` },
        { photo: `photos/event-9.jpg`, note: `Teams gathered on court` },
      ],
    },
  ],

  /* Newest first. Copy a { } block to add another job. */
  experience: [
    {
      title: `Host, Server & Event Assistant`,
      place: `401 Oak`,
      dates: `Spring 2026–Present`,
      text:  `Deliver personalized guest experiences, assist with event preparation and execution, and coordinate with staff to ensure efficient service in a fast-paced hospitality environment.`,
    },
    {
      title: `Project Team Leader`,
      place: `Green Bandana Project Tournament, University of Iowa`,
      dates: `August–November 2026`,
      text:  `Led a student team in planning and executing a campus basketball tournament promoting men's mental health awareness. Coordinated client communication, sponsorship outreach, participant registration, volunteer assignments, and event-day logistics.`,
    },
  ],

  contact: {
    line:     `I would love to hear about your next event.`,
    email:    `rileyespellman@gmail.com`,
    linkedin: `https://www.linkedin.com/in/riley-spellman-a1271b351`,
    instagram: `https://www.instagram.com/spellman.riley/`,
    resume:   ``,   /* Empty hides this row. To add one later: put resume.pdf beside index.html and write `resume.pdf` */
  },
};
