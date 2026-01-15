import React, { useState } from 'react';

// Este componente está pronto para ser o App.jsx de um projeto React (Vite)
// ou para ser testado diretamente em sandboxes online.

export default function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({
    ternura: 0,
    animadinha: 0,
    zangadinho: 0,
    raioDeSol: 0,
    generosa: 0,
    bonsSonhos: 0
  });
  const [showResult, setShowResult] = useState(false);
  const [resultBear, setResultBear] = useState(null);

  const bears = {
    ternura: {
      name: "Ursinho Ternura",
      color: "bg-orange-400",
      textColor: "text-orange-600",
      borderColor: "border-orange-400",
      icon: "❤️",
      description: "És o coração do grupo! Um líder natural que adora ajudar os outros a partilharem os seus sentimentos.",
      quote: "O amor é a força mais poderosa do mundo. Nunca tenhas medo de mostrar o quanto te importas!",
    },
    animadinha: {
      name: "Ursinha Animadinha",
      color: "bg-pink-400",
      textColor: "text-pink-600",
      borderColor: "border-pink-400",
      icon: "✨",
      description: "Otimismo é o teu apelido! Tu vês sempre o lado bom da vida e espalhas felicidade por onde passas.",
      quote: "Existe sempre um arco-íris depois da chuva. Continua a sorrir e o mundo sorrirá de volta!",
    },
    zangadinho: {
      name: "Ursinho Zangadinho",
      color: "bg-blue-500",
      textColor: "text-blue-700",
      borderColor: "border-blue-500",
      icon: "🌧️",
      description: "És realista e direto. Podes parecer rabugento às vezes, mas tens um coração enorme e proteges quem amas.",
      quote: "Está tudo bem não estar feliz o tempo todo. Os teus sentimentos são válidos, até mesmo os dias nublados.",
    },
    raioDeSol: {
      name: "Ursinho Raio de Sol",
      color: "bg-yellow-400",
      textColor: "text-yellow-600",
      borderColor: "border-yellow-400",
      icon: "☀️",
      description: "Energia pura! Tu adoras diversão, jogos e fazer os outros rir. O tédio passa longe de ti.",
      quote: "Ilumina o dia de alguém hoje! A tua alegria é contagiante como um dia de verão.",
    },
    generosa: {
      name: "Ursinha Generosa",
      color: "bg-purple-400",
      textColor: "text-purple-600",
      borderColor: "border-purple-400",
      icon: "🎁",
      description: "Desapegada e gentil. Para ti, a felicidade só é real quando é partilhada com os amigos.",
      quote: "Partilhar é cuidar. O pouco que dás pode significar muito para outra pessoa.",
    },
    bonsSonhos: {
      name: "Ursinho Bons Sonhos",
      color: "bg-teal-400",
      textColor: "text-teal-600",
      borderColor: "border-teal-400",
      icon: "🌙",
      description: "Calmo, sonhador e relaxado. Tu valorizas o descanso e tens uma imaginação fértil.",
      quote: "Descansa a tua mente e deixa os teus sonhos voarem alto. A paz interior é o teu maior tesouro.",
    }
  };

  const questions = [
    {
      text: "O teu amigo está triste. O que fazes?",
      options: [
        { text: "Dou um abraço apertado e pergunto o que se passou.", type: "ternura" },
        { text: "Tento animá-lo a fazer palhaçadas!", type: "raioDeSol" },
        { text: "Digo: 'A vida é assim mesmo', mas fico por perto.", type: "zangadinho" },
        { text: "Faço um lanche e divido com ele.", type: "generosa" }
      ]
    },
    {
      text: "Qual é o teu plano ideal para uma sexta-feira à noite?",
      options: [
        { text: "Uma festa animada com música!", type: "animadinha" },
        { text: "Dormir cedo e sonhar bastante.", type: "bonsSonhos" },
        { text: "Reunir os amigos para jogar algo divertido.", type: "ternura" },
        { text: "Prefiro ficar no meu canto, sem muito barulho.", type: "zangadinho" }
      ]
    },
    {
      text: "Qual destas qualidades os teus amigos mais elogiam em ti?",
      options: [
        { text: "A tua energia inesgotável.", type: "raioDeSol" },
        { text: "A tua vontade de ajudar e partilhar.", type: "generosa" },
        { text: "A tua calma e tranquilidade.", type: "bonsSonhos" },
        { text: "A tua capacidade de motivar os outros.", type: "animadinha" }
      ]
    },
    {
      text: "Está a chover muito lá fora. Como reages?",
      options: [
        { text: "Ótimo! Barulhinho bom para descansar.", type: "bonsSonhos" },
        { text: "Reclamo um pouco, pois estraga os planos.", type: "zangadinho" },
        { text: "Digo que logo o sol volta a brilhar!", type: "animadinha" },
        { text: "Aproveito para convidar alguém para conversar.", type: "generosa" }
      ]
    },
    {
      text: "Como ages quando algo não sai como o planeado?",
      options: [
        { text: "Tento entender os motivos e conversar sobre isso.", type: "ternura" },
        { text: "Fico frustrado e demonstro o meu descontentamento.", type: "zangadinho" },
        { text: "Mantenho o foco no que ainda pode dar certo.", type: "animadinha" },
        { text: "Não me stresso e deixo as coisas fluírem.", type: "bonsSonhos" }
      ]
    }
  ];

  const handleOptionClick = (type) => {
    const newScores = { ...scores, [type]: scores[type] + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const winnerType = Object.keys(newScores).reduce((a, b) => newScores[a] >= newScores[b] ? a : b);
      setResultBear(bears[winnerType]);
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScores({ ternura: 0, animadinha: 0, zangadinho: 0, raioDeSol: 0, generosa: 0, bonsSonhos: 0 });
    setShowResult(false);
    setResultBear(null);
  };

  const BearAvatar = ({ bear }) => {
    return (
      <div className="relative w-48 h-48 mx-auto my-6 animate-bounce-slow">
        <div className={`absolute top-0 left-2 w-16 h-16 rounded-full ${bear.color}`}></div>
        <div className={`absolute top-0 right-2 w-16 h-16 rounded-full ${bear.color}`}></div>
        <div className={`absolute top-4 w-48 h-40 rounded-full ${bear.color} flex items-center justify-center shadow-lg`}>
           <div className="flex flex-col items-center">
              <div className="flex space-x-8 mb-2">
                  <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
                  <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
              </div>
              <div className="w-12 h-10 bg-white rounded-full flex items-center justify-center -mt-1">
                 <div className={`w-6 h-4 rounded-full bg-transparent border-gray-800 ${bear.name === "Ursinho Zangadinho" ? 'border-t-4 mt-2' : 'border-b-4 mb-1'}`}></div>
              </div>
           </div>
        </div>
        <div className={`absolute -bottom-16 left-4 w-40 h-40 rounded-full ${bear.color} flex items-center justify-center shadow-md z-[-1]`}>
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-inner mt-4 text-4xl">
                {bear.icon}
            </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-blue-50 to-purple-100 font-sans flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border-4 border-white">
        
        <div className="bg-pink-500 p-6 text-center">
          <h1 className="text-3xl font-extrabold text-white drop-shadow-md">
            Quiz dos Ursinhos
          </h1>
          <p className="text-pink-100 text-sm mt-2">Descobre a tua personalidade carinhosa!</p>
        </div>

        <div className="p-8">
          {!showResult ? (
            <div className="animate-fade-in">
              <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8">
                <div 
                  className="bg-pink-500 h-2.5 rounded-full transition-all duration-500 ease-out" 
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
              </div>

              <h2 className="text-xl font-bold text-gray-800 mb-6 text-center leading-relaxed">
                {questions[currentQuestion].text}
              </h2>

              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleOptionClick(option.type)}
                    className="w-full text-left p-4 rounded-xl border-2 border-pink-100 hover:border-pink-400 hover:bg-pink-50 transition-all duration-200 flex items-center group"
                  >
                    <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center font-bold mr-4 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="text-gray-700 font-medium">{option.text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center animate-fade-in pb-8">
              <h2 className="text-xl font-bold text-gray-500">Tu és...</h2>
              <div className={`text-4xl font-extrabold ${resultBear.textColor} mb-2`}>
                {resultBear.name}
              </div>

              <BearAvatar bear={resultBear} />

              <div className={`p-6 rounded-2xl ${resultBear.color} bg-opacity-20 border-2 ${resultBear.borderColor} mb-6 mt-16`}>
                <p className="text-gray-700 mb-4 font-medium">
                  {resultBear.description}
                </p>
                <div className="bg-white/60 p-4 rounded-xl">
                  <p className={`font-bold italic ${resultBear.textColor}`}>
                    "{resultBear.quote}"
                  </p>
                </div>
              </div>

              <button
                onClick={resetQuiz}
                className="px-6 py-3 bg-gray-800 text-white rounded-full font-bold shadow-lg hover:bg-gray-900 transition-transform hover:scale-105"
              >
                Refazer Quiz
              </button>
            </div>
          )}
        </div>
      </div>
      
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow { animation: bounce-slow 3s infinite ease-in-out; }
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}