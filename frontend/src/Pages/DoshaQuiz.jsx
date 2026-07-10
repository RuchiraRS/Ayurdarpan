// import React, { useState } from "react";
// import { Pie } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   ArcElement,
//   Tooltip,
//   Legend,
// } from "chart.js";

// ChartJS.register(ArcElement, Tooltip, Legend);

// // ---------------- QUESTIONS ----------------
// const sections = [
//   {
//     title: "Physical Features",
//     questions: [
//       {
//         text: "Weight",
//         options: {
//           a: "Slim, difficult to gain",
//           b: "Medium build",
//           c: "Heavy build",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 1, Pitta: 1, Kapha: 1 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Face Shape",
//         options: {
//           a: "Long and thin",
//           b: "Heart-shaped",
//           c: "Round and full",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Skin",
//         options: {
//           a: "Dry, rough",
//           b: "Warm, sensitive",
//           c: "Smooth, oily",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Hair",
//         options: {
//           a: "Dry, brittle",
//           b: "Thin, early greying",
//           c: "Thick, oily",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Eyes",
//         options: {
//           a: "Small, dry",
//           b: "Sharp, reddish",
//           c: "Large, calm",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Teeth",
//         options: {
//           a: "Irregular",
//           b: "Yellowish, sensitive",
//           c: "Strong, large",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//     ],
//   },

//   {
//     title: "Physiological",
//     questions: [
//       {
//         text: "Sleep Pattern",
//         options: {
//           a: "Light, disturbed",
//           b: "Moderate",
//           c: "Deep, long",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 1, Pitta: 1, Kapha: 1 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Body Temperature",
//         options: {
//           a: "Cold",
//           b: "Warm",
//           c: "Cool/stable",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Appetite",
//         options: {
//           a: "Irregular",
//           b: "Strong",
//           c: "Moderate",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Digestion",
//         options: {
//           a: "Irregular",
//           b: "Fast",
//           c: "Slow",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Thirst",
//         options: {
//           a: "Variable",
//           b: "Excessive",
//           c: "Less",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Sweating",
//         options: {
//           a: "Minimal",
//           b: "Profuse",
//           c: "Moderate",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Bowel Movement",
//         options: {
//           a: "Irregular",
//           b: "Frequent",
//           c: "Slow",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//     ],
//   },

//   {
//     title: "Psychological",
//     questions: [
//       {
//         text: "Stress Reaction",
//         options: {
//           a: "Anxious",
//           b: "Irritable",
//           c: "Calm",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Memory",
//         options: {
//           a: "Quick but forgetful",
//           b: "Average",
//           c: "Slow but strong",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 1, Pitta: 1, Kapha: 1 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Mind Nature",
//         options: {
//           a: "Restless",
//           b: "Focused",
//           c: "Calm, stable",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Speech",
//         options: {
//           a: "Fast, talkative",
//           b: "Sharp, precise",
//           c: "Slow, steady",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Energy Level",
//         options: {
//           a: "Quick bursts, tired easily",
//           b: "Moderate",
//           c: "Slow but long-lasting",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 1, Pitta: 1, Kapha: 1 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//       {
//         text: "Emotions",
//         options: {
//           a: "Fearful",
//           b: "Aggressive",
//           c: "Calm",
//         },
//         score: {
//           a: { Vata: 2, Pitta: 0, Kapha: 0 },
//           b: { Vata: 0, Pitta: 2, Kapha: 0 },
//           c: { Vata: 0, Pitta: 0, Kapha: 2 },
//         },
//       },
//     ],
//   },
// ];

// // flatten questions
// const allQuestions = sections.flatMap((sec) =>
//   sec.questions.map((q) => ({ ...q, section: sec.title }))
// );

// // ---------------- COMPONENT ----------------
// export default function DoshaQuiz() {
//   const [current, setCurrent] = useState(0);
//   const [answers, setAnswers] = useState({});
//   const [result, setResult] = useState(null);

//   const handleAnswer = (opt) => {
//     const updated = { ...answers, [current]: opt };
//     setAnswers(updated);

//     if (current < allQuestions.length - 1) {
//       setCurrent(current + 1);
//     } else {
//       calculateResult(updated);
//     }
//   };

