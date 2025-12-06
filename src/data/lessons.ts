export interface Lesson {
  id: number;
  title: string;
  subtitle: string;
  color: string;
  description: string;
  questions: Question[];
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const lessons: Lesson[] = [
  {
    id: 1,
    title: 'Creation',
    subtitle: 'God Makes the World',
    color: 'bg-treasure-green',
    description: 'Learn about how God created the heavens and the earth in six days.',
    questions: [
      {
        id: 1,
        question: 'How many days did God take to create the world?',
        options: ['5 days', '6 days', '7 days', '10 days'],
        correctAnswer: 1,
        explanation: 'God created the world in 6 days and rested on the 7th day.',
      },
      {
        id: 2,
        question: 'What did God create on the first day?',
        options: ['Animals', 'Light', 'Trees', 'Fish'],
        correctAnswer: 1,
        explanation: 'God said "Let there be light" and there was light on the first day.',
      },
      {
        id: 3,
        question: 'What did God create humans from?',
        options: ['Water', 'Dust of the ground', 'Fire', 'Clouds'],
        correctAnswer: 1,
        explanation: 'God formed man from the dust of the ground and breathed life into him.',
      },
    ],
  },
  {
    id: 2,
    title: 'Eden',
    subtitle: 'The First Family on Earth',
    color: 'bg-treasure-blue',
    description: 'Discover the beautiful Garden of Eden where Adam and Eve lived.',
    questions: [
      {
        id: 1,
        question: 'Who was the first man created by God?',
        options: ['Noah', 'Adam', 'Abraham', 'Moses'],
        correctAnswer: 1,
        explanation: 'Adam was the first man God created.',
      },
      {
        id: 2,
        question: 'What was the name of the garden where Adam and Eve lived?',
        options: ['Garden of Hope', 'Garden of Eden', 'Garden of Peace', 'Garden of Joy'],
        correctAnswer: 1,
        explanation: 'Adam and Eve lived in the beautiful Garden of Eden.',
      },
      {
        id: 3,
        question: 'Who was created from Adam\'s rib?',
        options: ['Eve', 'Sarah', 'Mary', 'Ruth'],
        correctAnswer: 0,
        explanation: 'God created Eve from Adam\'s rib to be his companion.',
      },
    ],
  },
  {
    id: 3,
    title: 'Adam & Eve',
    subtitle: 'Sin Enters the World',
    color: 'bg-treasure-red',
    description: 'Learn about how sin entered the world through Adam and Eve.',
    questions: [
      {
        id: 1,
        question: 'What fruit were Adam and Eve forbidden to eat?',
        options: ['Apple', 'Orange', 'Fruit from the tree of knowledge', 'Banana'],
        correctAnswer: 2,
        explanation: 'They were forbidden to eat from the tree of knowledge of good and evil.',
      },
      {
        id: 2,
        question: 'Who tempted Eve to eat the forbidden fruit?',
        options: ['An angel', 'A serpent', 'A bird', 'Adam'],
        correctAnswer: 1,
        explanation: 'The serpent (Satan) tempted Eve to disobey God.',
      },
      {
        id: 3,
        question: 'What happened after Adam and Eve ate the forbidden fruit?',
        options: ['They became kings', 'They were sent out of the garden', 'Nothing happened', 'They became invisible'],
        correctAnswer: 1,
        explanation: 'God sent them out of the Garden of Eden as consequence of their sin.',
      },
    ],
  },
  {
    id: 4,
    title: 'Jesus',
    subtitle: 'The Only Way to God',
    color: 'bg-treasure-purple',
    description: 'Learn about Jesus, the Son of God, who came to save us.',
    questions: [
      {
        id: 1,
        question: 'Who is Jesus?',
        options: ['A prophet only', 'The Son of God', 'An angel', 'A regular person'],
        correctAnswer: 1,
        explanation: 'Jesus is the Son of God who came to save mankind.',
      },
      {
        id: 2,
        question: 'Where was Jesus born?',
        options: ['Jerusalem', 'Bethlehem', 'Nazareth', 'Egypt'],
        correctAnswer: 1,
        explanation: 'Jesus was born in Bethlehem in a manger.',
      },
      {
        id: 3,
        question: 'Who were Jesus\'s earthly parents?',
        options: ['Adam and Eve', 'Mary and Joseph', 'Abraham and Sarah', 'David and Bathsheba'],
        correctAnswer: 1,
        explanation: 'Mary was Jesus\'s mother and Joseph was His earthly father.',
      },
    ],
  },
  {
    id: 5,
    title: 'Jesus',
    subtitle: 'His Sufferings & Death',
    color: 'bg-treasure-orange',
    description: 'Understand why Jesus suffered and died for our sins.',
    questions: [
      {
        id: 1,
        question: 'Why did Jesus die on the cross?',
        options: ['He was a criminal', 'To save us from our sins', 'He was weak', 'He made a mistake'],
        correctAnswer: 1,
        explanation: 'Jesus died on the cross to save us from our sins because He loves us.',
      },
      {
        id: 2,
        question: 'Who betrayed Jesus?',
        options: ['Peter', 'John', 'Judas', 'Thomas'],
        correctAnswer: 2,
        explanation: 'Judas Iscariot betrayed Jesus for 30 pieces of silver.',
      },
      {
        id: 3,
        question: 'What did Jesus carry to Calvary?',
        options: ['A sword', 'A cross', 'A shield', 'A flag'],
        correctAnswer: 1,
        explanation: 'Jesus carried the cross to Calvary where He was crucified.',
      },
    ],
  },
  {
    id: 6,
    title: 'Jesus',
    subtitle: 'His Victory & Resurrection',
    color: 'bg-treasure-yellow',
    description: 'Celebrate the resurrection of Jesus Christ!',
    questions: [
      {
        id: 1,
        question: 'How many days after His death did Jesus rise again?',
        options: ['1 day', '3 days', '7 days', '40 days'],
        correctAnswer: 1,
        explanation: 'Jesus rose from the dead on the third day, just as He promised.',
      },
      {
        id: 2,
        question: 'Who was the first person to see Jesus after He rose?',
        options: ['Peter', 'John', 'Mary Magdalene', 'Thomas'],
        correctAnswer: 2,
        explanation: 'Mary Magdalene was the first to see the risen Jesus at the tomb.',
      },
      {
        id: 3,
        question: 'What did the resurrection prove about Jesus?',
        options: ['He was a good teacher', 'He has power over death', 'He was lucky', 'He was just a man'],
        correctAnswer: 1,
        explanation: 'The resurrection proved that Jesus has power over death and is truly the Son of God.',
      },
    ],
  },
  {
    id: 7,
    title: 'Jesus',
    subtitle: 'His Ascension to Heaven',
    color: 'bg-treasure-blue',
    description: 'Learn about Jesus ascending to heaven and His promise to return.',
    questions: [
      {
        id: 1,
        question: 'Where did Jesus go after appearing to His disciples for 40 days?',
        options: ['To another country', 'To heaven', 'To the desert', 'To the temple'],
        correctAnswer: 1,
        explanation: 'Jesus ascended to heaven to sit at the right hand of God the Father.',
      },
      {
        id: 2,
        question: 'What did Jesus promise before He ascended?',
        options: ['He would never return', 'He would send the Holy Spirit', 'He would forget them', 'Nothing'],
        correctAnswer: 1,
        explanation: 'Jesus promised to send the Holy Spirit to guide and comfort His followers.',
      },
      {
        id: 3,
        question: 'Will Jesus return to earth one day?',
        options: ['No, never', 'Yes, He promised to return', 'Maybe', 'Only in dreams'],
        correctAnswer: 1,
        explanation: 'Yes! Jesus promised that He will return again to take His followers to be with Him forever.',
      },
    ],
  },
];
