/* ============================================================
   BADGE KITS — one teaching kit for every badge on the 2027 calendar.
   This is the "battle book" part of the guidebook: pamphlet details, a
   timed session plan, and a slide deck for each badge.
   The page (Badge kits) and the PowerPoint decks in slides/ are both
   built from this file. After editing, run:
     node scripts/check-site.mjs      # minutes add up, ids exist
     node scripts/build-slides.mjs    # rebuild slides/*.pptx
   Fields:
     id        a data/badges.js id; also the deck name, slides/<id>.pptx
     by        'trulaske' or 'scouts' (Invention Scouts) — who teaches it
     subject   the subject group from the 2027 operating plan
     length    'half' (180 minutes) or 'full' (420, with a 60-minute lunch)
     spark     aim 2: the interest this class should light
     citizen   aim 1: the citizenship thread to pull through the class
     pamphlet  { url, printing, chapters: [[title, page], ...] }
               or { note } when Scouting America posts no pamphlet
     before    what Scouts should do or bring before class
     gather    materials
     plan      [minutes, title, what the counselor does, [slide bullets], kind]
               kind: 'talk' | 'do' (hands-on) | 'check' (one Scout at a time) | 'break'
               The counselor text becomes the speaker notes on the slide.
     after     what usually cannot be finished in class
     invent    how the badge feeds a Scout's invention
   REQUIREMENTS ARE NOT COPIED HERE. The 2026 pamphlets no longer print
   them either: scouting.org and Scoutbook hold the only current text. A
   plan covers the pamphlet's topics; the counselor matches it to the
   requirements during prep week.
   Sources: Scouting America pamphlets (filestore.scouting.org), read
   December 2026; for AI, the two counselor documents linked in its kit.
   ============================================================ */