//   const calculateResult = (answers) => {
//     let scores = { Vata: 0, Pitta: 0, Kapha: 0 };

//     Object.keys(answers).forEach((key) => {
//       const score = allQuestions[key].score[answers[key]];
//       scores.Vata += score.Vata;
//       scores.Pitta += score.Pitta;
//       scores.Kapha += score.Kapha;
//     });

//     const total = scores.Vata + scores.Pitta + scores.Kapha;

//     const percent = {
//       Vata: ((scores.Vata / total) * 100).toFixed(1),
//       Pitta: ((scores.Pitta / total) * 100).toFixed(1),
//       Kapha: ((scores.Kapha / total) * 100).toFixed(1),
//     };

//     const dominant = Object.keys(percent).reduce((a, b) =>
//       percent[a] > percent[b] ? a : b
//     );

//     setResult({ percent, dominant });
//   };

//   // ---------------- RESULT ----------------
//   if (result) {
//   return (
//     <div className="container">
//       <h1 className="title">🌿 Your Dosha Result</h1>

//       <h2 className="dominant">{result.dominant} Dominant</h2>

//       {["Vata", "Pitta", "Kapha"].map((d) => (
//         <div key={d} className="barContainer">
//           <div className="label">
//             <span>{d}</span>
//             <span>{result.percent[d]}%</span>
//           </div>

//           <div className="bar">
//             <div
//               className={`fill ${d.toLowerCase()}`}
//               style={{ width: `${result.percent[d]}%` }}
//             />
//           </div>
//         </div>
//       ))}

//       <button className="restart" onClick={() => window.location.reload()}>
//         Retake Quiz
//       </button>

//       <style>{`
//         .container {
//           max-width: 500px;
//           margin: auto;
//           padding-top: 100px;
//           text-align: center;
//           font-family: 'Segoe UI', sans-serif;
//         }

//         .title {
//           font-size: 26px;
//           margin-bottom: 10px;
//         }

//         .dominant {
//           font-size: 22px;
//           color: #2e7d32;
//           margin-bottom: 30px;
//         }

//         .barContainer {
//           margin-bottom: 20px;
//           text-align: left;
//         }

//         .label {
//           display: flex;
//           justify-content: space-between;
//           margin-bottom: 5px;
//           font-size: 14px;
//         }

//         .bar {
//           height: 10px;
//           background: #eee;
//           border-radius: 10px;
//           overflow: hidden;
//         }

//         .fill {
//           height: 100%;
//           border-radius: 10px;
//           transition: width 0.5s ease;
//         }

//         .fill.vata {
//           background: #8e44ad;
//         }

//         .fill.pitta {
//           background: #e74c3c;
//         }

//         .fill.kapha {
//           background: #27ae60;
//         }

//         .restart {
//           margin-top: 30px;
//           padding: 10px 20px;
//           border: none;
//           border-radius: 20px;
//           background: #4caf50;
//           color: white;
//           cursor: pointer;
//         }
//       `}</style>
//     </div>
//   );
// }

//   // ---------------- QUIZ ----------------
//   const q = allQuestions[current];

//   return (
//     <div className="container">
//       <h3>{q.section}</h3>
//       <h2>{q.text}</h2>

//       {Object.entries(q.options).map(([key, val]) => (
//         <button key={key} onClick={() => handleAnswer(key)}>
//           {val}
//         </button>
//       ))}

//       <p>{current + 1} / {allQuestions.length}</p>

//       <style>{`
//         .container {
//   max-width: 500px;
//   margin: auto;
//   padding-top: 100px;
//   text-align: center;
//   font-family: 'Segoe UI', sans-serif;
//   margin-top:100px;
// }

// button {
//   display: block;
//   width: 100%;
//   margin: 10px 0;
//   padding: 12px;
//   border-radius: 12px;
//   border: none;
//   background: #f7f7f7;
//   transition: all 0.2s ease;
// }

// button:hover {
//   background: #e0f2f1;
//   transform: scale(1.02);
// }
//         .stats {
//           margin-top: 20px;
//         }
//       `}</style>
//     </div>
//   );
// }

import React, { useState } from "react";

