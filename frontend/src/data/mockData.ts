export type Article = {
  id: string;
  title: string;
  description: string;
  author: string;
  image: string;
  popular: boolean;
};

export type ArticleRecommendation = {
  id: string;
  title: string;
  author: string;
};

export type ArticleDetail = {
  id: string;
  title: string;
  image: string;
  author: string;
  publicationDate: string;
  recommendations: ArticleRecommendation[];
  content: string[];
};

export type Creator = {
  id: string;
  name: string;
  avatar: string;
  articles: number;
};

export const mockArticles: Article[] = [
  {
    id: "9-tested-tips-to-improve-your-wellbeing-and-quality-of-life",
    title: "9 tested tips to improve your wellbeing and quality of life",
    description:
      "Nine practical and proven habits to strengthen mental and physical wellbeing every day.",
    author: "John Adams",
    image:
      "https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793573355712-0.png",
    popular: true,
  },
];

export const mockCreators: Creator[] = [
  {
    id: "1",
    name: "Naomi",
    avatar:
      "https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793228777955-0.jpeg",
    articles: 96,
  },
  {
    id: "2",
    name: "Andrii",
    avatar:
      "https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793228778019-2.jpeg",
    articles: 54,
  },
  {
    id: "3",
    name: "Emma",
    avatar:
      "https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793228777985-1.jpeg",
    articles: 73,
  },
  {
    id: "4",
    name: "Max",
    avatar:
      "https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793228890313-0.jpeg",
    articles: 48,
  },
  {
    id: "5",
    name: "Tony",
    avatar:
      "https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793228890328-1.jpeg",
    articles: 31,
  },
  {
    id: "6",
    name: "Tailor",
    avatar:
      "https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793228890347-2.jpeg",
    articles: 42,
  },
];

export const articleDetails: ArticleDetail[] = [
  {
    id: "9-tested-tips-to-improve-your-wellbeing-and-quality-of-life",
    title: "9 tested tips to improve your wellbeing and quality of life",
    image:
      "https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793573355712-0.png",
    author: "John Adams",
    publicationDate: "01. 15. 2025",
    recommendations: [
      {
        id: "r1",
        title: "when Anxiety Feels Like a Room With No Doors",
        author: "Clark",
      },
      {
        id: "r2",
        title: "when Anxiety Feels Like a Room With No Doors",
        author: "Clark",
      },
      {
        id: "r3",
        title: "when Anxiety Feels Like a Room With No Doors",
        author: "Clark",
      },
    ],
    content: [
      "If you are a person who makes sure in work and other matters and pays no attention to your health and wellbeing, you must wake up by now from the fact that this is not healthy behavior.",
      "According to a psychologist, self wellbeing and exercise gives your body and brain small benefits of managing stress, depression, and anxiety. True wellbeing comes with balance, consistency and awareness.",
      "Here are nine effective and tested ways that can help you improve your wellbeing:",
      "1. Take Proper Sleep",
      "It may seem to be the most common advice, but just because most of the people don't follow the basic step towards their wellbeing. Our body needs proper sleep and rest to heal and be ready to function properly. The healing is essential for physical and mental activity throughout the day.",
      "Sufficient sleep regulates the hormones that are actively related to our mood and emotions. Most often when your brain refreshed and functioning balance, chances are high that your body loses in fighting low mood, stress, and all body needs energy for this nature of life. Don’t skip rest, your body and mind need it.",
      "2. Eat Balanced Diet",
      "Sleep alone is not going to give you the required benefits. You need to eat healthy and balanced diet and ensure your body receives enough amount of nutrition. The food you consume determines how healthy your inner system is. However, if your body is absorbing less nutrients your overall health has detrimental risks such as stressors and illness.",
      "When your body lacks essential nutrients, it starts to suffer. Health problems, memory, your body facing emotional issues are most likely highlighted when experts suggest that you should eat fruits and vegetables in sufficient amount. Moreover, eating low sugar diet can strengthen your heart. Try to avoid salty, sugary and processed foods while possible.",
      "3. Expose your Body to Sunlight",
      "Vitamin D deficiency leads to severe problems such as hard seasonal affective disorder or SAD. When you expose to sunlight, it creates increase in endocrine that are often happiness hormones that is responsible for the productivity of the brain.",
      "So, take some time out of your routine and spend some time in sunlight. But make sure you wear sunscreen to prevent sunburn.",
      "4. Deal with Stress",
      "A busy schedule with deadlines would stress increasing; however, it is definitely possible to deal with it. It is very important to learn to deal with stress in smart and effective way. For this, try out all the situations that causes stress. If your stress is unmanageable, make down the causes or reasons as well as what actions can you take to improve your reaction, mood and prevent stress all over.",
      "5. Exercise Daily",
      "When you remain physical active and exercise daily, your health has improving in your entire body. With the increased blood flow, the number of oxygen increases and your feel more energetic, fresh and mentally active.",
      "Exercise also helps with quality of life mentally as well as your whole body. Exercise not only can affect your body, but can’t let your mind healthy as well. You don’t need to join expensive gym for that. A simple walk with your feet or daily morning walk is more than sufficient. The important thing is to make it a daily habit.",
      "In addition to your mental health, exercise strengthens your bones and muscles that prevent you from a another type of personal injuries during workout or running your daily errands.",
      "6. Stay Away from Smoking and Alcohol",
      "If you keep drinking and smoking, no matter how much you spend on your health and how hard you try, your efforts are going to be wasted.",
      "Avoid smoking and drinking to ensure you lead a healthy life.",
      "7. Be Social as much as You Can",
      "Isolation and lack of communication are the two biggest reasons for depression, mental and physical illnesses. No matter how busy your family are, you have to spend quality time with your loved ones and socialize with them.",
      "A human race stay healthy with social interaction with other people. Communicating with others gives the chance level by your values and gives you new things to discuss and ideas from your daily life while maintaining your own thought process. Everyone needs quality and relationship that fulfilled only when you socialize with others.",
      "8. Find and Practice New Hobbies",
      "Hobby helps us mentally and physically. Whether you likes painting, reading books, watching movie, cooking, or your own little things this helps to improve your emotional wellbeing. It also keeps the work and daily life pressure off your brain, finding new hobbies is great for distracting your brain and boost your mood.",
      "9. Learn to Live in the Present",
      "The biggest reason for exploring anxiety and stress, depression or anxiety are when person remains stuck in past events or negative surroundings and they focus on things this most certainly that the happiness but make the person miss opportunities and movement tries to offer.",
      "Learn to live in the present moment and try not to think too much about the future.",
      "It’s simple but changeful.",
      "Don’t take life too seriously. The who can not happy, and there are always moments to keep calm and move forward by your own peace, so your heart doesn’t overwork every time. According to many old sayings, children laugh 300 times a day while adults laugh 3 times a day.",
      "Staying happy and laughing more is essential for a quality life.",
    ],
  },
];

export const mockDataNotice =
  "Temporary mock data for UI-only implementation; replace with backend-driven state per ТЗ integration step.";