const KITS = [
  /* ---------- Business ---------- */
  { id: 'entrepreneurship', by: 'trulaske', subject: 'Business', length: 'half',
    spark: 'A business is a problem you solve for other people, again and again.',
    citizen: 'Entrepreneurs create jobs and answer needs in their own towns. Honest dealing is part of the plan, not an extra.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Entrepreneurship.pdf', printing: '2026', chapters: [['What Do Entrepreneurs Do?', 11], ['Entrepreneurial Opportunities', 33], ['Generating and Evaluating Ideas', 41], ['Getting Down to Business: The Plan', 49], ['Business Basics', 57], ['Moving Ahead to Start Your Business', 79]] },
    before: ['Bring three problems you have noticed at home, school, or camp', 'Bring your Inventor\'s Notebook if you have one', 'With a parent, line up a business owner you could interview'],
    gather: ['Sticky notes and markers', 'One-page business plan sheet for each Scout', 'Calculators', 'A local founder for a short visit, if you can get one'],
    plan: [
      [15, 'What does an entrepreneur do?', 'Ask each Scout to name a business they like and the problem it solves. Collect traits on the board. Keep it moving: every Scout speaks once.', ['Spots a problem', 'Offers a product or service that fixes it', 'Takes a risk to make it happen', 'Name one you know. What problem do they solve?'], 'talk'],
      [30, 'Find a problem worth solving', 'Two minutes of silent writing, one idea per sticky note. Group them, then dot-vote. Each Scout leaves with one idea of their own.', ['Write one idea per note, no judging yet', 'Group the ones that match', 'Vote: who has this problem, and how often?', 'Pick the one you want to work on'], 'do'],
      [25, 'Is it a good idea?', 'Teach feasibility with one worked example, then let pairs test each other\'s idea.', ['Who would buy it?', 'What do they use today?', 'Can you make it with what you have?', 'What could go wrong, and who could be hurt?'], 'talk'],
      [10, 'Break', 'Check in quietly with any Scout who has not settled on an idea.', [], 'break'],
      [45, 'Build your one-page plan', 'Scouts draft their own plan. Circulate: ask questions, do not write for them.', ['The product or service', 'The customer', 'The price, and why', 'What it costs to start', 'How people will hear about it'], 'do'],
      [20, 'Do the numbers work?', 'Work one example on the board: a $12 item that costs $5 to make, with $70 of start-up costs, breaks even at 10 sales. Scouts then run their own.', ['Price minus cost to make = profit on each one', 'Start-up cost ÷ profit on each one = sales to break even', '$12 price, $5 cost, $70 to start: 10 sales'], 'do'],
      [30, 'Show your counselor', 'Meet each Scout individually while the rest finish or practice a 60-second pitch in pairs.', ['Walk your counselor through your plan', 'While you wait: practice a 60-second pitch', 'Write down what you still need to finish'], 'check'],
      [5, 'What is left to finish', 'Hand back partials with the open items written down and a way to reach the counselor.', ['Interview a business owner if you have not', 'Finish the parts of the plan still blank', 'A partial is normal. It stays good until you turn 18'], 'talk']
    ],
    after: ['The interview with an entrepreneur', 'A complete written business plan'],
    invent: 'The plan becomes the business case for the invention in your notebook.' },

  { id: 'salesmanship', by: 'trulaske', subject: 'Business', length: 'half',
    spark: 'Selling is listening first. It is useful far beyond a store.',
    citizen: 'A fair sale helps both sides. Trust is what brings a customer back.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Salesmanship.pdf', printing: '2025', chapters: [['What Salespeople Do', 7], ['Research a Product', 11], ['Build a Solid Relationship With Customers', 15], ['Develop a Top-Notch Sales Plan', 21], ['Deliver a Winning Sales Presentation', 25], ['Time to Sell', 29], ['Interview a Professional', 38]] },
    before: ['Pick something real to sell: a troop fundraiser, a service, or your own product', 'Bring the item or a photo of it', 'With a parent, think of a salesperson you could interview'],
    gather: ['A few everyday items to practice selling', 'Sales plan sheet for each Scout', 'Timer'],
    plan: [
      [15, 'What does a salesperson do?', 'Ask for the best and worst sales experience each Scout remembers. Pull the lesson out: listening and honesty.', ['Knows the product', 'Listens to the customer', 'Solves the customer\'s problem', 'Keeps promises after the sale'], 'talk'],
      [25, 'Know your product', 'Each Scout researches the item they brought. Push them from features to benefits.', ['Feature: what it has', 'Benefit: what it does for the customer', 'What else could they buy instead?', 'What questions will people ask?'], 'do'],
      [25, 'Ask before you tell', 'Model one bad pitch and one good one with a mentor. Then pairs practice asking three questions before saying anything about the product.', ['What are you using now?', 'What bugs you about it?', 'What would make it better?', 'Then, and only then, show your product'], 'do'],
      [10, 'Break', 'Set up pitch stations.', [], 'break'],
      [30, 'Write your sales plan', 'Each Scout writes their own plan.', ['Who is the customer?', 'Where and when will you reach them?', 'What will you say first?', 'What will you say to "no thanks"?'], 'do'],
      [35, 'Practice the presentation', 'Rotate in threes: seller, customer, observer. Give each seller one strength and one fix.', ['Greet · Ask · Show · Handle questions · Ask for the sale', 'Three roles: seller, customer, observer', 'Swap until everyone has sold'], 'do'],
      [30, 'Show your counselor', 'Each Scout gives the presentation to a counselor. Others refine their plan.', ['Give your presentation to your counselor', 'While you wait: tighten your opening line', 'Plan your interview questions'], 'check'],
      [10, 'What is left to finish', 'Real selling happens after class. Set a date for each Scout to report back.', ['Make real sales, with a parent\'s okay', 'Interview a salesperson', 'Never sell door to door alone'], 'talk']
    ],
    after: ['Actually selling a product or service', 'The interview with a salesperson'],
    invent: 'Practice on the invention in your notebook. Your first ten customers start here.' },

  { id: 'american-business', by: 'trulaske', subject: 'Business', length: 'half',
    spark: 'Every shop, app, and farm you know runs on the same few ideas.',
    citizen: 'Free enterprise comes with rules and responsibilities: to workers, customers, and the community.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/American%20Business.pdf', printing: '2026', chapters: [['History of Business', 9], ['Components of Business', 20], ['Labor Unions', 24], ['How Businesses Are Organized', 29], ['Important Factors of Business', 33], ['Credit and Banking', 50], ['Money and Inflation', 55], ['Insurance', 61]] },
    before: ['Pick a company you use and find out what it sells and who owns it', 'Read one business news story with a parent and bring it'],
    gather: ['A recent business news page', 'Play money or tokens', 'Cards naming business types', 'Two or three company examples from mid-Missouri'],
    plan: [
      [20, 'How American business grew', 'Tell it as a story of problems and inventions, not dates. Ask what changed people\'s work each time.', ['Farms and workshops', 'Factories and railroads', 'Assembly lines and brands', 'Computers and the internet', 'What is changing work right now?'], 'talk'],
      [25, 'Four ways to own a business', 'Give each group a business type and a small story problem: who gets the profit, who pays if it goes wrong?', ['Sole proprietorship: one owner', 'Partnership: shared owners', 'Corporation: owned by shareholders', 'LLC: limits what an owner can lose'], 'do'],
      [25, 'What every business needs', 'Use one local company as the running example.', ['Something to sell', 'Money to start and to run', 'People, and fair treatment for them', 'Customers who know it exists', 'Insurance for when things go wrong'], 'talk'],
      [10, 'Break', 'Lay out the market game.', [], 'break'],
      [35, 'Run the market', 'Teams start with the same tokens. Each round, draw a card: a loan, a price rise, a slow season, a broken machine. Stop after each round and name the idea.', ['Each team runs one small business', 'Every round brings a surprise card', 'Decide: borrow, raise prices, cut costs, or wait', 'What made the winners win?'], 'do'],
      [20, 'Workers, unions, and the law', 'Present both sides fairly. Scouts should be able to explain each view.', ['Why workers organize', 'What employers and unions bargain over', 'How safety and wage laws came about'], 'talk'],
      [35, 'Show your counselor', 'Each Scout discusses their company and news story one to one with a counselor, in view of the group.', ['Explain your company: what, who, how it is owned', 'Explain your news story in your own words', 'While you wait: compare notes on two companies'], 'check'],
      [10, 'What is left to finish', 'Write open items on each partial.', ['Check the official requirements for anything you have not covered', 'A visit or a small business project may still be ahead'], 'talk']
    ],
    after: ['Any visit, news tracking, or small-business project the current requirements ask for'],
    invent: 'Decide what kind of business would make and sell your invention.' },

  { id: 'personal-management', by: 'trulaske', subject: 'Business', length: 'half',
    spark: 'A plan for your money and your time buys you freedom.',
    citizen: 'Paying what you owe, saving, and giving are how a household and a community hold together.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Personal%20Management.pdf', printing: '2026', chapters: [['Being a Smart Shopper', 8], ['Preparing a Personal Budget', 16], ['Using Deposit Accounts', 23], ['Saving Versus Investing', 27], ['Borrowing Money', 36], ['Planning Your Time', 41], ['Thinking About Your Future', 50]] },
    before: ['Start your budget at least 13 weeks before class. The pamphlet asks for income and expenses for 13 consecutive weeks. For the Dec 4 class, that means starting by Sep 4', 'Talk with your family about a major purchase and how you would save for it', 'Keep a seven-day to-do list and schedule, and note what worked'],
    gather: ['Budget and time-planning sheets', 'Calculators', 'Ads for the same product from three stores'],
    plan: [
      [20, 'Where did 13 weeks of money go?', 'Scouts look only at their own log. Nobody has to share an amount. Ask for surprises.', ['What surprised you?', 'Fixed expenses: the same each time', 'Flexible expenses: you decide', 'Pay yourself first'], 'talk'],
      [25, 'Shop like you mean it', 'Pairs compare the same item from three stores, then write a savings plan for their family\'s major purchase.', ['What does it need to do?', 'Compare price, quality, and warranty', 'How long to save for it?', 'What would you give up?'], 'do'],
      [25, 'Saving and investing', 'Show simple versus compound interest with one worked example. Give no advice on specific investments.', ['Saving: safe, slower growth', 'Investing: more risk, more possible growth', 'Compound interest: earning on what you earned', '$100 at 5% a year is $162.89 after 10 years'], 'talk'],
      [10, 'Break', 'Quietly check who has a complete 13-week log.', [], 'break'],
      [20, 'Borrowing', 'Work the cost of a loan or a carried card balance together.', ['Interest is the price of using someone else\'s money', 'A credit card is a loan', 'Your record follows you', 'Ask: what will this really cost?'], 'talk'],
      [25, 'Plan a week, then a project', 'Scouts rank a to-do list, put it on a schedule, then break one goal into steps. An invention or Eagle project works well.', ['List it', 'Rank it', 'Schedule it', 'Check what worked, then adjust'], 'do'],
      [45, 'Show your counselor', 'Budgets are private. Sit where others can see you but not hear, and review each log and time plan one Scout at a time.', ['Bring your 13-week budget and your seven-day plan', 'Talk through what you would change', 'While you wait: write your project timeline'], 'check'],
      [10, 'What is left to finish', 'A Scout with an incomplete log leaves with a partial and an end date.', ['Not at 13 weeks yet? Set the finish date now', 'Your counselor signs the rest when the log is complete'], 'talk']
    ],
    after: ['The 13-week budget, if it was not started in time', 'Carrying out the time plan and reviewing it'],
    invent: 'Budget your materials and plan your build weeks with the same two sheets.' },

  /* ---------- Technology ---------- */
  { id: 'artificial-intelligence', by: 'trulaske', subject: 'Technology', length: 'half',
    spark: 'You can understand this technology, question it, and put it to work.',
    citizen: 'AI affects privacy, fairness, and trust. Citizens have to judge when to use it and when not to.',
    pamphlet: { note: 'There is no pamphlet for this badge, by design. Scouting America built it around the Scoutly chatbot and gives counselors two documents, with game scenarios and the requirement outline.',
      links: [['Note to Counselor, with game scenarios', 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Note-to-Counselor-Artificial-Intelligence-(AI)-Merit-Badge.pdf'], ['Digital resources for AI counselors', 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Digital-Resources-for-Artificial-Intelligence-Merit-Badge-Counselors.pdf']] },
    before: ['List places you already meet AI and automation: at home, at school, and at work', 'Look up five milestones in the history of AI, and five for automation', 'Get a parent\'s okay for any AI tool you will use, and check its age rule'],
    gather: ['The Note to Counselor, printed for the two games', 'One counselor-run laptop and projector', 'Term cards', 'Paper for timelines'],
    plan: [
      [25, 'The words you need', 'Deal out term cards. Each Scout explains one in their own words and gives an example. Cover the full list in the counselor resource sheet.', ['Automation follows fixed rules', 'AI finds patterns in data', 'Machine learning improves from examples', 'Narrow AI does one job. General AI does not exist yet', 'Trigger → task → workflow'], 'talk'],
      [25, 'AI or Not?', 'Play ten rounds from the Note to Counselor. Scouts vote, then defend the vote. Every Scout must take part in the discussion.', ['Basic calculator?', 'A chess program that learns from past games?', 'A traffic light on a timer?', 'A music app that learns your taste?', 'Vote, then say why'], 'do'],
      [20, 'AI and automation around us', 'Build two wall timelines from the milestones Scouts brought. Then share examples from home, school, and work.', ['Two timelines: AI and automation', 'Everyday life · Workplace · School', 'Why do we automate? Less repetition, fewer errors'], 'do'],
      [10, 'Break', 'Set up the ethics scenarios.', [], 'break'],
      [30, 'What would you do?', 'Play five rounds of the ethics scenarios. Tie each to a point of the Scout Law. Then every Scout writes three rules of their own for using AI.', ['Who could be treated unfairly?', 'Whose private information is used?', 'Who checks the machine?', 'Now write your own rules for using AI'], 'do'],
      [15, 'Deepfakes', 'Keep it calm and practical. Make sure every Scout knows which adult they would tell.', ['A fake image, video, or voice made to look real', 'It can hurt a real person', 'Don\'t share it. Save the evidence', 'Tell a parent or another adult you trust'], 'talk'],
      [25, 'Ask better questions', 'Run one weak prompt and one strong prompt on the counselor\'s laptop. Scouts write three clear prompts for a school task. No personal details go into any tool.', ['Say who it is for', 'Say what you want, and how long', 'Give an example', 'Ask it to explain its steps', 'Check the answer. It can be wrong'], 'do'],
      [25, 'Show your counselor', 'Discuss each Scout\'s own rules, prompts, and project idea. Projects need counselor approval before they start.', ['Explain your rules and one prompt', 'Pitch your project or lesson idea for approval', 'While you wait: look into one AI career'], 'check'],
      [5, 'What is left to finish', 'Most Scouts leave with a partial. The project is the interesting part.', ['An AI project, or teach a short AI lesson', 'Explore one career, or interview someone who does it'], 'talk']
    ],
    after: ['The approved AI project, or the lesson taught to other Scouts', 'Career research or an interview'],
    invent: 'Use AI to search for what already exists and to quiz you on your design. Never let it do your notebook.' },

  { id: 'digital-technology', by: 'trulaske', subject: 'Technology', length: 'half',
    spark: 'The device in your pocket is built from ideas simple enough to act out.',
    citizen: 'Respect other people\'s work online, guard your privacy, and recycle what you replace.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Digital%20Technology.pdf', printing: '2026', chapters: [['History of Digital Devices', 15], ['Performance of Digital Devices', 29], ['Understanding Data and Files', 35], ['Computer Software', 45], ['The Internet and the World Wide Web', 53], ['Recycling E-Waste', 71], ['Intellectual Property', 75]] },
    before: ['Complete any online-safety training the current requirements ask for, with a parent', 'Look up how a parent\'s or grandparent\'s first computer or phone compares with yours', 'Bring a laptop if you have one'],
    gather: ['An old computer or phone to open up, with its battery removed', 'Binary cards (16, 8, 4, 2, 1)', 'Shared laptops with a document, spreadsheet, and slide tool'],
    plan: [
      [20, 'From room-size to pocket-size', 'Line up device cards in order as a group. Ask what each step made possible.', ['Room-size computers', 'Personal computers', 'The internet at home', 'Smartphones', 'What comes next?'], 'talk'],
      [25, 'Count like a computer', 'Five Scouts hold the binary cards and flip up or down to make numbers. Rotate until everyone has made one.', ['Every card is on (1) or off (0)', '16 · 8 · 4 · 2 · 1', '10011 is 16 + 2 + 1 = 19', 'Now make your age'], 'do'],
      [20, 'Inside the box', 'Pass parts around. Do not open batteries or power supplies.', ['Processor: does the work', 'Memory: what it is working on now', 'Storage: what it keeps', 'Screen, sensors, and ports: in and out'], 'talk'],
      [10, 'Break', 'Boot up laptops.', [], 'break'],
      [40, 'Make something useful', 'Each Scout makes their own files. Troop campout budget, gear list, or invention flyer all work.', ['A spreadsheet that adds up a campout budget', 'A document or flyer with an image', 'A short slide show', 'Save it in a format others can open'], 'do'],
      [20, 'Files, networks, and the web', 'Send a "message" across the room in numbered packets passed by different routes, then rebuild it.', ['Files have formats: text, image, sound, video', 'Data travels in small packets', 'The web runs on top of the internet'], 'do'],
      [15, 'Whose work is it?', 'Use examples Scouts know: songs, game clips, logos.', ['Copyright: creative work', 'Patent: inventions', 'Trademark: names and logos', 'Ask, credit, or make your own', 'Old devices go to e-waste, never the trash'], 'talk'],
      [25, 'Show your counselor', 'Each Scout demonstrates their own files.', ['Show the files you made', 'Explain one part and one format', 'While you wait: plan where your old devices could go'], 'check'],
      [5, 'What is left to finish', 'Write open items on the partial.', ['E-waste or career work, if you have not done it', 'Check the official list with your counselor'], 'talk']
    ],
    after: ['Any e-waste, visit, or career requirement', 'Digital projects not finished in class'],
    invent: 'Make the spreadsheet your parts list and the flyer your product page.' },

  { id: 'cybersecurity', by: 'trulaske', subject: 'Technology', length: 'half',
    spark: 'Defenders think like puzzle solvers. You can start tonight with your own accounts.',
    citizen: 'The Scout Law applies online: you are trusted with other people\'s information.',
    pamphlet: { note: 'We found no pamphlet for this badge on Scouting America\'s file server in December 2026. This plan follows the topics on the official badge page. Check it closely against the current requirements during prep week.', links: [] },
    before: ['With a parent\'s permission, watch the Personal Safety Awareness "Digital Safety" video', 'List the devices in your home that connect to the internet', 'Do not bring passwords to class, ever'],
    gather: ['Printed sample emails, real and fake', 'Cipher wheels, or paper and brads to make them', 'Counselor laptop'],
    plan: [
      [20, 'The Scout Law online', 'Use short stories: a friend\'s unlocked phone, a password on a sticky note. Ask what a Scout would do and why.', ['You find a phone unlocked. What do you do?', 'You see a password on a sticky note', 'Knowing how is not the same as being allowed', 'Get permission first. Always'], 'talk'],
      [25, 'What are we protecting?', 'Draw a home network. Scouts mark what someone could want from each device.', ['Keep it private', 'Keep it accurate', 'Keep it working', 'Phones, cars, doorbells, hospitals: all connected'], 'do'],
      [25, 'How attacks work', 'Explain ideas, not techniques. Teach no attack steps.', ['Vulnerability: a weak spot', 'Threat: someone or something that could use it', 'Exploit: the way it gets used', 'Malware, phishing, and risky public Wi-Fi'], 'talk'],
      [10, 'Break', 'Put sample emails around the room.', [], 'break'],
      [25, 'Spot the phish', 'Teams sort the printed emails and mark each clue. No live links.', ['Who really sent it?', 'Is it rushing you?', 'Where does the link go?', 'Not sure? Ask the person another way'], 'do'],
      [20, 'Lock it down', 'Demonstrate on the counselor\'s laptop. Scouts write a plan for home, with no real passwords.', ['Install updates', 'Long passwords, a different one for each account', 'Use a password manager', 'Turn on two-step sign-in', 'Make backups'], 'do'],
      [25, 'Secret messages', 'Make a cipher wheel, trade messages, then crack one. Close with where encryption works for them every day.', ['Shift each letter by a secret number', 'Trade messages. Can you break one?', 'Your bank and your chats use much stronger codes', 'Look for https in the address bar'], 'do'],
      [25, 'Show your counselor', 'Each Scout explains their home security plan.', ['Explain your home security plan', 'Tell your counselor one attack and its defense', 'While you wait: look into a cyber career'], 'check'],
      [5, 'What is left to finish', 'Home tasks need a parent.', ['Do the update, scan, and sign-in steps at home with a parent', 'Finish your presentation or career work'], 'talk']
    ],
    after: ['Steps done on a home device with a parent', 'A presentation or career requirement'],
    invent: 'If your invention connects to anything, write down how you would keep its users safe.' },

  { id: 'programming', by: 'trulaske', subject: 'Technology', length: 'half',
    spark: 'You can tell a machine what to do, and fix it when it gets it wrong.',
    citizen: 'Code affects people. Credit the work you build on, and make things others can trust.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Programming.pdf', printing: '2025', chapters: [['The History of Programming Languages', 13], ['What Is Programming?', 25], ['Where Is Programming Used?', 33], ['Intellectual Property', 79], ['Safety', 87], ['Programming Terms', 90]] },
    before: ['Browse scoutlife.org/programming with a parent and pick a project that looks fun', 'Bring a laptop if you have one, with any accounts set up by a parent'],
    gather: ['Laptops, one per Scout or pair', 'Starter projects tested in at least two languages', 'Bread, a dull knife, and jam for the robot game (ask about allergies)'],
    plan: [
      [15, 'Program the counselor', 'Follow Scouts\' sandwich instructions exactly as given. Let it go wrong. Then define input, decision, output.', ['Tell me how to make a jam sandwich', 'I will do exactly what you say', 'Input → decisions → output'], 'do'],
      [15, 'Where code came from', 'Keep it brief. Compare the same small program in two languages.', ['Punch cards', 'Early languages for science and business', 'Languages for the web, games, and data', 'Different tools for different jobs'], 'talk'],
      [40, 'Program one', 'The pamphlet says projects should be fun and simple. Each Scout runs, changes, and debugs their own copy.', ['Run the starter program', 'Change one thing. What happened?', 'Add a decision: if this, then that', 'Break it on purpose, then fix it'], 'do'],
      [10, 'Break', 'Load the second language.', [], 'break'],
      [40, 'Program two, new language', 'Use a different language and a different use, such as a web page or a spreadsheet script.', ['A different language for a different job', 'What looks the same?', 'What is easier here?', 'Make one change that is yours'], 'do'],
      [15, 'Whose code is it?', 'The pamphlet allows chatbot-written code only if the Scout can change it, debug it, demonstrate it, and explain it.', ['Copyright, patent, trademark, trade secret', 'Open source: read the license', 'Used AI to help? You must be able to explain every line', 'Rest your eyes, sit well, take breaks'], 'talk'],
      [35, 'Show your counselor', 'Each Scout demonstrates and explains their own programs. Ask them to make one live change.', ['Run your program', 'Explain how it works', 'Make a change while your counselor watches'], 'check'],
      [10, 'What is left to finish', 'Point Scouts to a third project they can finish at home.', ['One more program, in another language and field', 'Keep your files', 'Career or online-safety items still open'], 'talk']
    ],
    after: ['Any further program in another language or industry'],
    invent: 'Add a sensor, an app, or a calculator to the invention in your notebook.' },

  /* ---------- Inventing and design ---------- */
  { id: 'inventing', by: 'trulaske', subject: 'Inventing and design', length: 'full', deckTitle: 'Inventing with Eagle project planning',
    spark: 'An invention is an idea that solves a problem. You already have the problem.',
    citizen: 'The best inventions help people. An Eagle project puts that skill to work for a community.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Inventing.pdf', printing: '2026', chapters: [['History of Inventing', 13], ['Impact of Inventing on Humankind', 19], ['Inventors in the Community', 25], ['Intellectual Property, Patents, and Trademarks', 37], ['The Inventing Process', 57], ['Building the Prototype', 71], ['Community Resources for Inventors', 79]] },
    before: ['Keep a problem list for two weeks', 'Open an Inventor\'s Notebook and bring it', 'With a parent, talk to two people who have one of your problems', 'Life Scouts: bring the names of two groups you might help'],
    gather: ['Cardboard, tape, string, clay, and craft sticks', 'Safety glasses and scissors', 'Three everyday items to study', 'Paper notebooks for Scouts without one', 'The current Eagle Scout Service Project Workbook'],
    plan: [
      [20, 'What counts as an invention?', 'Share one local story. Stress small and useful. No robotics needed.', ['An idea that solves a problem', 'New, or a better version of something', 'Small counts', 'Which invention could you not camp without?'], 'talk'],
      [30, 'Take it apart', 'Teams study an everyday item: what problem, who for, how would you improve it?', ['What problem does it solve?', 'Who is it for?', 'What is annoying about it?', 'How would you make it better?'], 'do'],
      [40, 'Pick your problem', 'Scouts choose from their lists and write one sentence. Pairs interview each other about it.', ['Who has the problem?', 'What do they do now?', 'Why does that not work?', '"[Who] has trouble [doing what] because [why]."'], 'do'],
      [10, 'Break', 'Look over problem sentences.', [], 'break'],
      [20, 'Protect the idea', 'Give the basics, no legal advice. In the U.S. there is one year from first public showing to file for a patent.', ['Patent: how it works or looks', 'Trademark: name and logo', 'Copyright: writing and art', 'A dated notebook helps, but it is not protection', 'Talk to a parent before you show it publicly'], 'talk'],
      [60, 'Sketch, then get approval', 'Each Scout sketches three ideas and picks one. A counselor must approve the design before the Scout builds the real prototype.', ['Draw three different fixes', 'Pick one. Label the parts and materials', 'How will you test it?', 'Show your counselor before you build'], 'do'],
      [60, 'Lunch', 'Keep two registered leaders with the group.', [], 'break'],
      [70, 'Build a working model', 'Safety briefing first. Cardboard and tape only, unless a trained adult is running a tool station.', ['Safety glasses on, buddy next to you', 'Build the part that matters most first', 'Ugly is fine', 'Try it, change it, write down why'], 'do'],
      [60, 'Plan an Eagle project with it', 'An invention can be part of an Eagle project when it helps a school, a religious institution, or the community. It cannot be for Scouting America, and the proposal must be approved before work begins. Younger Scouts can plan a patrol service project.', ['Who in your community has this problem?', 'It must help a group other than Scouting', 'You lead others to do it', 'The proposal must be approved before you start', 'Write: who, what, why, and who can help'], 'do'],
      [40, 'Show your counselor', 'Talk with each Scout about their notebook, model, and next step. Record what is complete.', ['Show your notebook and model', 'What worked? What will you change?', 'While you wait: swap models and test'], 'check'],
      [10, 'What is left to finish', 'Set a check-in date. Most Scouts still have a prototype to build and test.', ['Build and test the real prototype', 'Keep dating your notebook', 'Life Scouts: take your outline to your unit leader'], 'talk']
    ],
    after: ['The approved working prototype, tested by users', 'For Life Scouts, the official proposal in the service project workbook'],
    invent: 'This is the center of the pathway. Everything you made earlier feeds it.' },

  { id: 'model-design', by: 'trulaske', subject: 'Inventing and design', length: 'half',
    spark: 'You can hold a building, a machine, or an idea in your hand before it exists.',
    citizen: 'Models help a community see and discuss what it might build.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Model%20Design.pdf', printing: '2024', chapters: [['The Art of Modelmaking', 7], ['Safe Use and Care of Hand Tools', 11], ['Scale', 18], ['Materials and Finishes', 25], ['Architectural Models', 29], ['Structural Models', 35], ['Mechanical Models', 46], ['Industrial Models', 53]] },
    before: ['Measure your bedroom, or a small object you would like to model', 'Think about which kind of model you want to build'],
    gather: ['Architect\'s scales or rulers', 'Foam board, card, balsa, and glue', 'Safety glasses, cutting mats, and hand tools', 'A finished model to show'],
    plan: [
      [15, 'Why build a model?', 'Pass the finished model around.', ['To see it before you build it', 'To test how it works', 'To sell the idea', 'Architects, engineers, and filmmakers all do it'], 'talk'],
      [25, 'Tool safety', 'Demonstrate each tool. Each Scout shows safe use before using it alone.', ['Safety glasses on', 'Clamp the work', 'Cut away from yourself', 'Sharp tools stay on the mat', 'Show me before you start'], 'do'],
      [25, 'Think in scale', 'Work the example, then each Scout converts three real measurements.', ['Scale: how small the model is', '1/4 inch = 1 foot means 1:48', 'A 12-foot wall becomes 3 inches', 'Now convert your own'], 'do'],
      [10, 'Break', 'Set out materials.', [], 'break'],
      [30, 'Draw before you build', 'Each Scout picks a model type and makes a scaled sketch with a materials list. The counselor approves it before the build.', ['Architectural: a building', 'Structural: how it is framed', 'Process: a system, such as plumbing', 'Mechanical: something that moves', 'Industrial: a product or vehicle'], 'do'],
      [40, 'Start building', 'Aim for one finished corner or part, not the whole model.', ['Measure twice, cut once', 'Dry-fit before you glue', 'Finish one part well'], 'do'],
      [25, 'Show your counselor', 'Check each drawing, scale math, and tool safety.', ['Show your drawing and your scale math', 'Explain your materials', 'Get approval for the rest of the build'], 'check'],
      [10, 'What is left to finish', 'Most models are finished at home. Set a date to see them.', ['Finish your model at home', 'Bring it back to your counselor', 'Scales changed in recent requirement updates. Check yours'], 'talk']
    ],
    after: ['The finished model', 'Any special-effects or prop model the requirements include'],
    invent: 'Build a scale model of your invention, then use what you learn at the Sep 4 class.' },

  /* ---------- Communication ---------- */
  { id: 'communication', by: 'trulaske', subject: 'Communication', length: 'full',
    spark: 'People remember a good story. You can learn to tell one.',
    citizen: 'Listening well, speaking honestly, and following a public meeting are citizenship skills.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Communication.pdf', printing: '2026', chapters: [['Communication: A Key to Opening Doors', 5], ['Good Listener, Good Leader', 13], ['The Five-Minute Speech', 25], ['Teaching Skills and Using Teaching Aids', 35], ['Active Communication and the Digital Revolution', 39], ['Planning a Program', 55]] },
    before: ['Keep a communication log for one day', 'Keep a journal of your listening for a few days', 'With a parent\'s and counselor\'s okay, attend a public meeting and take notes', 'Think of someone to interview, and something you could teach'],
    gather: ['Timer', 'Paper and art supplies for self-introductions', 'Speech outline sheets', 'A lectern or a marked speaking spot'],
    plan: [
      [25, 'How do you communicate?', 'Scouts compare logs in pairs, then list every method they can and when each one fits.', ['What did your log show?', 'Which method for good news? Bad news? An emergency?', 'When is a text the wrong choice?'], 'talk'],
      [30, 'Lead a discussion', 'Small groups. Each Scout leads for a few minutes on a topic they choose. The leader guides and does not take over.', ['Set the topic and the rules', 'Give everyone a turn', 'Keep it on track', 'Sum it up'], 'do'],
      [35, 'Introduce yourself, creatively', 'Collage, drawing, short story, or skit. Each Scout presents.', ['Choose your way: draw, write, act, build', 'What should people know about you?', 'Share it with the group'], 'do'],
      [10, 'Break', 'Collect public-meeting notes to review.', [], 'break'],
      [35, 'Make a sales pitch', 'Use an invention, a troop activity, or a service. Each Scout pitches to the group.', ['Get their attention', 'Show the problem', 'Show your answer', 'Ask for what you want'], 'do'],
      [45, 'Write a five-minute speech', 'Teach the outline, then give quiet writing time.', ['Opening: hook them', 'Three main points', 'A story for each point', 'Close: what should they remember?'], 'do'],
      [60, 'Lunch', 'Speeches begin right after lunch. Post the order.', [], 'break'],
      [75, 'Give the speech', 'Run two rooms if you have more than eight Scouts, with two adults in each. Give one strength and one tip after every speech.', ['Feet still, eyes up', 'Slow down', 'Audience: listen for one thing you liked'], 'do'],
      [30, 'Interview a partner', 'Pairs prepare questions, interview, and introduce each other. Practice for the real interview.', ['Ask open questions', 'Listen, then follow up', 'Introduce them to the group'], 'do'],
      [65, 'Show your counselor', 'Review logs, meeting notes, and teaching plans one Scout at a time.', ['Bring your log, journal, and meeting notes', 'Explain your teaching plan', 'While you wait: draft a program for a court of honor'], 'check'],
      [10, 'What is left to finish', 'Several parts have to happen in the real world.', ['Attend a public meeting, if you have not', 'Teach your skill', 'Be master of ceremonies at a troop program'], 'talk']
    ],
    after: ['Attending a public meeting', 'Teaching a skill', 'Planning and hosting a court of honor, campfire, or interfaith service'],
    invent: 'Pitch your invention. The five-minute speech can tell its story.' },

  /* ---------- Citizenship ---------- */
  { id: 'citizenship-nation', by: 'scouts', subject: 'Citizenship', length: 'half',
    spark: 'The people who wrote the Constitution were inventing something.',
    citizen: 'This class is the aim itself: rights, duties, and taking part.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Citizenship%20in%20the%20Nation.pdf', printing: '2026', chapters: [['What the Fighting Was All About', 7], ['The Foundation of American Democracy', 11], ['Branches of Government', 25], ['Parties, Splinters, and Special Interests', 33], ['National Issues', 39], ['National Treasures and Other Government Structures', 43]] },
    before: ['Follow the national news for several days, by broadcast or newspaper, and keep notes', 'With your family, visit a national landmark or federal building if you can', 'Find out who represents you in the U.S. House and Senate'],
    gather: ['Pocket copies of the Constitution and Declaration', 'Branch-of-government cards', 'Paper and envelopes'],
    plan: [
      [20, 'Rights and duties', 'Ask for one right and one duty from each Scout.', ['Name a right you used this week', 'Name a duty that goes with it', 'What makes someone a good citizen?'], 'talk'],
      [35, 'The founding documents', 'Groups each take one document and teach it back in plain words.', ['Declaration of Independence: why we separated', 'Constitution: how the government works', 'Bill of Rights: what it may not do', 'Amendments: how we change it'], 'do'],
      [30, 'Three branches at work', 'Act out how a bill becomes law, with a veto and a court challenge.', ['Congress makes the laws', 'The President carries them out', 'The courts interpret them', 'Each one checks the others'], 'do'],
      [10, 'Break', 'Set out news notes.', [], 'break'],
      [25, 'What is in the news?', 'Stay neutral. Scouts explain an issue and more than one side. Counselors do not share their own politics.', ['What is the issue?', 'Who is affected?', 'What are two different views?', 'Fact or opinion?'], 'talk'],
      [25, 'Write to Congress', 'Each Scout writes their own letter on an issue they choose. Review it for courtesy, not for position.', ['Say who you are', 'Name the issue', 'Give your view and your reason', 'Ask a question'], 'do'],
      [30, 'Show your counselor', 'Each Scout discusses the documents and their issue.', ['Explain a document in your own words', 'Discuss your national issue', 'While you wait: finish your letter'], 'check'],
      [5, 'What is left to finish', 'Mail or send the letter with a parent.', ['Send your letter and save the reply', 'Finish your visit or news notes'], 'talk']
    ],
    after: ['A visit to a landmark or federal facility', 'Sending the letter and sharing any reply'],
    invent: 'Patents are in the Constitution: Article I, Section 8. Look it up.' },

  { id: 'citizenship-world', by: 'scouts', subject: 'Citizenship', length: 'half',
    spark: 'Most things you own crossed an ocean. Follow one home.',
    citizen: 'This class is the aim itself: understanding how nations live together.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Citizenship%20in%20the%20World.pdf', printing: '2026', chapters: [['What Is Citizenship?', 11], ['Comparative Political Systems', 19], ['National Interest', 31], ['The World Order of Nations', 37], ['International Trade and Commerce', 47], ['United Nations System', 61], ['International Law', 73], ['Representation Abroad', 79], ['Expand Your Own Borders', 87]] },
    before: ['Pick a current world event and follow it for a week', 'Look at the labels on five things you own. Where were they made?', 'With a parent, look up travel advice for one country on travel.state.gov'],
    gather: ['A large world map and pins', 'Country cards', 'A passport to look at, if a leader will share one'],
    plan: [
      [20, 'What makes a citizen?', 'Compare how people become citizens in the U.S. and in one other country.', ['By birth or by choice', 'Rights and duties differ by country', 'What would you miss if you moved?'], 'talk'],
      [30, 'Where did it come from?', 'Pin the label finds on the map. Then change one thing: a storm, a tax, a closed port.', ['Pin where your five things were made', 'Why there?', 'A port closes. What happens to the price?', 'Trade links us'], 'do'],
      [25, 'How countries are governed', 'Sort country cards by type of government. Expect some hard cases.', ['Democracies and republics', 'Constitutional monarchies', 'Authoritarian governments', 'How do the people get a say?'], 'do'],
      [10, 'Break', 'Assign countries for the summit.', [], 'break'],
      [35, 'Hold a summit', 'Each Scout speaks for a country on a shared problem, such as a river or fishing rights. Name the ideas as they appear.', ['What does your country need?', 'What can it offer?', 'Can you sign one agreement?', 'What happens if someone breaks it?'], 'do'],
      [20, 'Working together', 'Tie the summit to real institutions.', ['The United Nations', 'Treaties and international law', 'Embassies and consulates', 'World Scouting'], 'talk'],
      [35, 'Show your counselor', 'Each Scout discusses their event and country.', ['Explain your world event and who it affects', 'Compare two governments', 'While you wait: plan a trip. What papers do you need?'], 'check'],
      [5, 'What is left to finish', 'Write open items on the partial.', ['An activity from the "do" options, if the current list asks for one', 'Check the official requirements'], 'talk']
    ],
    after: ['Any visit, embassy contact, or international activity the current requirements include'],
    invent: 'Would your invention work in another country? What would have to change?' },

  /* ---------- Health and safety ---------- */
  { id: 'first-aid', by: 'scouts', subject: 'Health and safety', length: 'full',
    spark: 'You could be the person who knows what to do.',
    citizen: 'Helping other people at all times starts with being ready to.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/First%20Aid.pdf', printing: '2026', chapters: [['How to Handle an Emergency', 15], ['First-Aid Supplies and Skills', 25], ['Minor Wounds and Injuries', 35], ['Muscle, Joint, and Bone Injuries', 42], ['Cold- and Heat-Related Conditions and Injuries', 57]] },
    before: ['Review the first-aid skills from Tenderfoot, Second Class, and First Class', 'Put together a personal first-aid kit and bring it'],
    gather: ['A currently certified CPR instructor. Scouting America requires one wherever CPR is taught', 'CPR manikins and an AED trainer', 'Bandages, splints, triangular bandages, and gloves', 'Scenario cards'],
    plan: [
      [25, 'When something goes wrong', 'Teach the order from the pamphlet, then drill it until it is automatic.', ['Check the scene', 'Call for help', 'Approach safely', 'Give urgent treatment', 'Protect from further injury'], 'talk'],
      [25, 'Look inside your kit', 'Scouts check their own kits against the pamphlet list.', ['What is missing?', 'What is out of date?', 'What would a troop kit add?'], 'do'],
      [40, 'Wounds and bleeding', 'Practice on partners with gloves on. Stop for questions about severe bleeding.', ['Gloves on first', 'Small cut: clean and cover', 'Severe bleeding: firm, direct pressure and call 911', 'Watch for shock'], 'do'],
      [10, 'Break', 'Set up splint stations.', [], 'break'],
      [50, 'Bones, joints, and moving people', 'Each Scout applies a splint and a sling. Check circulation before and after.', ['Splint it the way you find it', 'Check fingers and toes: warm, pink, moving', 'Neck or back injury? Do not move them unless there is danger'], 'do'],
      [30, 'Heat and cold', 'Use quick scenarios. Ask which signs mean call 911.', ['Dehydration and heat exhaustion: cool, rest, sip water', 'Heatstroke: call 911 and cool fast', 'Hypothermia: warm slowly and gently', 'Frostbite: do not rub'], 'talk'],
      [60, 'Lunch', 'The CPR instructor sets up.', [], 'break'],
      [75, 'CPR and AED', 'Taught only by the certified CPR instructor. Every Scout practices on a manikin.', ['Check. Call 911. Send for the AED', 'Push hard and fast in the center of the chest', 'Turn the AED on and follow its voice', 'Your instructor will show you each step'], 'do'],
      [40, 'Scenarios', 'Small groups rotate through surprise scenes: a fall on a trail, a kitchen burn, an allergic reaction.', ['What do you see?', 'What do you do first?', 'What do you tell 911?'], 'do'],
      [55, 'Show your counselor', 'Each Scout demonstrates skills individually. Watching someone else does not count.', ['Show each skill yourself', 'Explain why, not just how', 'While you wait: teach a skill to a partner'], 'check'],
      [10, 'What is left to finish', 'Finishing First Aid also closes the first requirement of Emergency Preparedness.', ['Teach a first-aid skill to another Scout', 'Fix the gaps in your kit', 'Working on Emergency Preparedness? You need this badge to finish it'], 'talk']
    ],
    after: ['Teaching a skill to another Scout', 'Any skill the Scout could not show in class'],
    invent: 'What in a first-aid kit is hard to use with cold hands? There is a problem worth solving.' },

  { id: 'emergency-preparedness', by: 'scouts', subject: 'Health and safety', length: 'half',
    spark: 'Preparing beats panicking, and you can lead your family in it.',
    citizen: 'Communities recover faster when neighbors are ready to help one another.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Emergency%20Preparedness.pdf', printing: '2026', chapters: [['First Aid First', 13], ['Protect, Respond, Recover, Prevent, and Mitigate', 17], ['Emergency Packs and Kits', 22], ['Types of Emergencies', 27], ['Saving Lives', 69], ['Community Emergency Service', 79], ['Emergency Mobilization Plans and Preparation', 84]] },
    before: ['Earn First Aid, or know when you will. This badge is not finished until First Aid is', 'Talk with your family about what you would do in a fire and in a tornado', 'Look up your county\'s emergency management office'],
    gather: ['Large five-aspects chart', 'Sample family emergency kit', 'Rope and blankets for rescues', 'A local emergency manager or responder, if possible'],
    plan: [
      [15, 'Five parts of being ready', 'Use a mid-Missouri tornado as the running example.', ['Protect', 'Respond', 'Recover', 'Prevent', 'Mitigate'], 'talk'],
      [35, 'Fill in the chart', 'The pamphlet\'s chart crosses emergencies with the five parts. Teams fill it, then each Scout makes their own copy.', ['Fire in the home', 'Tornado', 'Car accident', 'What do you do in each of the five?'], 'do'],
      [25, 'Build a kit', 'Teams choose items for a budget and defend the choices.', ['Water, food, light, radio, first aid', 'Medicines and papers', 'What would your family add?', 'What can you skip?'], 'do'],
      [10, 'Break', 'Clear space for rescue practice.', [], 'break'],
      [30, 'Help without becoming a victim', 'Demonstrate safe ways to move someone. No live hazards of any kind.', ['Is it safe to go in? If not, do not', 'Turn off the source, if you can do it safely', 'Moving someone: only when you must', 'Call for trained help'], 'do'],
      [25, 'Your community plan', 'Draw who calls whom in the troop, and where they gather.', ['Who is in charge in a disaster?', 'How does your troop get the word out?', 'What jobs can Scouts safely do?'], 'talk'],
      [35, 'Show your counselor', 'Review each Scout\'s chart and family plan.', ['Explain your chart', 'Explain your family plan', 'While you wait: draft a troop call list'], 'check'],
      [5, 'What is left to finish', 'Remind Scouts about First Aid on Oct 2.', ['First Aid badge, if you have not earned it', 'Hold a family meeting', 'Take part in a troop drill or service project'], 'talk']
    ],
    after: ['The First Aid merit badge', 'Family meeting, troop mobilization, or drill'],
    invent: 'Storm shelters, radios, and rescue gear all started as somebody\'s fix.' },

  { id: 'personal-fitness', by: 'scouts', subject: 'Health and safety', length: 'half',
    spark: 'Twelve weeks from now you can be measurably stronger. You get to see it.',
    citizen: 'To keep myself physically strong is part of the Scout Oath. Others count on you.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Personal%20Fitness.pdf', printing: '2026', chapters: [['Maintaining Good Health', 11], ['Social, Mental, and Spiritual Fitness', 25], ['Healthy Eating: Good Nutrition Made Easy', 33], ['Physical Fitness', 43], ['Creating a Personal Fitness Program', 57], ['Analyzing Your Record', 74]] },
    before: ['Book a physical exam and a dental exam early. The pamphlet calls for both', 'Wear clothes and shoes you can run in', 'Bring any limits from your doctor. Nobody has to share health details with the group'],
    gather: ['Cones, stopwatches, mats, and a measuring box', 'Fitness log for each Scout', 'Water and shade'],
    plan: [
      [20, 'What does fit mean?', 'Keep it about health and energy. Never comment on anyone\'s body or weight.', ['Physical, mental, social, spiritual', 'What helps you feel your best?', 'Small habits beat big promises'], 'talk'],
      [20, 'Food, sleep, and staying well', 'Build a plate for a campout day.', ['Eat a mix of foods', 'Water first', 'Sleep is training', 'Tobacco, vaping, alcohol, and drugs take it away'], 'talk'],
      [45, 'Your starting numbers', 'Follow the tests in the current requirements. Warm up first. Results are private.', ['Warm up', 'Aerobic, flexibility, and strength tests', 'Write down your own numbers', 'You compete only with yourself'], 'do'],
      [10, 'Break', 'Water. Check on everyone.', [], 'break'],
      [40, 'Write your 12-week program', 'Each Scout writes a plan they would really do, approved by a parent and a counselor before it starts.', ['How often?', 'How hard?', 'How long?', 'What kind? Pick things you like'], 'do'],
      [35, 'Show your counselor', 'Review each plan privately. Check exam paperwork.', ['Explain your plan', 'Show where you will keep your log', 'While you wait: practice a warm-up you can lead'], 'check'],
      [10, 'What is left to finish', 'Everybody leaves with a partial. For the May 1 class, 12 weeks ends July 24. Give a date to retest.', ['Follow your plan for 12 weeks and log it', 'Retest and compare', 'Starting May 1? You finish July 24'], 'talk']
    ],
    after: ['The full 12-week program and retest, for every Scout', 'Physical and dental exams'],
    invent: 'What would make it easier to keep a log or stay on a plan?' },

  /* ---------- Outdoors and environment ---------- */
  { id: 'cooking', by: 'scouts', subject: 'Outdoors and environment', length: 'full',
    spark: 'Cook one good meal and you can cook a hundred.',
    citizen: 'Feeding people well, safely, and without waste is a way to serve.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Cooking.pdf', printing: '2026', chapters: [['Cooking Basics', 7], ['Meals at Home', 19], ['Camp Cooking', 29], ['Choosing What to Eat', 51], ['Food Health and Safety', 62], ['Menus and Recipes', 81]] },
    before: ['Tell us about every food allergy when you register', 'Keep track of what you eat for a few days', 'Plan one home meal with your family'],
    gather: ['Camp stoves, fuel, and cook kits', 'Hand-washing station, gloves, and food thermometers', 'Ingredients from the approved menu', 'Fire extinguisher and a first-aid kit'],
    plan: [
      [25, 'Safe hands, safe food', 'Everyone washes hands correctly before touching food. Go over burns, knives, and allergies.', ['Wash hands: 20 seconds', 'Keep raw meat away from everything else', 'Cook it hot enough. Use a thermometer', 'Chill leftovers fast', 'Know who has allergies'], 'talk'],
      [30, 'What is on your plate?', 'Scouts compare their food notes with MyPlate, then read real labels.', ['Fruits, vegetables, grains, protein, dairy', 'Read the label', 'Active days need more fuel'], 'do'],
      [35, 'Plan the menu', 'Patrols plan and cost lunch, then a camp menu for a weekend. Each Scout writes their own.', ['What will we make?', 'How much for how many?', 'What does it cost per person?', 'What goes in which order?'], 'do'],
      [10, 'Break', 'Light stoves with a trained adult.', [], 'break'],
      [25, 'Knife and stove skills', 'Demonstrate, then watch each Scout.', ['Curl your fingers', 'Stoves on level ground, outdoors', 'Never leave a flame', 'Fuel away from heat'], 'do'],
      [55, 'Cook lunch', 'Each Scout has a cooking job. Take temperatures and time dishes to finish together.', ['Everybody cooks', 'Check the temperature', 'Aim to finish everything together'], 'do'],
      [60, 'Lunch: eat, rate, and clean up', 'Eat together. Each Scout rates taste and timing. Then clean up fully.', ['Taste · Texture · Timing', 'What would you change?', 'Leave no trace of us'], 'break'],
      [45, 'Trail and camp methods', 'Compare a stove, a Dutch oven, and a no-cook trail meal.', ['Lightweight stove', 'Dutch oven', 'Foil or fire', 'No-cook trail food', 'Which one for which trip?'], 'do'],
      [40, 'Plan your home and camp meals', 'Scouts write the menus, shopping lists, and schedules they will cook later.', ['Menu', 'Shopping list and cost', 'Who will you cook for?', 'When?'], 'do'],
      [20, 'Kitchens at work', 'Invite a food professional, or compare three food careers.', ['Chef · Dietitian · Food scientist', 'What training does it take?'], 'talk'],
      [65, 'Show your counselor', 'Review menus, nutrition, and safety one Scout at a time.', ['Explain your menus', 'Explain how you keep food safe', 'While you wait: finish your shopping lists'], 'check'],
      [10, 'What is left to finish', 'Home and camp meals happen after class.', ['Cook the home meals', 'Cook at camp and on the trail', 'Have the people you fed rate it'], 'talk']
    ],
    after: ['Meals cooked at home, at camp, and on the trail', 'Evaluations from the people served'],
    invent: 'Camp kitchens are full of small annoyances. Write three down before you leave.' },

  { id: 'sustainability', by: 'scouts', subject: 'Outdoors and environment', length: 'half',
    spark: 'Your house is a system. You can measure it and improve it.',
    citizen: 'Using resources so others can have them later is a duty to people you will never meet.',
    pamphlet: { url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Sustainability.pdf', printing: '2026', chapters: [['Sustainability: What Does It Mean?', 13], ['Sustainable Water Use', 23], ['Eating Sustainably', 33], ['Designing Sustainable Communities', 47], ['Achieving Sustainable Energy', 59], ['What About Our Other Stuff?', 69], ['Careers in Sustainability', 95]] },
    before: ['Ask a parent for your family\'s water bills for the past year, with the address covered', 'Keep a list of food your household throws away for a week', 'Hold a short family meeting about saving water, food, or energy'],
    gather: ['Sample water and electric bills', 'Calculators', 'Everyday items for a lifecycle walk', 'Maps of your community'],
    plan: [
      [15, 'What does it mean?', 'Ask each Scout for a definition before you give one.', ['Meeting our needs without using up what others will need', 'People, planet, and prosperity', 'Everything is connected'], 'talk'],
      [30, 'Read the bills', 'Use sample bills for Scouts who did not bring one. Graph a year and look for the peaks.', ['When does your family use the most?', 'Why then?', 'Name three ways to use less', 'What would it save?'], 'do'],
      [25, 'Food we never eat', 'Compare waste lists and pick one change each.', ['What gets thrown out most?', 'What did it take to grow it?', 'What one change would you try?'], 'do'],
      [10, 'Break', 'Set out lifecycle items.', [], 'break'],
      [30, 'The life of an ordinary thing', 'Teams trace one item from raw material to trash and redesign one step.', ['Where did it start?', 'How far did it travel?', 'Where does it end up?', 'Redesign one step'], 'do'],
      [30, 'Design a better town', 'Teams mark up a map of a real neighborhood.', ['Homes, food, energy, getting around', 'What would you add or move?', 'Who gains? Who pays?'], 'do'],
      [35, 'Show your counselor', 'Each Scout presents their own data and plan.', ['Show your graph and your plan', 'Explain one choice and its trade-off', 'While you wait: look into a sustainability career'], 'check'],
      [5, 'What is left to finish', 'Home plans need time to run. Set a report date.', ['Try your household plan and record what changed', 'Finish the options you picked with your counselor'], 'talk']
    ],
    after: ['Running a household plan and reporting the result', 'Requirement options that need a visit or a family meeting'],
    invent: 'Pick the biggest waste you measured. That is your next problem.' }
];
