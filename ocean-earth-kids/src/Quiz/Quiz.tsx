import "../styles/Quiz.css";

import octopusImg from "../assets/octopus.webp";
import turtleImg from "../assets/turtle.webp";
import fishImg from "../assets/fish.png";
import squidImg from "../assets/squid.webp";
import { useAuth } from "../components/AuthContext";
import { supabase } from "../components/SupabaseClient";
import { useFish } from "./HandleScore";

import { Subscribe } from "./SubscribeBox";
import { LogOutBox } from "./LogoutBox";

import { useEffect, useState } from "react";

const answerFields = { A: "option_a", B: "option_b", C: "option_c" } as const;
type Question = {
  question_text: string;
  difficulty: 1 | 2 | 3;
  option_a: string;
  option_b: string;
  option_c: string;
  correct_answer: keyof typeof answerFields;
  explanation: string;
};

export function Quiz() {
  const { userData, logout } = useAuth();
  const { numFish, addFish, removeFish, DisplayFish, DisplayScore } = useFish();
  const [displaySubscribe, setDisplaySubscribe] = useState(false);

  const toggleSubscribeBox = () => {
    setDisplayQuiz(false);
    setDisplayLogOut(false);
    setDisplaySubscribe((prev) => !prev);
  };

  const [displayLogOut, setDisplayLogOut] = useState(false);

  const toggleLogoutBox = () => {
    setDisplaySubscribe(false);
    setDisplayQuiz(false);
    setDisplayLogOut((prev) => !prev);
  };

  // ------------------------------------------------------------------
  // Deals with quiz logic
  // ------------------------------------------------------------------
  const [difficulty, setDifficulty] = useState(1);
  const difficultyChoices = [1, 2, 3];
  const difficulties = ["Easy", "Medium", "Hard"];

  const [displayQuiz, setDisplayQuiz] = useState(false);
  const [randomQuestion, setRandomQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [isSubmitted, setSubmitted] = useState(false);

  const startQuiz = () => {
    setDisplaySubscribe(false);
    setDisplayLogOut(false);
    setDisplayQuiz(true);
  };

  // Submits the question
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!randomQuestion || !userData) return;

    if (selectedAnswer === randomQuestion.correct_answer) await addFish(userData.user.id);
    else await removeFish(userData.user.id);

    setSubmitted(true);
  };

  useEffect(() => {
    getQuestion();
  }, [difficulty]);

  // Generates a random question
  const getQuestion = async () => {
    const { data: questionData, error } = await supabase
      .from("questions")
      .select("*")
      .eq("difficulty", difficulty)
      .overrideTypes<Question[], { merge: false }>();

    if (error) {
      console.error(error);
      return;
    }

    const question = questionData[Math.floor(Math.random() * questionData.length)];

    setRandomQuestion(question ?? null);
  };

  // Accesses the next question
  const nextQuestion = () => {
    setSubmitted(false);
    setRandomQuestion(null);
    getQuestion();
  };

  const displayQuestion = () => {
    if (!randomQuestion) {
      return <div className="question-form">Loading...</div>;
    }

    const answerChoices = ["A", "B", "C"] as const;
    const correctAnswer = randomQuestion[answerFields[randomQuestion.correct_answer]];

    if (!isSubmitted) {
      return (
        <div className="question-form">
          <form onSubmit={handleSubmit}>
            {randomQuestion.question_text} <br /> <br />
            Difficulty: {difficulties[randomQuestion.difficulty]} <br /> <br />
            {answerChoices.map((answerChoice) => (
              <button key={answerChoice} className="answer-button" onClick={() => setSelectedAnswer(answerChoice)}>
                {"    " + randomQuestion[answerFields[answerChoice]]}
              </button>
            ))}
          </form>
        </div>
      );
    } else {
      return (
        <div className="question-form">
          {selectedAnswer === randomQuestion.correct_answer ? (
            "CORRECT"
          ) : (
            <>{"Unforunately that is not correct. The correct answer is '" + correctAnswer + "'"}</>
          )}{" "}
          <br /> <br />
          {"Explanation: " + randomQuestion.explanation} <br /> <br />
          <button className="submit-quiz" onClick={nextQuestion}>
            Next Question
          </button>
        </div>
      );
    }
  };
  
  return (
    <div className="animals">
      <div className="octopus">
        <img src={octopusImg} className="octopus-image" onClick={startQuiz} />
      </div>
      <div className="quiz-area">{displayQuiz && displayQuestion()}</div>

      <div className="turtle">
        <img src={turtleImg} className="turtle-image" onClick={toggleLogoutBox} />
      </div>
      {displayLogOut && <LogOutBox setDisplayLogOut={setDisplayLogOut}/>}  

      <div className="squid">
        <img src={squidImg} className="squid-image" onClick={toggleSubscribeBox} />
      </div>
      {displaySubscribe && <Subscribe setDisplaySubscribe={setDisplaySubscribe} />}

      <DisplayFish />

      <DisplayScore difficulty={difficulty} setDifficulty={setDifficulty}
      />

    </div>
  );
}
