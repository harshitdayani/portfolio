// The tools in the work section, oldest first. Every claim comes from the résumé.
export const STOPS = [
  { id: 'cab', color: '#ffc44d', when: 'Hippo Cabs, 2019', yr: '2019', tool: 'cab booking', q: 'Where is my cab?', a: 'I built the screens, live map and payments for a cab booking app. You see where your cab is, how far it has to go, and pay online.',
    uses: [['React', 'The screens you tap'], ['Google Maps', 'The live map and distance'], ['REST APIs', 'Sends you alerts'], ['Razorpay', 'Takes the payment']] },
  { id: 'class', color: '#eb6131', when: 'CoffeeBeans, 2020', yr: '2020', tool: 'online classroom', q: 'I missed class. Now what?', a: 'I built the video player that lets students watch recorded classes safely, and the screens schools use to manage teachers.',
    uses: [['Angular', 'The pages and the player'], ['REST APIs', 'Brings each recording to you']] },
  { id: 'panel', color: '#e6cfbf', when: 'Zemoso, 2022', yr: '2022', tool: 'measurements', q: 'What do these numbers mean?', a: 'I led a tool that turns long lists of readings into lines you can see, measure and compare.',
    uses: [['Angular', 'Draws the charts'], ['Node.js', 'Fetches the readings'], ['PostgreSQL', 'Stores the readings']] },
  { id: 'data', color: '#1b1511', when: 'MND, 2026', yr: '2026', tool: 'data usage', q: 'Does anyone still use this?', a: 'Companies store data for years. I built a tool that shows which parts are still used, so teams know what can wait.',
    uses: [['Angular', 'The page teams search'], ['Python', 'Checks what is used'], ['SQL', 'Asks the database'], ['Azure', 'Keeps it online']] },
  { id: 'release', color: '#eb6131', when: 'MND, 2026', yr: '2026', tool: 'release tracker', q: 'Did our update go out?', a: 'I built a tracker that shows every software update by month and by team, and flags the ones that had problems.',
    uses: [['Angular', 'The year on one page'], ['Node.js', 'Serves each update'], ['Azure DevOps', 'Reports what was released']] },
  { id: 'chat', color: '#ffc44d', when: 'My own project, in development', yr: 'Now', tool: 'AI assistant', q: 'Can I just ask?', a: 'I am building an assistant that reads the right documents first, then answers in plain words.',
    uses: [['Claude API', 'Understands and replies'], ['RAG', 'Finds the right page first'], ['MCP', 'Connects it to your files'], ['React', 'The chat you type in']] },
]
