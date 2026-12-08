const LESSONS = [
  { id: "internet", icon: "🌐", title: "What is the Internet?", text: [
    "The internet is a huge network of computers that are connected together. It lets people share information from anywhere in the world.",
    "When you open a website, your device sends a request to another computer called a server. The server sends the page back to you in a fraction of a second.",
    "You can use the internet to learn, talk to friends, watch videos and find answers. Always remember to stay safe and never share your passwords." ] },
  { id: "study", icon: "📚", title: "Healthy Study Habits", text: [
    "Good studying is about working smart, not only working long. Short sessions of 25 minutes followed by a 5 minute break help your brain stay fresh.",
    "Find a quiet place, keep water nearby and put your phone away. Write down one clear goal for each session.",
    "Sleep is part of learning. Your brain stores what you studied while you rest, so try to get enough sleep every night." ] },
  { id: "fractions", icon: "🍕", title: "Basics of Fractions", text: [
    "A fraction shows a part of a whole. If a pizza is cut into 4 equal slices and you eat 1 slice, you ate 1/4 of the pizza.",
    "The bottom number (denominator) tells how many equal parts the whole has. The top number (numerator) tells how many parts you are talking about.",
    "Fractions with the same value are called equivalent. For example 1/2 and 2/4 are equal." ] }
];

const QUIZZES = {
  internet: [
    { q: "What is the internet?", o: ["A network of connected computers", "A type of keyboard", "A video game", "A battery"], a: 0, why: "The internet connects computers around the world so they can share information." },
    { q: "What does a server do?", o: ["Prints paper", "Sends web pages to your device", "Cleans your screen", "Charges your phone"], a: 1, why: "A server stores websites and sends them when you ask." },
    { q: "Which is a safe habit online?", o: ["Share your password", "Use a strong private password", "Click every link", "Talk to every stranger"], a: 1, why: "Strong, private passwords protect your accounts." }
  ],
  study: [
    { q: "How long is a short study session in this lesson?", o: ["25 minutes", "5 hours", "1 minute", "All night"], a: 0, why: "25 minutes with a short break keeps your brain fresh." },
    { q: "What should you do with your phone while studying?", o: ["Keep scrolling", "Put it away", "Watch videos", "Play games"], a: 1, why: "Removing distractions helps you focus." },
    { q: "Why is sleep important for learning?", o: ["It is not important", "The brain stores what you learned", "It makes you tired", "It deletes memories"], a: 1, why: "Your brain stores new knowledge while you sleep." }
  ],
  fractions: [
    { q: "A pizza has 4 equal slices and you eat 1. What fraction did you eat?", o: ["1/2", "1/4", "4/1", "2/4"], a: 1, why: "1 part out of 4 equal parts is 1/4." },
    { q: "In 3/5, what is the denominator?", o: ["3", "5", "8", "2"], a: 1, why: "The denominator is the bottom number: how many equal parts in total." },
    { q: "Which fraction equals 1/2?", o: ["1/3", "2/4", "3/4", "1/4"], a: 1, why: "2/4 simplifies to 1/2." }
  ]
};