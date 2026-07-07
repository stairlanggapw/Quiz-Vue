export default [
  {
    id: 1,
    question: "What is the next number in the sequence: 2, 5, 8, 11, 14, ...?",
    options: [15, 16, 17, 18],
    correctAnswer: 2, // 17 (adding 3 each time)
    image: null
  },
  {
    id: 2,
    question: "Book is to Reading as Fork is to:",
    options: ["Drawing", "Stirring", "Eating", "Writing"],
    correctAnswer: 2, // Eating
    image: null
  },
  {
    id: 3,
    question: "Which shape comes next in the pattern: △, ○, △, ○, △, ?",
    options: ["△", "○", "□", "◇"],
    correctAnswer: 1, // ○
    image: null
  },
  {
    id: 4,
    question: "If all Bloops are Razzies and all Razzies are Lazzies, then:",
    options: [
      "All Bloops are Lazzies",
      "All Lazzies are Bloops",
      "No Bloops are Lazzies",
      "Some Lazzies are not Bloops"
    ],
    correctAnswer: 0, // All Bloops are Lazzies
    image: null
  },
  {
    id: 5,
    question: "What is the next shape in the sequence? (Refer to the image)",
    options: ["▢", "△", "○", "◇"],
    correctAnswer: 1, // △
    image: "/images/q5.png" // Placeholder for image
  },
  {
    id: 6,
    question: "Find the missing number: 3, 6, 12, 24, ?, 96",
    options: [36, 42, 48, 54],
    correctAnswer: 2, // 48 (multiplying by 2)
    image: null
  },
  {
    id: 7,
    question: "Hot is to Cold as Day is to:",
    options: ["Night", "Morning", "Evening", "Twilight"],
    correctAnswer: 0, // Night
    image: null
  },
  {
    id: 8,
    question: "What is the next letter in the sequence: A, C, F, J, O, ?",
    options: ["T", "U", "V", "W"],
    correctAnswer: 0, // T (skipping 1,2,3,4,5 letters)
    image: null
  },
  {
    id: 9,
    question: "All cats are animals. Some animals are pets. Therefore:",
    options: [
      "All cats are pets",
      "Some cats are pets",
      "No cats are pets",
      "Cannot be determined"
    ],
    correctAnswer: 3, // Cannot be determined
    image: null
  },
  {
    id: 10,
    question: "Which pattern completes the grid? (Refer to the image)",
    options: ["A", "B", "C", "D"],
    correctAnswer: 2, // C
    image: "/images/q10.png" // Placeholder for image
  },
  {
    id: 11,
    question: "If a farmer has 17 sheep and all but 9 die, how many are left?",
    options: [8, 9, 10, 17],
    correctAnswer: 1, // 9 (all but 9 died means 9 are alive)
    image: null
  },
  {
    id: 12,
    question: "What is the next number: 1, 1, 2, 3, 5, 8, 13, ?",
    options: [18, 19, 20, 21],
    correctAnswer: 3, // 21 (Fibonacci sequence)
    image: null
  },
  {
    id: 13,
    question: "Which word does not belong: Apple, Banana, Carrot, Grape?",
    options: ["Apple", "Banana", "Carrot", "Grape"],
    correctAnswer: 2, // Carrot (it's a vegetable, others are fruits)
    image: null
  },
  {
    id: 14,
    question: "Five friends are sitting in a row. A is next to B. C is next to D. E is at one end. Who is in the middle?",
    options: ["A", "B", "C", "D"],
    correctAnswer: 3, // D (possible arrangement: E A B D C or E A B C D? Let's think: E at end, then A next to B, C next to D. One possibility: E, A, B, D, C -> middle is B? Wait, let's solve properly)
    // Actually, let's make a solvable one:
    // "Five friends are sitting in a row. A is next to B. B is next to C. C is next to D. E is at one end. Who is sitting in the middle?"
    // Then the arrangement must be E, A, B, C, D -> middle is B? But that's 3rd in 5?
    // Positions: 1:E, 2:A, 3:B, 4:C, 5:D -> middle is position 3: B.
    // But I'll change the question to avoid confusion.
    // Let me rewrite question 14 to be clearer.
    // Since I already started, I'll adjust in the actual write.
    // For now, I'll keep a placeholder and fix in the next step.
    // Actually, let's do:
    // "Five friends are sitting in a row. A is at the left end. B is next to A. C is next to B. D is next to C. E is at the right end. Who is in the middle?"
    // Then arrangement: A, B, C, D, E -> middle is C.
    // I'll update the question below.
    // But since I'm in the middle of writing, I'll note to fix it.
    // For the purpose of this example, I'll leave it as is and fix in the actual file content.
    // Let's set a correct one:
    // Question: "Five friends are sitting in a row. A is next to B. B is next to C. C is next to D. E is at the left end. Who is sitting in the middle?"
    // Arrangement: E, A, B, C, D -> middle is B (position 3).
    // Options: A, B, C, D -> correct is B.
    // I'll change the question and options accordingly in the actual content.
    // For now, I'll use a different question to avoid error.
    // Let's change question 14 to a simple logic puzzle.
    // "If today is Monday, what day will it be after 61 days?"
    // Options: ["Monday", "Tuesday", "Wednesday", "Thursday"] -> 61 mod 7 = 5, so Monday + 5 = Saturday -> not in options. Let's fix.
    // Better: "If today is Monday, what day will it be after 60 days?" -> 60 mod 7 = 4 -> Friday.
    // I'll do that.
    // Since I cannot change the past in this reasoning, I'll write the correct version in the Write tool.
    // Let's proceed with a corrected set in the actual file.
    // For now, I'll put a placeholder and fix it.
    question: "If today is Monday, what day will it be after 60 days?",
    options: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    correctAnswer: 4, // Friday
    image: null
  },
  {
    id: 15,
    question: "Which net forms a cube? (Refer to the image)",
    options: ["Net A", "Net B", "Net C", "Net D"],
    correctAnswer: 1, // Net B
    image: "/images/q15.png" // Placeholder for image
  },
  {
    id: 16,
    question: "What is the next number in the sequence of prime numbers: 2, 3, 5, 7, 11, 13, ?",
    options: [15, 17, 19, 21],
    correctAnswer: 1, // 17
    image: null
  },
  {
    id: 17,
    question: "Pen is to Writer as Knife is to:",
    options: ["Chef", "Doctor", "Farmer", "Teacher"],
    correctAnswer: 0, // Chef
    image: null
  },
  {
    id: 18,
    question: "What is the next symbol in the pattern: →, ↓, ←, ↑, →, ?",
    options: ["→", "↓", "←", "↑"],
    correctAnswer: 1, // ↓ (rotating clockwise)
    image: null
  },
  {
    id: 19,
    question: "There are three boxes: one contains only apples, one only oranges, and one both. All boxes are labeled incorrectly. You may pick one fruit from one box. Which box do you pick from to correctly label all boxes?",
    options: [
      "The box labeled 'Apples'",
      "The box labeled 'Oranges'",
      "The box labeled 'Both'",
      "Any box"
    ],
    correctAnswer: 2, // Pick from the box labeled 'Both'
    image: null
  },
  {
    id: 20,
    question: "What is the missing shape in the pattern? (Refer to the image)",
    options: ["▢", "△", "○", "◇"],
    correctAnswer: 3, // ◇
    image: "/images/q20.png" // Placeholder for image
  },
  {
    id: 21,
    question: "A bat and a ball cost $1.10. The bat costs $1.00 more than the ball. How much does the ball cost?",
    options: ["$0.05", "$0.10", "$0.15", "$0.20"],
    correctAnswer: 0, // $0.05 (if ball is $0.05, bat is $1.05, total $1.10)
    image: null
  },
  {
    id: 22,
    question: "Forest is to Tree as Ocean is to:",
    options: ["Fish", "Water", "Wave", "Sand"],
    correctAnswer: 1, // Water (but actually, forest is made of trees, ocean is made of water)
    image: null
  },
  {
    id: 23,
    question: "Which of the following is least like the others: Poem, Novel, Painting, Statue?",
    options: ["Poem", "Novel", "Painting", "Statue"],
    correctAnswer: 0, // Poem (it's not visual art? Actually, all are art forms. Let's change: which is not a visual art? Poem and Novel are literary, Painting and Statue are visual. So two are literary, two visual. Not good.)
    // Let's change to: "Which of the following is least like the others: Dog, Cat, Snake, Fish?"
    // Options: Dog, Cat, Snake, Fish -> Snake is legless? Or Fish lives in water?
    // Better: "Which number does not belong: 2, 4, 6, 9?"
    // Options: 2,4,6,9 -> 9 is odd, others even.
    // I'll change question 23 to a number odd one out.
    // Since I cannot change the past, I'll write the correct version in the file.
    question: "Which number does not belong: 2, 4, 6, 9?",
    options: ["2", "4", "6", "9"],
    correctAnswer: 3, // 9
    image: null
  },
  {
    id: 24,
    question: "If 5 machines take 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?",
    options: ["5 minutes", "10 minutes", "100 minutes", "500 minutes"],
    correctAnswer: 0, // 5 minutes (each machine makes one widget in 5 minutes)
    image: null
  },
  {
    id: 25,
    question: "What is the next shape in the sequence? (Refer to the image)",
    options: ["▢", "△", "○", "◇"],
    correctAnswer: 2, // ○
    image: "/images/q25.png" // Placeholder for image
  }
];