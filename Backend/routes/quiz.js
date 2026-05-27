const express = require("express");
const router = express.Router();
const Quiz = require("../models/Quiz");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Authentication middleware to protect the quiz endpoints
const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "Not authenticated. Please log in." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "super_secret_jwt_key_here");
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found." });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error("Auth error in quiz router:", err.message);
    res.status(401).json({ message: "Not authenticated. Session may have expired." });
  }
};

// A pre-defined Question Bank to seed questions for different topics and levels automatically.
const QUESTION_BANK = {
  physics: {
    beginner: {
      title: "Beginner Physics",
      description: "Test your knowledge of basic physical concepts and laws.",
      questions: [
        {
          questionText: "What is the standard unit of force in the International System of Units (SI)?",
          options: ["Joule", "Newton", "Watt", "Pascal"],
          correctAnswer: 1
        },
        {
          questionText: "Which of the following is approximately the speed of light in a vacuum?",
          options: ["300,000 km/s", "150,000 km/s", "3,000 km/s", "30,000 km/s"],
          correctAnswer: 0
        },
        {
          questionText: "What physical force keeps us grounded on Earth?",
          options: ["Friction", "Gravity", "Magnetism", "Tension"],
          correctAnswer: 1
        }
      ]
    },
    medium: {
      title: "Intermediate Physics",
      description: "Take a step further into mechanics, gravity, and optics.",
      questions: [
        {
          questionText: "Who was awarded the Nobel Prize in Physics in 1921 for his explanation of the photoelectric effect?",
          options: ["Isaac Newton", "Albert Einstein", "Niels Bohr", "Max Planck"],
          correctAnswer: 1
        },
        {
          questionText: "What is the acceleration due to gravity (g) near Earth's surface?",
          options: ["9.8 m/s²", "8.9 m/s²", "10.5 m/s²", "7.2 m/s²"],
          correctAnswer: 0
        },
        {
          questionText: "What type of lens is used to correct short-sightedness (myopia)?",
          options: ["Convex lens", "Concave lens", "Bifocal lens", "Cylindrical lens"],
          correctAnswer: 1
        }
      ]
    },
    hard: {
      title: "Advanced Physics",
      description: "Push your limits with quantum concepts and fundamental constants.",
      questions: [
        {
          questionText: "Which principle states that it is impossible to simultaneously measure both the position and momentum of a particle with absolute precision?",
          options: ["Pauli Exclusion Principle", "Heisenberg Uncertainty Principle", "Schrodinger Wave Equation", "Planck's Quantum Law"],
          correctAnswer: 1
        },
        {
          questionText: "What is the approximate value of the Planck constant (h)?",
          options: ["6.626 x 10^-34 J·s", "3.141 x 10^-34 J·s", "1.602 x 10^-19 J·s", "9.109 x 10^-31 J·s"],
          correctAnswer: 0
        }
      ]
    },
    miscellaneous: {
      title: "Miscellaneous Physics",
      description: "Fun, curious, and tricky physics trivia questions.",
      questions: [
        {
          questionText: "Which color of light is deviated the least when passing through a glass prism?",
          options: ["Violet", "Blue", "Red", "Yellow"],
          correctAnswer: 2
        },
        {
          questionText: "What is the minimum escape velocity required to leave Earth's gravitational pull?",
          options: ["11.2 km/s", "7.9 km/s", "42.1 km/s", "5.5 km/s"],
          correctAnswer: 0
        }
      ]
    }
  },
  chemistry: {
    beginner: {
      title: "Beginner Chemistry",
      description: "Test your knowledge of basic elements and simple compounds.",
      questions: [
        {
          questionText: "What is the chemical formula for Water?",
          options: ["CO2", "H2O", "NaCl", "O2"],
          correctAnswer: 1
        },
        {
          questionText: "Which gas do humans breathe out as a primary byproduct of respiration?",
          options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"],
          correctAnswer: 2
        },
        {
          questionText: "What is the most abundant gas in Earth's atmosphere?",
          options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
          correctAnswer: 1
        }
      ]
    },
    medium: {
      title: "Intermediate Chemistry",
      description: "Dive into pH values, elements, and common chemicals.",
      questions: [
        {
          questionText: "What is the pH value of pure water at 25°C?",
          options: ["5", "7", "9", "14"],
          correctAnswer: 1
        },
        {
          questionText: "Which element has the atomic number 1 on the periodic table?",
          options: ["Helium", "Oxygen", "Hydrogen", "Carbon"],
          correctAnswer: 2
        },
        {
          questionText: "What is the common name for the chemical compound Sodium Chloride?",
          options: ["Baking Soda", "Table Salt", "Vinegar", "Bleach"],
          correctAnswer: 1
        }
      ]
    },
    hard: {
      title: "Advanced Chemistry",
      description: "Advanced compounds, noble gases, and chemical properties.",
      questions: [
        {
          questionText: "What is the chemical formula for Ozone?",
          options: ["O2", "O3", "H2O2", "CO"],
          correctAnswer: 1
        },
        {
          questionText: "Which of the following elements is classified as a noble gas?",
          options: ["Nitrogen", "Chlorine", "Argon", "Fluorine"],
          correctAnswer: 2
        }
      ]
    },
    miscellaneous: {
      title: "Miscellaneous Chemistry",
      description: "Curious and unique chemistry facts.",
      questions: [
        {
          questionText: "Which metal is unique for being in a liquid state at room temperature?",
          options: ["Gold", "Iron", "Mercury", "Copper"],
          correctAnswer: 2
        },
        {
          questionText: "What is the main organic component of natural gas?",
          options: ["Ethane", "Methane", "Propane", "Butane"],
          correctAnswer: 1
        }
      ]
    }
  },
  maths: {
    beginner: {
      title: "Beginner Mathematics",
      description: "Sharpen your mind with basic operations and shapes.",
      questions: [
        {
          questionText: "What is the result of 5 + 7?",
          options: ["10", "11", "12", "13"],
          correctAnswer: 2
        },
        {
          questionText: "How many sides does a hexagon have?",
          options: ["5", "6", "7", "8"],
          correctAnswer: 1
        },
        {
          questionText: "What is the square root of 64?",
          options: ["6", "7", "8", "9"],
          correctAnswer: 2
        }
      ]
    },
    medium: {
      title: "Intermediate Mathematics",
      description: "Step into algebra, geometry, and constants.",
      questions: [
        {
          questionText: "What is the value of Pi (π) rounded to two decimal places?",
          options: ["3.12", "3.14", "3.16", "3.18"],
          correctAnswer: 1
        },
        {
          questionText: "Solve for x: 3x = 15.",
          options: ["3", "5", "12", "18"],
          correctAnswer: 1
        },
        {
          questionText: "What is the sum of the interior angles of a triangle?",
          options: ["90 degrees", "180 degrees", "270 degrees", "360 degrees"],
          correctAnswer: 1
        }
      ]
    },
    hard: {
      title: "Advanced Mathematics",
      description: "Calculus, logarithms, and high-level algebra.",
      questions: [
        {
          questionText: "What is the derivative of x² with respect to x?",
          options: ["x", "2x", "2", "x²"],
          correctAnswer: 1
        },
        {
          questionText: "What is the value of log10(100)?",
          options: ["1", "2", "10", "100"],
          correctAnswer: 1
        }
      ]
    },
    miscellaneous: {
      title: "Miscellaneous Mathematics",
      description: "Fascinating sequences, probability, and math trivia.",
      questions: [
        {
          questionText: "What is the next number in the Fibonacci sequence: 1, 1, 2, 3, 5, 8, ...?",
          options: ["11", "12", "13", "15"],
          correctAnswer: 2
        },
        {
          questionText: "What is the probability of flipping a fair coin and getting heads?",
          options: ["0.25", "0.50", "0.75", "1.00"],
          correctAnswer: 1
        }
      ]
    }
  },
  geography: {
    beginner: {
      title: "Beginner Geography",
      description: "Basic capitals, countries, and oceans.",
      questions: [
        {
          questionText: "Which is the largest ocean on Earth?",
          options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
          correctAnswer: 2
        },
        {
          questionText: "Which European country is famous for the Eiffel Tower?",
          options: ["Italy", "Germany", "France", "United Kingdom"],
          correctAnswer: 2
        },
        {
          questionText: "What is the capital city of Italy?",
          options: ["Rome", "Venice", "Milan", "Naples"],
          correctAnswer: 0
        }
      ]
    },
    medium: {
      title: "Intermediate Geography",
      description: "Test your knowledge of rivers, deserts, and world capitals.",
      questions: [
        {
          questionText: "What is generally considered the longest river in the world?",
          options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
          correctAnswer: 1
        },
        {
          questionText: "On which continent is the vast Sahara Desert located?",
          options: ["Asia", "South America", "Africa", "Australia"],
          correctAnswer: 2
        },
        {
          questionText: "What is the capital city of Japan?",
          options: ["Kyoto", "Osaka", "Tokyo", "Hiroshima"],
          correctAnswer: 2
        }
      ]
    },
    hard: {
      title: "Advanced Geography",
      description: "Challenging world facts, territories, and capitals.",
      questions: [
        {
          questionText: "Which is the smallest independent country in the world by land area?",
          options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
          correctAnswer: 1
        },
        {
          questionText: "What is the capital city of Australia?",
          options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
          correctAnswer: 2
        }
      ]
    },
    miscellaneous: {
      title: "Miscellaneous Geography",
      description: "Intriguing and unusual geographic trivia.",
      questions: [
        {
          questionText: "Which country has the highest number of natural lakes in the world?",
          options: ["United States", "Canada", "Russia", "Brazil"],
          correctAnswer: 1
        },
        {
          questionText: "Which imaginary line of latitude divides the Earth into the Northern and Southern hemispheres?",
          options: ["Prime Meridian", "Equator", "Tropic of Cancer", "Tropic of Capricorn"],
          correctAnswer: 1
        }
      ]
    }
  },
  lifesciences: {
    beginner: {
      title: "Beginner Life Sciences",
      description: "Basic biology, human anatomy, and cell science.",
      questions: [
        {
          questionText: "Which organelle is widely referred to as the powerhouse of the cell?",
          options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Apparatus"],
          correctAnswer: 2
        },
        {
          questionText: "Which vital organ pumps blood throughout the human body?",
          options: ["Brain", "Heart", "Lungs", "Kidneys"],
          correctAnswer: 1
        },
        {
          questionText: "How many bones are typically present in a fully grown adult human body?",
          options: ["106", "206", "306", "406"],
          correctAnswer: 1
        }
      ]
    },
    medium: {
      title: "Intermediate Life Sciences",
      description: "Photosynthesis, heart chambers, and vitamins.",
      questions: [
        {
          questionText: "What primary pigment do plants use to absorb sunlight during photosynthesis?",
          options: ["Carotenoid", "Chlorophyll", "Anthocyanin", "Phycobilin"],
          correctAnswer: 1
        },
        {
          questionText: "How many chambers are there in a healthy human heart?",
          options: ["2", "3", "4", "5"],
          correctAnswer: 2
        },
        {
          questionText: "Which vitamin is synthesized when human skin is exposed directly to sunlight?",
          options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
          correctAnswer: 3
        }
      ]
    },
    hard: {
      title: "Advanced Life Sciences",
      description: "Deep genetics, physiology, and circulatory details.",
      questions: [
        {
          questionText: "What biological term describes the set of observable physical characteristics of an individual organism?",
          options: ["Genotype", "Phenotype", "Allele", "Chromosome"],
          correctAnswer: 1
        },
        {
          questionText: "Which of the following blood vessels carries highly oxygenated blood from the lungs back to the heart?",
          options: ["Pulmonary Artery", "Pulmonary Vein", "Aorta", "Vena Cava"],
          correctAnswer: 1
        }
      ]
    },
    miscellaneous: {
      title: "Miscellaneous Life Sciences",
      description: "Fun and strange biology facts from the animal kingdom.",
      questions: [
        {
          questionText: "Which sea creature is famous for having three hearts?",
          options: ["Octopus", "Dolphin", "Shark", "Blue Whale"],
          correctAnswer: 0
        },
        {
          questionText: "What is the largest organ in the human body?",
          options: ["Liver", "Brain", "Skin", "Lungs"],
          correctAnswer: 2
        }
      ]
    }
  },
  history: {
    beginner: {
      title: "Beginner History",
      description: "Important milestones, revolutions, and empires.",
      questions: [
        {
          questionText: "Who was the first President of the United States?",
          options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"],
          correctAnswer: 1
        },
        {
          questionText: "In which year did World War II officially end?",
          options: ["1918", "1939", "1945", "1950"],
          correctAnswer: 2
        },
        {
          questionText: "Which ancient civilization constructed the Colosseum in Rome?",
          options: ["Greek Empire", "Roman Empire", "Egyptian Empire", "Persian Empire"],
          correctAnswer: 1
        }
      ]
    },
    medium: {
      title: "Intermediate History",
      description: "Magna Carta, Cleopatra, and classic Renaissance art.",
      questions: [
        {
          questionText: "Who was the legendary Queen of ancient Egypt who formed alliances with Julius Caesar and Mark Antony?",
          options: ["Nefertiti", "Cleopatra", "Hatshepsut", "Sobekneferu"],
          correctAnswer: 1
        },
        {
          questionText: "Which historical charter was sealed in 1215 to limit the absolute power of the King of England?",
          options: ["Declaration of Independence", "Magna Carta", "Treaty of Versailles", "Bill of Rights"],
          correctAnswer: 1
        },
        {
          questionText: "Who is the legendary Renaissance artist who painted the ceiling of the Sistine Chapel?",
          options: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"],
          correctAnswer: 1
        }
      ]
    },
    hard: {
      title: "Advanced History",
      description: "Deep ancient Roman emperors and European plague eras.",
      questions: [
        {
          questionText: "Who was the official first Emperor of the Roman Empire, ruling from 27 BC until his death?",
          options: ["Julius Caesar", "Augustus", "Nero", "Caligula"],
          correctAnswer: 1
        },
        {
          questionText: "During which century did the devastating bubonic plague (Black Death) peak in Europe?",
          options: ["12th century", "13th century", "14th century", "15th century"],
          correctAnswer: 2
        }
      ]
    },
    miscellaneous: {
      title: "Miscellaneous History",
      description: "Fascinating historical stories, origins, and trivia.",
      questions: [
        {
          questionText: "Which ancient Mesopotamian civilization developed the first known written language, called cuneiform?",
          options: ["Egyptians", "Sumerians", "Indus Valley Civilization", "Mayans"],
          correctAnswer: 1
        },
        {
          questionText: "The French Revolution is widely marked as beginning with the storming of which prison fortress in 1789?",
          options: ["Bastille", "Conciergerie", "Temple", "Châtelet"],
          correctAnswer: 0
        }
      ]
    }
  }
};

