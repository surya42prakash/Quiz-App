const questions = [
  //HTML
  {
    category: "HTML",
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<hyperlink>"],
    answer: 1,
  },
  {
    category: "HTML",
    question: "Which tag is used to define an internal style sheet?",
    options: ["<style>", "<css>", "<script>", "<link>"],
    answer: 0,
  },
  {
    category: "HTML",
    question: "What is the correct HTML element for the largest heading?",
    options: ["<h6>", "<heading>", "<h1>", "<head>"],
    answer: 2,
  },
  {
    category: "HTML",
    question: "Which attribute specifies alternate text for an image?",
    options: ["title", "alt", "src", "longdesc"],
    answer: 1,
  },
  {
    category: "HTML",
    question: "Which HTML element is used to define navigation links?",
    options: ["<nav>", "<navigate>", "<menu>", "<links>"],
    answer: 0,
  },

  //  CSS 
  {
    category: "CSS",
    question: "Which property is used to change the background color?",
    options: ["color", "bgcolor", "background-color", "background-style"],
    answer: 2,
  },
  {
    category: "CSS",
    question: 'How do you select an element with id "demo" in CSS?',
    options: [".demo", "#demo", "*demo", "demo"],
    answer: 1,
  },
  {
    category: "CSS",
    question: "Which property controls the size of text?",
    options: ["font-style", "text-size", "font-size", "text-style"],
    answer: 2,
  },
  {
    category: "CSS",
    question:
      "Which CSS property adds space between an element's content and its border?",
    options: ["margin", "padding", "spacing", "border-spacing"],
    answer: 1,
  },
  {
    category: "CSS",
    question:
      "Which display value hides an element completely and removes it from the page flow?",
    options: ["hidden", "invisible", "none", "collapse"],
    answer: 2,
  },

  // JavaScript 
  {
    category: "JavaScript",
    question: "Which company originally developed JavaScript?",
    options: ["Microsoft", "Netscape", "Sun Microsystems", "Google"],
    answer: 1,
  },
  {
    category: "JavaScript",
    question: "Which method converts a JSON string into a JavaScript object?",
    options: [
      "JSON.parse()",
      "JSON.stringify()",
      "JSON.objectify()",
      "JSON.toObject()",
    ],
    answer: 0,
  },
  {
    category: "JavaScript",
    question: "Which operator checks for strict equality in JavaScript?",
    options: ["==", "===", "=", "!="],
    answer: 1,
  },
  {
    category: "JavaScript",
    question: "Which array method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0,
  },
  {
    category: "JavaScript",
    question: "Which keyword is used to declare a constant variable?",
    options: ["var", "let", "const", "static"],
    answer: 2,
  },

  //React (5) 
  {
    category: "React",
    question:
      "Which hook is used to manage state in a functional component?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: 1,
  },
  {
    category: "React",
    question: "What is used to pass data into a component from outside?",
    options: ["state", "props", "context", "refs"],
    answer: 1,
  },
  {
    category: "React",
    question:
      "Which method is traditionally used to render a React element to the DOM?",
    options: [
      "ReactDOM.render()",
      "ReactDOM.mount()",
      "React.render()",
      "ReactDOM.create()",
    ],
    answer: 0,
  },
  {
    category: "React",
    question: "Which hook lets you run side effects in function components?",
    options: ["useState", "useReducer", "useEffect", "useContext"],
    answer: 2,
  },
  {
    category: "React",
    question:
      "What syntax extension does React use to describe UI elements?",
    options: ["JSX", "TSX", "HTML5", "XML"],
    answer: 0,
  },
];

export default questions;