// ---------------- QUESTIONS ----------------
 const sections = [
  {
    title: "Physical Features",
    questions: [
      {
        text: "Weight",
        options: {
          a: "Slim, difficult to gain",
          b: "Medium build",
          c: "Heavy build",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 1, Pitta: 1, Kapha: 1 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Face Shape",
        options: {
          a: "Long and thin",
          b: "Heart-shaped",
          c: "Round and full",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Skin",
        options: {
          a: "Dry, rough",
          b: "Warm, sensitive",
          c: "Smooth, oily",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Hair",
        options: {
          a: "Dry, brittle",
          b: "Thin, early greying",
          c: "Thick, oily",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Eyes",
        options: {
          a: "Small, dry",
          b: "Sharp, reddish",
          c: "Large, calm",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Teeth",
        options: {
          a: "Irregular",
          b: "Yellowish, sensitive",
          c: "Strong, large",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
    ],
  },

  {
    title: "Physiological",
    questions: [
      {
        text: "Sleep Pattern",
        options: {
          a: "Light, disturbed",
          b: "Moderate",
          c: "Deep, long",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 1, Pitta: 1, Kapha: 1 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Body Temperature",
        options: {
          a: "Cold",
          b: "Warm",
          c: "Cool/stable",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Appetite",
        options: {
          a: "Irregular",
          b: "Strong",
          c: "Moderate",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Digestion",
        options: {
          a: "Irregular",
          b: "Fast",
          c: "Slow",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Thirst",
        options: {
          a: "Variable",
          b: "Excessive",
          c: "Less",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Sweating",
        options: {
          a: "Minimal",
          b: "Profuse",
          c: "Moderate",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Bowel Movement",
        options: {
          a: "Irregular",
          b: "Frequent",
          c: "Slow",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
    ],
  },

  {
    title: "Psychological",
    questions: [
      {
        text: "Stress Reaction",
        options: {
          a: "Anxious",
          b: "Irritable",
          c: "Calm",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Memory",
        options: {
          a: "Quick but forgetful",
          b: "Average",
          c: "Slow but strong",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 1, Pitta: 1, Kapha: 1 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Mind Nature",
        options: {
          a: "Restless",
          b: "Focused",
          c: "Calm, stable",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Speech",
        options: {
          a: "Fast, talkative",
          b: "Sharp, precise",
          c: "Slow, steady",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Energy Level",
        options: {
          a: "Quick bursts, tired easily",
          b: "Moderate",
          c: "Slow but long-lasting",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 1, Pitta: 1, Kapha: 1 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
      {
        text: "Emotions",
        options: {
          a: "Fearful",
          b: "Aggressive",
          c: "Calm",
        },
        score: {
          a: { Vata: 2, Pitta: 0, Kapha: 0 },
          b: { Vata: 0, Pitta: 2, Kapha: 0 },
          c: { Vata: 0, Pitta: 0, Kapha: 2 },
        },
      },
    ],
  },
];

// flatten
const allQuestions = sections.flatMap((sec) =>
  sec.questions.map((q) => ({ ...q, section: sec.title }))
);

// ---------------- COMPONENT ----------------
export default function DoshaQuiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const handleAnswer = (opt) => {
    const updated = { ...answers, [current]: opt };
    setAnswers(updated);

    if (current < allQuestions.length - 1) {
      setCurrent(current + 1);
    } else {
      calculateResult(updated);
    }
  };

  const calculateResult = (answers) => {
    let scores = { Vata: 0, Pitta: 0, Kapha: 0 };

    Object.keys(answers).forEach((key) => {
      const score = allQuestions[key].score[answers[key]];
      scores.Vata += score.Vata;
      scores.Pitta += score.Pitta;
      scores.Kapha += score.Kapha;
    });

    const total = scores.Vata + scores.Pitta + scores.Kapha;

    const percent = {
      Vata: ((scores.Vata / total) * 100).toFixed(1),
      Pitta: ((scores.Pitta / total) * 100).toFixed(1),
      Kapha: ((scores.Kapha / total) * 100).toFixed(1),
    };

    const dominant = Object.keys(percent).reduce((a, b) =>
      percent[a] > percent[b] ? a : b
    );

    setResult({ percent, dominant });
  };

  // ---------------- RESULT UI ----------------
  if (result) {
  return (
    <div className="wrapper">
      <div className="card resultCard">
        <h1 className="title">🌿 Your Dosha Result</h1>

        <h2 className="dominant">
          {result.dominant} Dominant
        </h2>

        {["Vata", "Pitta", "Kapha"].map((d) => (
          <div key={d} className="progressBlock">
            <div className="labelRow">
              <span className="doshaName">{d}</span>
              <span className="percent">{result.percent[d]}%</span>
            </div>

            <div className="progressBar">
              <div
                className={`progressFill ${d.toLowerCase()}`}
                style={{ width: `${result.percent[d]}%` }}
              />
            </div>
          </div>
        ))}

        <button className="restart" onClick={() => window.location.reload()}>
          Retake Quiz
        </button>
      </div>

      <style>{styles}</style>
    </div>
  );
}
  // ---------------- QUIZ UI ----------------
  const q = allQuestions[current];

  return (
    <div className="wrapper">
      <div className="card">
        <h4 className="section">{q.section}</h4>
        <h2 className="question">{q.text}</h2>

        <div className="options">
          {Object.entries(q.options).map(([key, val]) => (
            <button key={key} onClick={() => handleAnswer(key)}>
              {val}
            </button>
          ))}
        </div>

        <div className="progressBar">
          <div
            className="progressFill"
            style={{
              width: `${((current + 1) / allQuestions.length) * 100}%`,
            }}
          />
        </div>

        <p className="counter">
          {current + 1} / {allQuestions.length}
        </p>
      </div>

      <style>{styles}</style>
    </div>
  );
}

// ---------------- STYLES ----------------
const styles = `
.wrapper {
  min-height: calc(120vh - 50px); /* adjust for navbar */
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: #e8f5e9; /* soft clean background */
}

/* CARD */
.card {
  width: 420px;
  padding: 32px;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 20px 40px rgba(0,0,0,0.12);
  text-align: center;
}

/* TEXT */
.section {
  font-size: 13px;
  color: #4caf50;
  font-weight: 600;
  margin-bottom: 8px;
}

.question {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 24px;
}

/* OPTIONS */
.options button {
  width: 100%;
  padding: 14px;
  margin: 10px 0;
  border-radius: 10px;
  border: 1px solid #e0e0e0;
  background: #ffffff;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.2s ease;
}

/* HOVER */
.options button:hover {
  background: #e8f5e9;
  border-color: #4caf50;
  transform: scale(1.02);
}

/* CLICK EFFECT */
.options button:active {
  transform: scale(0.98);
}

/* PROGRESS BAR */
.progressBar {
  height: 8px;
  background: #eee;
  border-radius: 10px;
  margin-top: 20px;
}

.progressFill {
  height: 100%;
  background: #4caf50;
  border-radius: 10px;
  transition: width 0.3s ease;
}

/* COUNTER */
.counter {
  margin-top: 12px;
  font-size: 13px;
  color: #666;
}
  .resultCard {
  width: 420px;
  padding: 32px;
  border-radius: 20px;
  background: #ffffff;
  box-shadow: 0 20px 40px rgba(0,0,0,0.12);
  text-align: center;
}

.title {
  font-size: 24px;
  margin-bottom: 10px;
}

.dominant {
  font-size: 20px;
  color: #2e7d32;
  margin-bottom: 30px;
}

/* EACH BAR */
.progressBlock {
  margin-bottom: 20px;
  text-align: left;
}

/* LABEL */
.labelRow {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
  font-size: 14px;
}

.doshaName {
  font-weight: 600;
}

.percent {
  color: #555;
}

/* BAR */
.progressBar {
  height: 14px;
  background: #eee;
  border-radius: 20px;
  overflow: hidden;
}

/* FILL */
.progressFill {
  height: 100%;
  border-radius: 20px;
  transition: width 0.6s ease;
}

/* COLORS */
.progressFill.vata {
  background: linear-gradient(90deg, #8e44ad, #c39bd3);
}

.progressFill.pitta {
  background: linear-gradient(90deg, #e74c3c, #f1948a);
}

.progressFill.kapha {
  background: linear-gradient(90deg, #27ae60, #7dcea0);
}

/* BUTTON */
.restart {
  margin-top: 30px;
  padding: 12px 24px;
  border-radius: 20px;
  border: none;
  background: #4caf50;
  color: white;
  cursor: pointer;
}
`;