// A fallback generic quiz generator in case an requested category doesn't have custom data
const getFallbackQuiz = (topic, level) => {
  return {
    title: `${topic.charAt(0).toUpperCase() + topic.slice(1)} - ${level.charAt(0).toUpperCase() + level.slice(1)} Quiz`,
    description: `A customized quiz testing your capability in ${topic} at the ${level} level.`,
    questions: [
      {
        questionText: `What is a basic concept in ${topic}?`,
        options: ["Concept A", "Concept B", "Concept C", "Concept D"],
        correctAnswer: 0
      },
      {
        questionText: `Which of the following is true for a ${level} level question?`,
        options: ["True statement", "False statement 1", "False statement 2", "False statement 3"],
        correctAnswer: 0
      }
    ]
  };
};

// POST /api/quiz/start
// Authenticates user and fetches/seeds the quiz for the specified topic and level
router.post("/start", protect, async (req, res) => {
  try {
    const { topic, level } = req.body;

    if (!topic || !level) {
      return res.status(400).json({ message: "Topic and level are required." });
    }

    const normalizedTopic = topic.toLowerCase().replace(/\s+/g, "");
    const normalizedLevel = level.toLowerCase().replace(/\s+/g, "");

    // 1. Check if the quiz is already in the database
    let quiz = await Quiz.findOne({ topic: normalizedTopic, level: normalizedLevel });

    // 2. If it does not exist, get questions from QUESTION_BANK (or use fallback) and seed it to MongoDB
    if (!quiz) {
      console.log(`Quiz not found for ${normalizedTopic} (${normalizedLevel}). Auto-seeding from question bank...`);
      
      let quizData;
      if (QUESTION_BANK[normalizedTopic] && QUESTION_BANK[normalizedTopic][normalizedLevel]) {
        quizData = QUESTION_BANK[normalizedTopic][normalizedLevel];
      } else {
        quizData = getFallbackQuiz(topic, level);
      }

      // Save to database
      quiz = await Quiz.create({
        topic: normalizedTopic,
        level: normalizedLevel,
        title: quizData.title,
        description: quizData.description,
        questions: quizData.questions,
        createdBy: req.user._id
      });
    }

    // 3. Return the quiz details
    res.status(200).json({
      message: "Quiz started successfully.",
      quiz: {
        id: quiz._id,
        topic: quiz.topic,
        level: quiz.level,
        title: quiz.title,
        description: quiz.description,
        questions: quiz.questions
      }
    });

  } catch (err) {
    console.error("Quiz start error:", err.message);
    res.status(500).json({ message: "Server error starting quiz. Please try again." });
  }
});

// GET /api/quiz/:id
// Retrieves a specific quiz from the database by its Object ID
router.get("/:id", protect, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found." });
    }
    res.status(200).json({ quiz });
  } catch (err) {
    console.error("Fetch quiz error:", err.message);
    res.status(500).json({ message: "Server error fetching quiz." });
  }
});

module.exports = router;
