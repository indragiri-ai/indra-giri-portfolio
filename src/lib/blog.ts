/**
 * BLOG & ARTICLES content.
 * Add a new post object to the top of the `posts` array and it appears
 * on /blog automatically. Keep slugs lowercase with hyphens.
 */

/** A photo inside a post. Rendered with next/image after the section text. */
export interface BlogImage {
  src: string; // path in /public, e.g. /images/blog/x.jpg
  alt: string;
  width: number;
  height: number;
}

/**
 * Paragraph and list strings accept two inline marks (see InlineText):
 * **bold** and [link text](/path/). Older posts use neither.
 */
export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  /** Numbered list rendered after the paragraphs. */
  list?: string[];
  /** Photo rendered at the end of the section. */
  image?: BlogImage;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Full <title> tag when it should differ from "title | name". */
  seoTitle?: string;
  excerpt: string;
  date: string; // ISO, used for sorting
  /** ISO date of the last real content edit; omit if never edited after publishing. */
  modified?: string;
  displayDate: string;
  category: string;
  readTime: string;
  tags: string[];
  cover: string; // SVG or photo in /images/blog/, 1200x800
  coverAlt: string;
  sections: BlogSection[];
  /** Old slugs that should redirect here (static meta refresh, not in the sitemap). */
  redirectFrom?: string[];
  /** Short "In short" callout above the body. */
  summary?: string;
  /** Visible Q&As after the body, mirrored in FAQPage JSON-LD. Inline marks allowed. */
  faq?: { q: string; a: string }[];
  /** Source line shown after the FAQ, at the very end of the article. */
  sourceNote?: string;
  /** Replaces the generic tagline in the author card. Inline marks allowed. */
  authorBio?: string;
}

export const posts: BlogPost[] = [
  {
    slug: "most-teachers-taught-themselves-ai-now-what",
    title: "Most teachers taught themselves AI. Now what?",
    seoTitle: "Most teachers taught themselves AI. Now what? Lessons for Nepal",
    excerpt:
      "New reports from India and California found what a Nepal study found earlier: most teachers learnt AI on their own. What support they need now.",
    date: "2026-12-31",
    displayDate: "December 31, 2026",
    category: "Teaching & Learning",
    readTime: "5 min read",
    tags: ["AI in education", "Teachers", "Nepal"],
    cover: "/images/blog/most-teachers-taught-themselves-ai-now-what.svg",
    coverAlt: "A small figure climbing a staircase alone, ahead of a larger block that trails behind",
    sourceNote:
      "Sources: TeamLease EdTech, \"The AI-Ready Educator\" report (reported by The Tribune, 17 December 2026). California Department of Education AI working group report under SB 1288 (reported by The Almanac, 21 December 2026). Ministry of Education and Sports and British Council Nepal, AI4ED Nepal report, August 2026 (reported by The Kathmandu Post and Kantipur, 2 October 2026). Related: [Teacher use of AI has plateaued. What it really takes](/blog/teacher-ai-use-has-plateaued/) and [Do AI tutors help students learn?](/blog/do-ai-tutors-help-students-learn/)",
    authorBio:
      "Indra Giri is an economist and AI trainer in Kathmandu, Nepal. He works on [AI in education in Nepal](/ai/education/) and runs Sankhya AI's AI for Teachers programme for community schools.",
    sections: [
      {
        paragraphs: [
          "Two new reports came out this month, one from India and one from California. They found the same thing a study in Nepal found earlier this year. Most teachers who use AI learnt it on their own. Very few got any training from their school or college.",
          "That is good news and a warning at the same time.",
        ],
      },
      {
        heading: "What the new reports say",
        paragraphs: [
          "**India.** On 17 December, TeamLease EdTech published a report based on 3,420 responses from teachers in colleges and universities. 83.3 % said they use AI regularly in their teaching. But 71.9 % built their AI skills on their own. Only 6.1 % got any training from their institution. Among teachers with less than five years of experience, 82.7 % are self-taught. And only 4.9 % said their whole institution had changed how it assesses students because of AI.",
          "**California.** A report from the state's AI working group, covered in the press on 21 December, says AI use in schools is moving faster than the rules for it. Some districts give teachers several days of AI training. Others give nothing. Teachers described it as a lottery. The report also makes a point I agree with: training on one company's platform is not the same as AI literacy. It asks the state to fund AI training for every teacher every year, and to make sure AI is never the only basis for decisions on grades or discipline.",
        ],
      },
      {
        heading: "Nepal found the same thing",
        paragraphs: [
          "In August, the Ministry of Education and Sports and British Council Nepal published a study of 815 teachers from all seven provinces. 76 % had already used tools like ChatGPT, Gemini, Google Lens or Google Translate. Most had learnt on their own.",
          "The study found three more things worth repeating.",
        ],
        list: [
          "**There is a gender gap.** About 80.5 % of male teachers had used AI, against 71.3 % of female teachers. Household and care work leaves women teachers less time for learning.",
          "**Teachers see the obvious risks, but not all of them.** They worry about wrong answers and students copying homework. They know much less about bias, consent and keeping students' data safe.",
          "**Mentoring mattered more than the tool.** In one part of the study, 21 teachers from Grade 2 to Grade 10 used AI in class for eight weeks. What made the difference was mentoring and time to reflect, not the AI itself.",
        ],
      },
      {
        paragraphs: [
          "So we have three very different places. Nepal, India and California. Rich and poor. Schools and universities. The pattern is the same. Teachers moved first. The system is behind them.",
        ],
      },
      {
        heading: "Why self-taught is not enough",
        paragraphs: [
          "Being self-taught is not a bad thing. It shows teachers are curious and willing. But when everyone learns alone, some things go wrong.",
        ],
        list: [
          "Many use AI like a search engine. One short question, one answer, copy and paste.",
          "Nobody tells them what should never go into an AI tool, like a student's name, marks or photo.",
          "Nobody teaches them to check the answer before it reaches the class.",
          "Teachers with the least free time, often women and older teachers, fall further behind.",
        ],
      },
      {
        paragraphs: [
          "In the community schools where I have trained teachers, the questions are always practical. Can I use AI to make a question paper? Should I tell students a worksheet was made with AI? What do I do when a student hands in homework written by AI? Right now each teacher answers these alone.",
        ],
      },
      {
        heading: "What support should look like",
        paragraphs: [
          "**1. Short school guidance, now.** A school does not need to wait for a national standard. One page is enough to start: what AI can be used for, what must always be checked, what must never be typed into an AI tool, and how to talk to students about it.",
          "**2. Training with follow-up, not one-day events.** A one-day workshop gives a start. What keeps teachers going is someone to ask when something does not work, and seeing what colleagues have made. A phone group after the training costs almost nothing.",
          "**3. Training that fits teachers' time.** The gender gap is a design problem, not a talent problem. If training is only on Saturdays, far from home, in long blocks, many women teachers cannot come. Short sessions in school hours and material they can watch later on a phone will reach more people.",
          "**4. Teach checking, not only using.** The most useful AI skill for a teacher is not a perfect prompt. It is reading the answer with care: checking numbers, dates and the Nepali context, and deciding what is fit for the class. Teachers who learn this will pass it on to students.",
          "**5. Count the right thing.** The easy number is how many teachers attended a training. The number that matters is how many still use AI well after six months.",
        ],
      },
      {
        heading: "What this means for Nepal now",
        paragraphs: [
          "The government has said it wants AI-supported learning in 10,000 community schools. If the tools arrive before the support, we will end up where India and California are now: lots of use, very little guidance, and a lottery for who gets help.",
          "The good news is that we can learn from them before we spend the money.",
          "Teachers have already found their way to AI. Now the system has to catch up with them.",
        ],
      },
    ],
  },
  {
    slug: "how-nepal-uses-ai-new-data",
    title: "How Nepal uses AI: what new data shows, and where we should work",
    seoTitle: "How Nepal uses AI: what new data shows and where we should work",
    excerpt:
      "New usage data shows Nepal uses AI less than most countries, and a large share is for study. What this means for ethical use, schools and policy.",
    date: "2026-12-31",
    displayDate: "December 31, 2026",
    category: "AI Policy",
    readTime: "6 min read",
    tags: ["AI in Nepal", "AI ethics", "Research"],
    cover: "/images/blog/how-nepal-uses-ai-new-data.svg",
    coverAlt: "A short gold bar beside a tall outlined bar, with small dots scattered above like data points",
    sourceNote:
      "Sources: Anthropic, \"Anthropic Economic Index data release: December 2026\" (15 December 2026), and the Economic Index dataset (Claude.ai data, October 2026). TechPana, report on Nepal's Claude usage (27 December 2026). Kantipur, report on Microsoft AI Economy Institute study (24 January 2026). Note: the data covers only one AI tool, Claude, and Nepal's monthly sample is small. Related: [Do AI tutors help students learn?](/blog/do-ai-tutors-help-students-learn/)",
    authorBio:
      "Indra Giri is an economist and AI trainer in Kathmandu, Nepal. He works on [AI in education in Nepal](/ai/education/) and runs Sankhya AI's AI for Teachers programme for community schools.",
    sections: [
      {
        paragraphs: [
          "Most talk about AI in Nepal is about what AI could do. We rarely look at what people here actually do with it.",
          "This month we got a small window into that. On 15 December, Anthropic, the company that makes the AI tool Claude, released new data on how people in different countries use its tool. It covers October 2026. Nepal is in it.",
          "Before the findings, three warnings. First, this data covers only one AI tool. Far more people in Nepal use ChatGPT or Gemini, so this is not the full picture. Second, Nepal's sample is small, a few hundred conversations a month, so small differences should be read as signs, not proof. Third, the data comes from the company itself. With that in mind, here is what it shows.",
        ],
      },
      {
        heading: "1. Nepal uses AI much less than most countries",
        paragraphs: [],
        image: {
          src: "/images/blog/how-nepal-uses-ai-1-usage.png",
          alt: "Chart: Nepal uses AI far less than most countries. Usage per person: Nepal 0.23, India 0.27, world average 1.",
          width: 1200,
          height: 675,
        },
      },
      {
        paragraphs: [
          "Anthropic gives each country a score for use per person, with the world average set at 1. Nepal's score is 0.23. That is less than a quarter of what you would expect for our population. As TechPana reported, Nepal ranks 105th out of 118 countries. India is close, at 103rd.",
          "The same release says one thing explains most of these gaps between countries: income. In October 2026, a country's income explained 85 % of the difference in use. So this is not about Nepali people being less curious. It is about devices, data costs, paid plans and English.",
          "Another study, by Microsoft's AI Economy Institute in January, found that about 13 % of working-age Nepalis use generative AI. Different tools, different methods, but the same message. Most people in Nepal are not using AI yet.",
        ],
      },
      {
        heading: "2. A big share is for study",
        paragraphs: [],
        image: {
          src: "/images/blog/how-nepal-uses-ai-2-purpose.png",
          alt: "Chart: About 1 in 5 conversations from Nepal are for study, against about 16 % worldwide.",
          width: 1200,
          height: 675,
        },
      },
      {
        paragraphs: [
          "About 21 % of Nepal's conversations with this tool were for coursework. Worldwide the figure is about 16 %. India is almost the same as Nepal. Common requests from Nepal include study materials, exam preparation, thesis writing, quiz help and essays.",
          "This is not surprising. Students are often the first to try new tools. But it means a lot of AI use in Nepal is happening around exams, assignments and theses, mostly without clear rules from schools or universities.",
        ],
      },
      {
        heading: "3. More \"do it for me\" than \"help me learn\"",
        paragraphs: [],
        image: {
          src: "/images/blog/how-nepal-uses-ai-3-how.png",
          alt: "Chart: In Nepal, 38 % of conversations hand over the whole task and 15 % use AI to learn, against 36 % and 17 % worldwide.",
          width: 1200,
          height: 675,
        },
      },
      {
        paragraphs: [
          "The data also sorts conversations by how people work with the AI. Two types matter here.",
        ],
        list: [
          "**\"Do it for me\":** the person hands over the whole task and takes the answer. In Nepal this was about 38 % of conversations. The world average is about 36 %.",
          "**\"Help me learn\":** the person uses AI to understand something. In Nepal this was about 15 %, against about 17 % worldwide.",
        ],
      },
      {
        paragraphs: [
          "People in Nepal were also a little less likely to go back and forth with the AI to improve the result.",
          "These gaps are small, and the sample is small. The data also does not say how much of the \"do it for me\" use is coursework. But put these numbers next to the high share of coursework and there is a real risk. A lot of AI use here may be students getting answers, not students learning.",
        ],
      },
      {
        heading: "4. Many use it to make things",
        paragraphs: [],
        image: {
          src: "/images/blog/how-nepal-uses-ai-4-make.png",
          alt: "Chart: People in Nepal more often use AI to make videos, social media posts, and websites or apps than the world average.",
          width: 1200,
          height: 675,
        },
      },
      {
        paragraphs: [
          "There is a hopeful side too. Compared with the world average, people in Nepal more often used AI to make videos and animations, social media posts, and websites or apps. Requests included short video scripts, post copywriting, websites and app prototypes.",
          "People in Nepal are already using AI to build things and, in some cases, to earn. That energy is worth supporting.",
        ],
      },
      {
        heading: "What this means, and where we should work",
        paragraphs: [
          "**1. Teach AI for learning, not only for answers.** If students mostly use AI to get answers, they will pass assignments and learn less. Schools and universities need clear, simple rules on when AI can be used for coursework and how to say that you used it. They also need to change how they assess students, so that more of the work shows thinking, through in-class work, oral questions and drafts, not only the final product.",
          "**2. Make ethical use a basic skill for everyone.** Using AI ethically is not only a school issue. Everyone who uses these tools should know four things. Be honest when AI did the work. Never paste someone else's personal information into an AI tool. Check the answer before you trust it or share it. Do not use AI to create fake images, videos or news about real people. These four rules can be taught in an hour, in Nepali, to students, teachers, office staff and parents.",
          "**3. Treat access as a fairness issue.** If income explains most of the gap, then AI will help those who already have more, unless we act. Cheaper data, shared devices in schools and local libraries, and AI that works well in Nepali would help more people get the benefits, not only the few.",
          "**4. Guide the new creators.** People making videos and websites with AI need skills and responsibility together. That means digital skills and business skills, but also honesty about AI-made content, respect for other people's work, and care not to spread false information.",
          "**5. Collect our own data.** Right now, the best picture of how Nepal uses AI comes from technology companies' own data. That is not enough for policy. The National Statistics Office, universities and research groups should start measuring AI use in Nepal: who uses it, for what, and with what results. You cannot plan well for what you do not measure.",
        ],
      },
      {
        heading: "The bottom line",
        paragraphs: [
          "The data shows a country at the start. Few people use AI, much of the use is for study, and a good part of it may be about getting answers fast. That is normal at the start. But the habits we form now will last. If we want AI to make people in Nepal more capable, not less, we need to build ethical, thoughtful use now, while the numbers are still small.",
        ],
      },
    ],
  },
  {
    slug: "do-ai-tutors-help-students-learn",
    title: "Do AI tutors help students learn? A new trial gives an honest answer",
    seoTitle: "Do AI Tutors Help Students Learn? What a New Trial Shows | Indra Giri",
    excerpt:
      "A new UK trial tested AI tutors against human tutors in 10 schools. Students did better on the next question but not on the big maths test. Here is what that means for Nepal.",
    date: "2026-12-15",
    displayDate: "December 15, 2026",
    category: "AI Policy",
    readTime: "5 min read",
    tags: ["AI in education", "Research", "Nepal"],
    cover: "/images/blog/do-ai-tutors-help-students-learn.svg",
    coverAlt: "A chat bubble beside two bar charts: a tall bar for in-the-moment answers and two equal bars for the end-of-term test",
    summary:
      "AI tutors can help students fix a mistake in the moment. But a new trial in UK schools found they did not raise scores on a proper maths test after 10 weeks. Human tutors did not either. So an AI tutor is not a quick fix for learning, and Nepal should plan with that in mind.",
    sourceNote:
      "Sources: [The 74, \"5 things you should know about new AI tutor study\", December 2026](https://www.the74million.org/article/five-things-you-should-know-about-new-ai-tutor-study/). [Oreopoulos and Low, \"One Click Away: AI Tutoring with Khanmigo in a Two-Year School Experiment\", NBER Working Paper 35620, 2026](https://www.nber.org/papers/w35620). [World Bank blog on the Nigeria ChatGPT tutoring trial](https://blogs.worldbank.org/en/developmenttalk/addressing-the-learning-crisis-with-generative-ai--lessons-from-). [Government of Nepal, policies and programmes FY 2083/84, via Edusanjal](https://edusanjal.com/news/government-unveils-education-policies-for-fy-2083-84/). Related: [Teacher use of AI has plateaued. What it really takes](/blog/teacher-ai-use-has-plateaued/).",
    authorBio:
      "Indra Giri is an economist and AI trainer in Kathmandu, Nepal. He works on [AI in education in Nepal](/ai/education/) and runs Sankhya AI's AI for Teachers programme for community schools.",
    sections: [
      {
        heading: "What the trial did",
        paragraphs: [
          "Last week, The 74 reported on a new study by Eedi, a London education company, and Google DeepMind. It is one of the most careful tests of AI tutors so far.",
          "They worked with about 1,200 secondary students in 10 public schools in the UK. For 10 weeks, students practised maths for one class period a week, with a teacher in the room. When a student got a question wrong, they got one of four kinds of help:",
        ],
        list: [
          "The normal hint from the app.",
          "A chat with a real human tutor.",
          "An AI tutor, where a human checked each message before the student saw it.",
          "An AI tutor that also knew the student's past mistakes.",
        ],
      },
      {
        paragraphs: [
          "Students were randomly put into one group, so the comparison is fair.",
        ],
      },
      {
        heading: "What they found",
        paragraphs: [
          "Three things stand out.",
          "First, tutoring helped in the moment. After any kind of tutoring, students got the next question right about 56 to 58 percent of the time. With the normal app hint, it was 43 percent. And the AI tutor did about as well as the human tutor.",
          "Second, it did not show up on the real test. On a standard maths test at the end, students who had AI tutoring did no better than students who just had normal practice. Students with human tutors did slightly worse.",
          "Third, giving the AI more information about each student did not help much.",
          "There were also some mistakes. Out of thousands of AI messages, 11 had wrong maths, and 7 of those reached students. Human tutors made mistakes too. And about 1 in 5 students never replied when the tutor appeared.",
        ],
      },
      {
        heading: "What this tells us",
        paragraphs: [
          "I think this is an honest and useful result.",
          "It says something many of us suspected. Fixing one wrong answer is not the same as learning maths. A student can get the next question right with help, and still not understand the topic a week later.",
          "It also matches other studies. A two-year trial of the Khanmigo AI tutor in 18 US schools found only small gains, because most students did not really talk to the tutor. They clicked and moved on. A trial in Nigeria, supported by the World Bank, found bigger gains. But there, teachers ran the sessions, introduced the topic first, and used the AI as one part of a planned lesson.",
          "So the tool alone is not the answer. How it is used is the answer.",
        ],
      },
      {
        heading: "What this means for Nepal",
        paragraphs: [
          "Nepal has promised AI-based learning in 10,000 community schools. Companies will soon offer AI tutors to our schools, often free at the start. Here is what I would keep in mind.",
          "**Do not expect quick exam results.** If a tutor did not lift test scores in well-equipped UK schools in 10 weeks, it will not do it here by itself. We should be honest about that with parents and with the government.",
          "**Keep the teacher at the centre.** The trials that worked best had a teacher planning the lesson and watching the students. An AI tutor should support a teacher, not replace one.",
          "**Test it on a real test.** If any school or municipality pilots an AI tutor, measure learning on a proper test before and after. Not just \"students liked it\" or \"students used it\".",
          "**Check the language.** These trials were in English. Our students learn in Nepali and English, and AI tools still make more mistakes in Nepali. A wrong answer in a child's own language is still a wrong answer.",
          "**Think about the student who does not reply.** One in five students ignored the tutor even in UK classrooms. In our classes, with more students and less time, that number could be higher.",
        ],
      },
      {
        heading: "My view",
        paragraphs: [
          "AI tutors are not useless. They seem to help students in the moment, and they cost much less than human tutors. But learning is slow, and no tool skips that.",
          "So my advice is simple. Use AI tutors as a small part of a good lesson, with a teacher in charge, and measure what students actually learn. That is less exciting than a big launch. It is also how we avoid wasting money and time.",
          "If you teach maths or science, have you tried an AI tutor with your students? What did you see?",
        ],
      },
    ],
  },
  {
    slug: "teacher-ai-use-has-plateaued",
    title: "Teacher use of AI has plateaued. What it really takes",
    seoTitle: "Teacher AI Use Has Plateaued: What It Really Takes | Indra Giri",
    excerpt:
      "Teacher use of AI has stopped rising. From training more than 100 teachers in Nepal's community schools, here is why, and what actually keeps AI in the classroom.",
    date: "2026-12-07",
    displayDate: "December 7, 2026",
    category: "Teaching & Learning",
    readTime: "4 min read",
    tags: ["AI in education", "Teachers", "Nepal"],
    cover: "/images/blog/teacher-ai-use-has-plateaued.svg",
    coverAlt: "A line chart that rises steeply and then levels off into a flat plateau",
    sourceNote:
      "Source for the plateau figures: EdWeek Research Center survey of teachers, reported by [Government Technology, 2026](https://www.govtech.com/education/k-12/proportion-of-teachers-using-ai-powered-tools-plateaus-around-62). Nepal curriculum revision: [ShareSansar, 26 November 2026](https://www.sharesansar.com/newsdetail/ai-life-skills-and-technology-education-to-get-greater-focus-in-school-curriculum-2026-11-26).",
    authorBio:
      "Indra Giri is an economist and AI trainer in Kathmandu, Nepal. He works on [AI in education in Nepal](/ai/education/) and runs Sankhya AI's AI for Teachers programme for community schools.",
    sections: [
      {
        paragraphs: [
          "Teacher use of AI has stopped rising.",
          "A recent survey of teachers in the United States (by the EdWeek Research Center) found that about 62 percent use AI in class. Last year it was 61. Before that it had almost doubled in two years. So the fast growth is over. It has levelled off.",
          "Many people will read this as a small dip and move on. I read it as a warning.",
        ],
      },
      {
        heading: "Why the growth stops",
        paragraphs: [
          "I train teachers in community schools in Nepal, more than 100 so far. I see up close why the growth stops. The first wave is easy. The teachers who were going to try AI have tried it. The ones left are not against it. They are waiting for something, and no one is giving it to them.",
        ],
      },
      {
        heading: "What teachers are waiting for",
        paragraphs: [
          "The survey names what they are waiting for. Clear guidance from school leaders. Time to practise. Real training, not one talk. These are the same three things I hear in every school here. None of them are about the tool. All of them are about support.",
        ],
      },
      {
        heading: "We have sold tools, not support",
        paragraphs: [
          "Here is my honest view. We have spent three years selling tools and almost no time building support. Every month there is a new app, a new launch, a new pilot. The teacher gets a one hour session, a login, and a pat on the back. Then she goes back to a full class, a fixed syllabus and an exam that has not changed. We act surprised when the tool sits unused. We should not be.",
          "The plateau is what happens when you keep adding tools on top of a teacher who has no room to use them.",
        ],
      },
      {
        heading: "What this means for Nepal",
        paragraphs: [
          "This matters for Nepal right now. The curriculum is being revised, and AI and life skills are set to get more space. That is good. But a line in a curriculum does not teach a child. A teacher does. If we write AI into the syllabus and then hand teachers the same old deal, no guidance, no practice time, one short training, we will hit the same wall. We will just hit it later.",
        ],
      },
      {
        heading: "The part we avoid saying",
        paragraphs: [
          "There is a harder part we avoid saying out loud. AI help is not equal. A teacher with a good phone, data and some English gets a lot from these tools. A teacher without them gets a slogan. If we push AI into every school and ignore this, we will widen the gap we say we want to close.",
        ],
      },
      {
        heading: "Measure the right thing",
        paragraphs: [
          "So I would stop measuring the wrong thing. The number that gets announced is how many teachers have touched AI once. That number is easy to grow and easy to celebrate. The number that matters is how many are still using it well after six months, in a real class, with real students. That number only moves with support, and support is slow, unglamorous and cheap next to the tools we keep buying.",
          "If you work in a school, I would like to know. What would actually help you keep using AI, not just start?",
        ],
      },
    ],
  },
  {
    slug: "ai-education-nepal-six-schools",
    // First published under this slug on 2026-11-04; the old URL redirects here.
    redirectFrom: ["six-government-schools-taught-me-about-ai"],
    title: "What six government schools taught me about AI in Nepali classrooms",
    // The longer "What Six Government Schools Taught Me" version ran to 63
    // characters before the brand, so the title tag uses the shorter form.
    seoTitle: "AI in Education in Nepal: Lessons From Six Schools | Indra Giri",
    excerpt:
      "What I learned training 70+ community school teachers to use AI in Nepal, from lesson planning to a Class 10 maths assistant, and what should change.",
    date: "2026-11-04",
    displayDate: "November 4, 2026",
    category: "Teaching & Learning",
    readTime: "8 min read",
    tags: ["AI in education", "Teachers", "Nepal"],
    // From source-images/training_photos/Sewa_sadan
    cover: "/images/blog/six-schools-cover.jpg",
    coverAlt: "Teachers at Sewa Sadan School in Kathmandu with the trainers in a group photo after an AI for Teachers training workshop",
    summary:
      "In a few months I have trained more than 70 teachers in 6 community schools across 3 districts in Nepal to use AI. The biggest lesson was not about saving time on paperwork. It was that AI helps most when it explains a hard concept to a student who did not understand it the first time. Teachers are curious, not resistant. What they lack is support and simple guidance.",
    faq: [
      {
        q: "How are community school teachers in Nepal using AI?",
        a: "Most are learning on their own. In a 2026 study by the Ministry of Education and Sports and British Council Nepal, 76 % of 815 teachers had already used generative AI. In our training, teachers use it most for lesson plans, question papers and teaching materials, and increasingly to explain hard concepts with 3D models and classroom games.",
      },
      {
        q: "Can teachers trust tools like ChatGPT and Gemini?",
        a: "Not blindly. These tools predict words and can be confidently wrong. Teachers should check what AI produces, trace at least one fact to its source, and never put students' personal information into an AI tool.",
      },
      {
        q: "Which AI tools are best for Nepali teachers?",
        a: "There is no single best tool. In our workshops we use ChatGPT, Gemini, Gemini Gems, Gemini Notebook and Claude. What matters more than the tool is knowing how to prompt it and how to check its output.",
      },
      {
        q: "Is there official guidance for AI use in Nepal's schools?",
        a: "Nepal has a National AI Policy 2082, but there is still no simple classroom-level guidance a teacher can follow. Short interim guidance for schools, on what is allowed, what to avoid and how to protect students' data, would help.",
      },
      {
        q: "How can a school get AI training for its teachers?",
        a: "Through Sankhya AI's AI for Teachers programme. See the programme and get in touch at [/ai/training/](/ai/training/).",
      },
    ],
    sourceNote:
      "Source for the national figures: \"Nepali teachers have found their way to AI. Can our education system keep up?\", The Kathmandu Post, 2 October 2026.",
    authorBio:
      "Indra Giri is an economist and AI trainer in Kathmandu, Nepal. He works on [AI in education in Nepal](/ai/education/) and runs Sankhya AI's AI for Teachers programme for community schools.",
    sections: [
      {
        paragraphs: [
          "Over the past few months I have been visiting community schools to train teachers on how to use artificial intelligence (AI) in their teaching. Through Sankhya AI's \"[AI for Teachers](/ai/training/)\" programme, I have now worked with more than 70 teachers in 6 schools across 3 districts, including Sewa Sadan School, Durbar School and Pashupati Mitra School. This article is what we did, what I saw, and what I think it means for [AI in education in Nepal](/ai/education/).",
        ],
      },
      {
        heading: "Why I started",
        paragraphs: [
          "I am an economist by training, and I have been teaching bachelor students for the last 3 years. In my own classes I see students using AI tools every day. Some use them well, to understand a concept or check their thinking. Others use them only to finish an assignment quickly.",
          "When I looked at our school system, the picture was different. Most teachers in community schools had never been shown what AI can do. There was no clear guidance on what they should or should not do with it.",
          "As an economist, this worries me for a simple reason. The students in our classrooms today will enter a job market where AI works alongside people, and where many tasks inside jobs will change. If our schools are not preparing them for that, we are building a skills gap that will be hard to close later. At the same time, we are not using what AI can already do for teaching and learning.",
        ],
      },
      {
        heading: "What we did in the workshops",
        paragraphs: [
          "Each workshop runs in three short sessions.",
          "First, what AI is and how it works, in simple language. Teachers need to understand that a tool like ChatGPT or Gemini predicts words, and that it can be confidently wrong. Without this, teachers either fear AI or trust it too much.",
          "Second, hands-on practice with the tools. We used ChatGPT, Gemini, Gemini Gems, Gemini Notebook and Claude. Teachers did not watch a demonstration and go home. They prepared lesson plans, question papers and teaching materials for their own subjects during the session.",
          "Third, safe and fair use. How to check what AI produces, why students' personal information should never go into an AI tool, and how to talk to students honestly about AI.",
          "In one school, Sewa Sadan, we went further and built a Class 10 Mathematics assistant inside Gemini. The teacher sets it up once with the CDC curriculum and the teacher's guide. After that, one sentence produces a full 45-minute session: objectives, an opening hook based on a real Nepali situation, a slide outline, and SEE-style homework with an answer key.",
        ],
        image: {
          // From source-images/training_photos/Pashupati_mitra
          src: "/images/blog/six-schools-training-session.jpg",
          alt: "Indra Giri explaining the three workshop sessions on a classroom screen during AI for Teachers training at Pashupati Mitra School",
          width: 1280,
          height: 591,
        },
      },
      {
        heading: "What surprised the teachers",
        paragraphs: [
          "I expected the lesson plan exercise to be the highlight, because it saves the most time. Teachers did appreciate it. One teacher told me she used to spend two to three hours planning a single lesson, making charts and teaching materials by hand. With AI, that came down to minutes.",
          "But the strongest reaction came from something else. When I showed the solar system as a 3D model on the screen, the room changed. It was simple and it looked good, and you could turn it and look at each planet. Teachers stopped asking \"how will this save my time?\" and started asking \"how will this help my students understand?\"",
          "For me, this was the most important moment of the workshops. The real value of AI in our classrooms is not only in paperwork. It is in how a concept gets explained to a student who did not understand it the first time.",
        ],
        image: {
          // From source-images/training_photos/Durbar_high_School
          src: "/images/blog/six-schools-teachers-preparing.jpg",
          alt: "Teachers at Durbar High School planning their own lesson materials with notebooks and laptops during an AI for Teachers workshop",
          width: 1200,
          height: 900,
        },
      },
      {
        heading: "Three lessons",
        paragraphs: [
          "**1. Teachers are curious, not resistant.** There is a common belief that teachers in government schools resist technology. That is not what I found. Most teachers I met were curious. They wanted to know which tools to use and how far to trust them. This matches a recent study by the Ministry of Education and Sports and British Council Nepal, which surveyed 815 teachers in all seven provinces and found that 76 % had already used generative AI, mostly learning on their own. The problem is not interest. It is support.",
          "**2. One workshop is not enough.** A one-day session gives teachers a start. Apart from that, they need someone to ask when they get stuck, and examples from their own subject. This is why we stay in touch with the teachers we trained through WhatsApp and Viber groups. There we share how teachers can use AI, how to use it responsibly, and what other schools and universities are trying. Every teacher also gets a practical handbook with 30 ready prompts to continue on their own.",
          "**3. Teachers need guidance, not only tools.** Teachers asked me practical questions. Two came up again and again: how much can we trust AI, and which tools are best for teachers. These should not be left for each teacher to answer alone. Nepal has a National AI Policy 2082, but there is still no simple guidance a teacher can follow inside the classroom.",
        ],
      },
      {
        heading: "What I think should happen next",
        paragraphs: ["Based on these schools, I would suggest four things."],
        list: [
          "Simple interim guidance for schools. One or two pages that tell teachers what is allowed, what to avoid, and how to protect students' data. This can come before a full national standard.",
          "Follow-up after training. Peer groups, short refresher sessions and mentoring, so teachers keep using what they learnt.",
          "Focus on learning, not only paperwork. Saving time on lesson plans is good. The bigger value is in explaining concepts better and reaching students who are struggling.",
          "Connect school learning with future skills. Students should learn how to work with AI, how to question its answers, and how to do the things AI cannot do well. This is how we prepare them for the job market they will actually enter.",
        ],
      },
      {
        heading: "What comes next",
        paragraphs: [
          "Over the coming months I will share what we learn every week, on this blog and on LinkedIn. We are measuring change with short surveys before the training, after it, and one month later, and I will publish the results. I will also share free prompts and guides for teachers in English and Nepali.",
          "If you are a teacher, headteacher, education officer or researcher and would like to work together, or would like a [workshop for your school](/ai/training/), please [get in touch through my website](/#contact).",
          "Free resource: download AI for Teachers: A Practical Handbook, with step-by-step guides and 30 ready prompts for Nepali teachers: [https://indragiri.com.np/projects/](/projects/)",
        ],
      },
    ],
  },
  {
    slug: "ai-tutor-not-ghostwriter",
    title: "AI as Tutor, Not Ghostwriter: Teaching Students to Think With AI",
    excerpt:
      "The same chatbot can make a student weaker or sharper. The difference is who does the thinking, and that is something we can teach.",
    date: "2026-10-12",
    modified: "2026-10-13", // intro wording changed in git commit ff77746
    displayDate: "October 12, 2026",
    category: "Teaching & Learning",
    readTime: "9 min read",
    tags: ["AI in education", "Teaching", "Students"],
    cover: "/images/blog/ai-tutor-not-ghostwriter-cartoon.svg",
    coverAlt: "Cartoon of a student at a desk with a friendly robot tutor asking a question",
    sections: [
      {
        paragraphs: [
          "Every semester I see the same fork in the road. A student gets an assignment, opens a chatbot, pastes the question and hands in whatever comes back. The writing is clean. The student has learned nothing.",
          "I do not blame the student. The tool is free, fast and awake at midnight. If we only tell students not to use it, we lose, because they will use it anyway and stop telling us. If we pretend it changes nothing, we also lose. My position is simple: AI should be a tutor, never a ghostwriter. The difference is who does the thinking.",
          "I have taught at multiple universities, and I now train professionals and school teachers to use AI. The pattern is the same in every room. People who use AI to skip thinking get weaker. People who use it to think harder get stronger. Same tool, opposite results.",
        ],
      },
      {
        heading: "The ghostwriter trap",
        paragraphs: [
          "A ghostwriter delivers a finished product. That is useful when you need a product. It is useless when you need to learn, because learning happens in the struggle that the ghostwriter removes.",
          "Take a common case from an economics or statistics class. A student runs a regression and has to explain what the coefficient means. If the chatbot writes the explanation, the paragraph will be fluent and usually correct. Then I ask one follow-up question in person: what would change if the sample were only rural households? The student goes quiet. The words were never theirs.",
          "This is the real damage. A smooth paragraph used to be decent evidence of a clear mind. It no longer is. That hurts the student, who walks away without the skill. It also hurts the teacher, who can no longer see where the student is stuck.",
        ],
      },
      {
        heading: "What a tutor does differently",
        paragraphs: [
          "A good human tutor rarely gives the answer. She asks a question, waits, and asks a better one. The good news is that chatbots can be told to behave this way. Most students never try, because nobody showed them how.",
          "Here are three prompts I give in class. The first: 'Do not give me the answer. Ask me one question at a time until I can explain price elasticity in my own words.' The model now plays tutor, and the student has to produce thinking before getting any help.",
          "The second: 'Here is my explanation of what a p-value means. Tell me what is wrong with it, but do not rewrite it.' The student keeps authorship and gets feedback, which is what a teacher with fifty papers to mark rarely has time to give.",
          "The third: 'Quiz me on this chapter with five questions, getting harder each time. Wait for my answer before showing the next one.' This turns passive reading into active recall, one of the best-supported habits in learning research.",
          "None of these prompts is clever. What changes is the role. The student asks the model to push, not to carry.",
        ],
      },
      {
        heading: "Three habits I ask students to build",
        paragraphs: [
          "First, try before you ask. Write your own attempt, even a bad one, before opening the chatbot. A weak first draft is a map of what you do not yet understand. Skipping it means skipping the map.",
          "Second, keep the thinking visible. I ask students to save the conversation and hand it in with the work. This is not to catch them. It shows me how they used the tool, and it shows them the difference between a conversation that taught them something and one that only produced text.",
          "Third, verify at least one claim. Language models state wrong things in a confident voice, and they sometimes invent citations that look real. Pick one number or one reference from every AI answer and trace it to the source. Students who do this twice rarely stop doing it.",
        ],
      },
      {
        heading: "What teachers can do on Monday",
        paragraphs: [
          "Say plainly what is allowed for each assignment. 'Use AI however you like' and 'do not use AI' are both unclear. A better line is: you may use AI to quiz yourself and to critique your draft, but the draft must be yours. Students respect clear rules far more than vague threats.",
          "Show AI failing, live, in class. Ask a chatbot for a statistic about Nepal, then trace it to the official source together. Sometimes the answer is right and sometimes it is not. The lesson is that nobody can tell without checking, and that is the lesson you want every student to leave with.",
          "Finally, use the tool yourself, in front of them. Students learn more from watching a teacher doubt an AI answer than from any policy document.",
          "And give students a way to be honest. If a student fears punishment for admitting they used AI, they will hide it, and you lose the chance to teach them to use it well. A class where students say 'I used it to check my reasoning, and here is what I changed' is a class where real learning is visible. Build that trust early, and reward the students who show their process.",
          "None of this needs a new budget or a new platform. It needs a teacher willing to change a few assignments and a few habits. That is a smaller ask than it sounds, and the return is a classroom where AI makes students more capable, not less.",
        ],
      },
      {
        heading: "One assignment, two ways",
        paragraphs: [
          "Let me show the difference with a single task: write a short note on why prices rose in a local market last year.",
          "In the ghostwriter version, the student types the task into a chatbot and pastes the answer. It mentions supply chains, fuel costs and demand. It sounds right. The student could not tell you which of those factors mattered in their own town, because they never looked.",
          "In the tutor version, the student first walks through the market, or asks a parent, and writes three rough reasons in their own words. Then they ask the chatbot to play a sceptical economist: which of my reasons is weakest, and what evidence would I need to defend it? The model pushes back. The student goes to find a price record or asks a shopkeeper. The final note is shorter and plainer than the chatbot version, but every sentence is something the student can defend.",
          "The second path takes longer. That is the point. The extra time is the learning.",
        ],
      },
      {
        heading: "Where AI tutoring falls short",
        paragraphs: [
          "I do not want to oversell this. A chatbot tutor has real limits. It does not know your syllabus unless you tell it. It can be too agreeable, praising a weak answer to keep the conversation pleasant. It can explain a concept wrongly in a friendly tone. And it cannot notice that a student looks tired or lost, as a good teacher can.",
          "So I treat AI tutoring as a supplement. It is a patient practice partner for the hours when the teacher is not there, which in a crowded class is most hours. The human teacher still sets the goals, checks understanding and notices the student who has stopped coming.",
          "There is also a fairness question. A student with a good phone, stable internet and some English gets far more from these tools than a student without them. If we introduce AI tutoring without teaching it openly to everyone, we will widen the gap we hope to close. Teaching these habits in the classroom, to all students at once, is one way to avoid that.",
        ],
      },
      {
        heading: "A simple test",
        paragraphs: [
          "When I am unsure whether a use of AI is healthy, I ask one question. Could the student do a smaller version of this task tomorrow, without the tool? If yes, the AI was a tutor. If no, it was a ghostwriter.",
          "Education has always been about building capability inside a person's head. The tools change every decade. That goal does not, and we should refuse to trade it for a clean-looking assignment.",
        ],
      },
    ],
  },
  {
    slug: "teachers-need-ai-skills-before-ai-tools",
    title: "What Nepal's Teachers Need Before They Need an AI Tool",
    excerpt:
      "Handing teachers an AI app is not training. Training starts with the teacher's real Monday morning and ends with follow-up, not a certificate.",
    date: "2026-10-08",
    displayDate: "October 8, 2026",
    category: "Digital Nepal",
    readTime: "9 min read",
    tags: ["Teachers", "AI training", "Nepal"],
    cover: "/images/blog/teachers-need-ai-skills-before-ai-tools-cartoon.svg",
    coverAlt: "Cartoon of a teacher at a chalkboard with children at desks and a laptop showing an idea",
    sections: [
      {
        paragraphs: [
          "When a new technology reaches education, the first move is usually to buy it, or to announce it. Tablets, smart boards, learning apps, and now AI assistants arrive with a launch event. The teacher is invited to attend, shown the screen, and sent back to class.",
          "I have run AI training for government school teachers, and the lesson I took away is that the tool is never the hard part. The hard part is the teacher's day. A teacher in a public school may have a large class, children at very different levels, a thick syllabus and little time to prepare. A tool that ignores that day will be switched off by Friday.",
          "So my argument is this. Before Nepal's teachers need an AI tool, they need three things: a clear reason to use it, the skill to use it safely, and someone to call when it goes wrong.",
        ],
      },
      {
        heading: "Start with the Monday morning problem",
        paragraphs: [
          "In my sessions I do not begin with what AI is. I begin by asking teachers what takes their time. The answers are practical and honest: preparing lesson plans, making practice questions, marking, explaining one idea to children who learn at different speeds, finding examples that the children can relate to.",
          "Each of those is a task AI can help with, and each can be shown in ten minutes. A teacher can paste a textbook chapter and ask for fifteen practice questions at three difficulty levels. She can ask for the same idea explained for a weak reader and for a fast one. She can ask for examples set in a village market instead of a London street.",
          "When a teacher sees her own problem shrink on the screen, the training changes. She stops being a listener and starts being a user. That moment cannot be created by a slide about what machine learning is.",
        ],
      },
      {
        heading: "Teach the limits as carefully as the uses",
        paragraphs: [
          "A tool used without knowing its limits is a risk, and in a classroom the risk lands on children. I teach four limits in every session.",
          "First, AI makes mistakes and states them with confidence. A teacher must read every generated answer key before using it. Second, AI works unevenly in Nepali. It is often better in English, so teachers should check the language, the grammar and the cultural fit of anything produced. Third, generated material may not match the national curriculum. The teacher is the one who knows the curriculum, so the teacher stays in charge. Fourth, never paste children's names, marks or personal details into a public chatbot.",
          "These four rules are not complicated. They take twenty minutes. But without them, a well-meaning teacher can hand out a worksheet with a wrong answer printed on it, and thirty children will learn the wrong thing.",
        ],
      },
      {
        heading: "Why one-day workshops are not enough",
        paragraphs: [
          "A single workshop gives a teacher an experience. It does not give her a habit. Habits form through repetition, and repetition needs a reason to return.",
          "What works better, in my experience, is a short, hands-on session followed by a small task to try in real classes, then a second meeting to share what happened. Teachers who tried something and saw it work in front of real children carry that confidence back to the staff room. Peer teachers are far more persuasive than any trainer who visits for a day.",
          "It also helps to build around small groups inside one school. When two or three teachers in the same building learn together, they can help each other next week. A lone teacher in a lone workshop has nobody to ask.",
          "School leaders matter here too. A head teacher who says 'try this, and tell me what worked' gives teachers permission to experiment. A head teacher who says nothing signals that the training was a formality. The cheapest support a school can give is time: thirty minutes a month when teachers share what they tried. Without that time, even a good workshop fades within weeks.",
          "I also tell teachers that they do not need to be experts to begin. They need curiosity, a clear task and a habit of checking. Everything else can be learned along the way, and the first small win usually changes how a teacher feels about the whole subject.",
        ],
      },
      {
        heading: "The conditions outside the classroom",
        paragraphs: [
          "Honest training also names what teachers cannot fix. Many schools have limited devices, patchy internet and unreliable power. A plan that assumes every child has a screen will fail in exactly the schools that most need help.",
          "The better design puts the technology in the teacher's hands, not the children's. The teacher uses AI at home or in a staff room to prepare, then teaches with chalk, paper and voice as before. This is realistic for a very large number of schools, and it respects what is already there.",
          "It also means Nepali-language support matters more than any new feature. If the best tools work well only in English, the gap between English-medium private schools and Nepali-medium public schools grows. That would be a quiet and expensive mistake.",
        ],
      },
      {
        heading: "What a good session looks like",
        paragraphs: [
          "Let me describe the shape I aim for, because the shape matters more than the slides. The first twenty minutes are talk: what AI can and cannot do, shown with one live example that sometimes goes wrong on purpose. Then teachers open the tool and work on a real task from their own subject and grade. I walk around and answer questions one by one.",
          "The most useful part is the sharing at the end. One teacher shows a quiz she made for her science class. Another shows an explanation she rewrote for a weaker group. Others see what is possible in their own subject and ask for the prompt. No trainer can match the force of a colleague saying 'I used this yesterday'.",
          "I always end with one small commitment. Each teacher picks a single task to try before we next meet. One task is enough. Teachers who try ten things at once try nothing.",
        ],
      },
      {
        heading: "Who trains the trainers",
        paragraphs: [
          "There is a larger question behind all of this. Nepal has far too many teachers for any small team of outside trainers to reach. If AI skills are to spread, they must live inside the institutions that already train and support teachers: teacher education campuses, resource centres, local education offices and the colleges that prepare new teachers.",
          "That means training the trainers, and giving them materials in Nepali, in forms they can adapt. A guide that fits on two pages and uses examples from the Nepali curriculum will travel further than a large report in English.",
          "It also means being honest about what we do not yet know. We have little solid evidence from Nepal on which AI uses actually improve learning for children. That is not a reason to wait. It is a reason to start small, record what happens and share the results, good and bad.",
        ],
      },
      {
        heading: "Measure what changes",
        paragraphs: [
          "Training programmes love to count how many teachers attended. That number tells us almost nothing. A better question is what changed three months later. Are teachers still using the tools? For which tasks? Did preparation time fall? Did the quality of questions and explanations improve?",
          "These are simple questions to ask in a short follow-up survey, and they allow honest adjustment. If a part of the training did not stick, we should know and fix it. Public money spent on teacher training deserves that discipline.",
          "The choice in front of us is not between AI and no AI in Nepali classrooms. AI is coming either way. The choice is whether teachers meet it as a tool they understand and control, or as one more thing handed down from outside. I know which one I am working for.",
        ],
      },
    ],
  },
  {
    slug: "rethinking-assessment-in-the-age-of-ai",
    title: "Rethinking Assessment When Every Student Has a Chatbot",
    excerpt:
      "Banning AI and detecting AI both lead to an arms race we cannot win. Better to design assessment where understanding is the only thing that passes.",
    date: "2026-10-03",
    displayDate: "October 3, 2026",
    category: "Teaching & Learning",
    readTime: "9 min read",
    tags: ["Assessment", "Universities", "AI in education"],
    cover: "/images/blog/rethinking-assessment-in-the-age-of-ai-cartoon.svg",
    coverAlt: "Cartoon of a student explaining a poster to a lecturer holding a clipboard",
    sections: [
      {
        paragraphs: [
          "Most of our assessment system was built for a world in which producing a good essay was hard. Writing took time, and the finished essay was decent proof that a student had read, thought and understood. That link is now broken. A chatbot can produce a competent essay in thirty seconds.",
          "Universities have reacted in two ways. Some ban AI. Others buy software that claims to detect it. Both responses feel natural, and both are weak. A ban is hard to enforce and drives use out of sight. Detection tools produce false accusations, and students who write simply, or who write in a second language, are the ones most at risk of being wrongly flagged.",
          "I think the better response is to change what we ask students to do. If an assignment can be completed well without understanding, the assignment is the problem.",
        ],
      },
      {
        heading: "Ask what you actually want to know",
        paragraphs: [
          "Every assessment is an indirect way of asking one question: does this person understand the subject? An essay was a convenient proxy. Now we need better proxies, or we need to ask the question more directly.",
          "When I teach a short course like the four-day Excel and AI programme at KUSOM, there is no time for long essays. What works is watching people work. A participant builds something on the day, and then explains why they chose that formula or that chart. If they cannot explain it, they have not learned it, whoever or whatever produced the first version. That kind of live, short check is hard to fake and quick to run.",
          "The lesson carries over to a semester course. The final product matters less than the student's ability to talk about it.",
          "There is a useful side effect. When students know they will have to explain their work, they use AI differently. They stop asking it to finish the job and start asking it to help them understand the job. The assessment shapes the behaviour, which is exactly what good assessment should do.",
          "This is not a new idea. Teachers have always asked students to show their working in mathematics. What is new is that we now need to ask for it in every subject, because the finished product alone can no longer carry the proof.",
        ],
      },
      {
        heading: "Four designs that hold up",
        paragraphs: [
          "The first is the short oral check. Pick a sample of students, or a sample of questions, and ask the student to explain their own submitted work for five minutes. You do not need to do this for everyone every time. The possibility of being asked changes how students prepare.",
          "The second is work that begins in the room. Start a problem in class, on paper or on a shared screen, so that the first thinking is visibly the student's own. Later work can use AI, but it builds on that base.",
          "The third is local and personal data. Ask students to collect something themselves: interview three shopkeepers in their neighbourhood, record prices at the local market for a week, survey twenty classmates. A chatbot has no access to that data. The student has to deal with real mess, and real mess is where learning happens. This is also close to how I learned field research.",
          "The fourth is the process portfolio. Ask for drafts, notes, the AI conversation and a short reflection on what the student accepted and what they rejected. Grade the reasoning, not only the final text. A student who can say 'the model suggested this, and I rejected it because the sample was too small' is showing exactly the skill we want.",
        ],
      },
      {
        heading: "The honest objection: we have large classes",
        paragraphs: [
          "Any lecturer in Nepal will say, fairly, that oral checks and portfolios sound lovely but they teach large classes and have little time. This is the real constraint, and it deserves a real answer.",
          "Sampling is part of the answer. You do not have to listen to everyone. Another part is peer assessment, where students explain their work to each other using a simple rubric. A third is moving routine marking onto AI, with the teacher checking a sample, and spending the saved hours on the small number of conversations that matter most. AI can give the teacher time, and good assessment needs exactly that.",
          "It will not be perfect. But an imperfect system built around understanding beats a perfect-looking system that rewards whoever has the best chatbot.",
          "Start small if you must. Change one assignment this semester, not all of them. Add a five minute conversation to one task. See what you learn about your students that the written work never showed you. Most teachers who try this once do not go back.",
        ],
      },
      {
        heading: "Why detection software is the wrong bet",
        paragraphs: [
          "It is worth being direct about detectors. They give a probability, not proof. They can flag honest work and miss dishonest work, and the people who build them say so. A mark, a scholarship or a student's name should never depend on a guess from software.",
          "There is a deeper problem. Detection puts the teacher in the role of police. Every submission becomes a suspect document. Students who did nothing wrong feel watched, and the relationship that makes teaching work starts to break. Even if detectors improve, the models will improve faster, and the contest will not end.",
          "Redesigning assessment is slower, but it ends the contest. When the task itself requires the student to be present, explain and defend, there is nothing left to detect.",
        ],
      },
      {
        heading: "One assignment, redesigned",
        paragraphs: [
          "Here is how I would change a common task: a 2,000 word essay on the effects of remittances on a Nepali household. As it stands, a chatbot can write it in a minute.",
          "In the redesigned version, students interview two households in their own community about remittances, with a short guide they prepare in class. They write a 700 word note using their own findings and attach their interview notes. They may use AI to organise ideas and critique the draft, and they attach that conversation. Then each student spends five minutes in a short conversation with me or a peer, explaining one finding and one thing they could not explain.",
          "The result is shorter to read and richer to mark. The student has met real people, handled real mess and learned how to use AI without being replaced by it. Compare that with a clean essay whose author I cannot identify.",
        ],
      },
      {
        heading: "Fairness comes first",
        paragraphs: [
          "One more point. Students do not start equal. Some have paid subscriptions to the strongest tools, a laptop at home and a stable connection. Others share a phone. If our rules ignore this, we reward access, not ability.",
          "That argues for doing the key assessments inside the institution, where everyone has the same conditions, and for teaching AI skills openly so that no one is learning them by luck. It also argues against any rule that depends on catching students in the act, because those rules fall hardest on the ones with the least support.",
        ],
      },
      {
        heading: "The choice for universities",
        paragraphs: [
          "We can spend the next five years chasing students with detection software, or we can spend them redesigning assessment to reward understanding. The first path exhausts teachers and damages trust. The second is more work now and less work later.",
          "I would rather build assessments where using AI well is part of doing well, and where understanding the material is the only way to pass. That is the kind of graduate Nepal needs, and it is the kind of university worth attending.",
        ],
      },
    ],
  },
  {
    slug: "making-ai-policy-work-in-nepal",
    title: "Making AI Policy Work in Nepal",
    excerpt:
      "Nepal does not need a perfect AI policy. It needs a workable one: clear priorities, real budgets, and institutions that can actually deliver.",
    date: "2026-05-18",
    displayDate: "May 18, 2026",
    category: "AI Policy",
    readTime: "6 min read",
    tags: ["AI policy", "Nepal", "Governance"],
    cover: "/images/blog/making-ai-policy-work-in-nepal.svg",
    coverAlt: "Network of connected nodes over a policy document",
    sections: [
      {
        paragraphs: [
          "Every few months a new AI strategy document appears somewhere in the world, and the pressure grows for Nepal to produce its own. That instinct is right. The risk is that we end up with a document that reads well at a conference and changes nothing on the ground.",
          "Having studied AI awareness among Nepali professionals and written about AI policy in the national press, I keep returning to one conclusion. Policy fails here not because the ideas are wrong but because the plumbing is missing.",
        ],
      },
      {
        heading: "Start with what AI actually needs",
        paragraphs: [
          "AI runs on three inputs: electricity, connectivity and people. Nepal has made real progress on energy, but data centres and reliable power for digital services still lag. Internet access is widespread in cities and thin in the districts where public services need the most help.",
          "The people question is the hardest. Our study of professionals found high curiosity about AI but shallow practical skill. Most respondents had tried a chatbot. Very few had used AI in a structured way at work. A policy that funds awareness campaigns but not hands-on training will not move that needle.",
        ],
      },
      {
        heading: "Three priorities that would matter",
        paragraphs: [
          "First, put AI literacy inside existing institutions rather than building new ones. Universities, civil service training centres and professional associations already reach the people who will use these tools. Give them curricula and trainers.",
          "Second, make government data usable. Most ministries publish PDFs. AI systems, and researchers, need structured data. A modest open data mandate would do more for Nepal's AI ecosystem than any number of task forces.",
          "Third, regulate uses, not the technology. Rules should target concrete harms such as fraud, discrimination and misinformation, and leave room for experimentation everywhere else.",
        ],
      },
      {
        heading: "The evidence habit",
        paragraphs: [
          "Whatever Nepal adopts, the policy should commit to measuring itself. Set baselines for AI skills and adoption, fund independent evaluations, and revise the strategy on a fixed cycle. That is how policy learns.",
          "AI will reshape how Nepal works, learns and governs. The question is whether we shape that process deliberately or let it happen to us. A workable policy, honestly evaluated, is how we choose the first path.",
        ],
      },
    ],
  },
  {
    slug: "prompt-engineering-for-researchers",
    title: "Prompt Engineering for Researchers: A Practical Guide",
    excerpt:
      "Large language models can speed up every stage of a research project, but only if you talk to them like a methodologist. Here is the approach I teach.",
    date: "2026-04-02",
    displayDate: "April 2, 2026",
    category: "AI Practice",
    readTime: "7 min read",
    tags: ["Prompt engineering", "Research methods", "Generative AI"],
    cover: "/images/blog/prompt-engineering-for-researchers.svg",
    coverAlt: "Chat prompt panels with a glowing cursor",
    sections: [
      {
        paragraphs: [
          "In my trainings the most common question is not whether researchers should use AI. It is how to get output they can actually trust. The answer is mostly about how you ask.",
          "A large language model is like a brilliant, tireless research assistant with no context about your project and no fear of being wrong. Prompting is how you supply the context and install the fear.",
        ],
      },
      {
        heading: "Give the model a role and a standard",
        paragraphs: [
          "Start prompts by stating who the model should be and what quality bar applies. For example: you are a survey methodologist reviewing a questionnaire for a household study in rural Nepal, flag leading questions, double-barrelled items and translation risks.",
          "This single habit removes most generic output. The model stops writing for an average reader and starts writing for your discipline.",
        ],
      },
      {
        heading: "Work in stages, not one giant ask",
        paragraphs: [
          "Do not ask for a finished literature review. Ask first for themes, then for competing findings within each theme, then for the strongest citations to verify. Each stage gives you a checkpoint where your judgement enters the process.",
          "The same applies to analysis. I ask the model to propose an analysis plan, critique it, and only then draft code. Errors surface early, where they are cheap.",
        ],
      },
      {
        heading: "Verify like a supervisor",
        paragraphs: [
          "Treat every factual claim, citation and number as unverified until checked. Ask the model to rate its own confidence and to list what it could not verify. Spot check against sources you trust.",
          "Used this way, AI does not replace rigour. It frees time for the parts of research that need a human: framing the question, understanding the context and standing behind the findings.",
        ],
      },
    ],
  },
  {
    slug: "field-notes-on-data-quality",
    title: "What a Decade in the Field Taught Me About Data Quality",
    excerpt:
      "Bad data rarely announces itself. Ten years of surveys across Nepal and India taught me that quality is won or lost in small, unglamorous decisions.",
    date: "2026-02-20",
    displayDate: "February 20, 2026",
    category: "Research Methods",
    readTime: "5 min read",
    tags: ["Data quality", "Field research", "Surveys"],
    cover: "/images/blog/field-notes-on-data-quality.svg",
    coverAlt: "Contour lines with scattered survey data points",
    sections: [
      {
        paragraphs: [
          "Every dataset I have ever analysed was shaped long before it reached my laptop. It was shaped by a translator's word choice, an enumerator's patience at the end of a hot day, and a respondent's guess about what the stranger with the tablet wanted to hear.",
          "Analysis can adjust for many things. It cannot fix a question nobody understood.",
        ],
      },
      {
        heading: "Pilot until it hurts",
        paragraphs: [
          "The cheapest quality investment is piloting the instrument with real respondents, not colleagues. Words that seem neutral in the office carry weight in the village. In one study, a routine income question kept failing until we learned that seasonal earnings simply did not fit the recall period we had chosen.",
          "Pilots also reveal length. If your enumerators are rushing by module four, your last modules are fiction.",
        ],
      },
      {
        heading: "Respect the enumerator",
        paragraphs: [
          "Enumerators are the most underrated members of any research team. Train them on why each question exists, not just how to ask it. Pay them fairly and build honest feedback channels. A field team that feels ownership will flag problems you would never catch from headquarters.",
          "Technology helps too. GPS checks, audio audits and daily syncs with automated validation catch drift early. We now use AI assisted checks to scan incoming data for suspicious patterns while the team is still in the field.",
        ],
      },
      {
        heading: "Quality is a chain",
        paragraphs: [
          "Sampling, translation, training, supervision, entry and cleaning form a chain, and the weakest link sets the ceiling for everything downstream. The discipline is boring and the payoff is enormous: findings you can defend in front of the people whose lives they describe.",
        ],
      },
    ],
  },
  {
    slug: "digital-divide-nepal-evidence",
    title: "The Digital Divide in Nepal: What the Evidence Says",
    excerpt:
      "Connectivity has raced ahead of capability. The next phase of Nepal's digital story is about skills, trust and locally relevant services.",
    date: "2026-01-12",
    displayDate: "January 12, 2026",
    category: "Digital Nepal",
    readTime: "6 min read",
    tags: ["Digital divide", "Nepal", "Development"],
    cover: "/images/blog/digital-divide-nepal-evidence.svg",
    coverAlt: "Mountain ridgelines with a signal tower reaching one valley",
    sections: [
      {
        paragraphs: [
          "By raw connectivity numbers, Nepal's digital progress looks impressive. Mobile penetration is high and even remote districts light up on coverage maps. But access statistics hide the divide that matters now: the gap between having a connection and being able to use it meaningfully.",
        ],
      },
      {
        heading: "Three divides, not one",
        paragraphs: [
          "The first divide is still infrastructure. Coverage maps overstate reality in the mountains, and electricity reliability shapes internet use as much as signal strength.",
          "The second divide is skills. Many users navigate two or three apps confidently and nothing else. Digital government services assume a fluency that large parts of the population, especially older citizens and rural women, have never been offered a chance to build.",
          "The third divide is relevance. Services, content and now AI tools are overwhelmingly in English. A farmer in Jumla has little reason to go online if nothing there speaks her language or solves her problems.",
        ],
      },
      {
        heading: "Why this matters for AI",
        paragraphs: [
          "AI raises the stakes on all three divides. Those with skills and connectivity get a productivity multiplier. Those without fall further behind at a faster rate than any previous technology cycle.",
          "That is why I argue that AI readiness and digital inclusion are the same agenda. Nepali language AI tools, digital skills in schools and civil service, and public services designed for low bandwidth users would let the whole country ride the wave rather than watch it.",
        ],
      },
      {
        heading: "Measure the gap, then close it",
        paragraphs: [
          "We need regular, disaggregated measurement of digital capability, not just coverage. What gets measured gets budgeted. The divide is closable, but only if we see it clearly first.",
        ],
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

/** The post an old slug now points to, if any (see `redirectFrom`). */
export function getRedirectTarget(slug: string): BlogPost | undefined {
  return posts.find((p) => p.redirectFrom?.includes(slug));
}

export const blogIntro =
  "Essays and field notes on artificial intelligence, research methods and Nepal's data driven future. Written for practitioners, students and anyone who makes decisions with evidence.";
