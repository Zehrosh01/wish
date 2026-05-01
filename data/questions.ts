export type Question = {
  id: number;
  question: string;
  answer: string[];
  hint?: string;
};

export const questions: Question[] = [
  {
    id: 1,
    question: "I used to call u by a certain name but tu chidti h..😒",
    answer: ["Nisha"],
    hint: "wohh hai nisha.",
  },
  {
    id: 2,
    question: "Sabse acha kaun hh? 🥱",
    answer: ["Goldy"], // Replace with your actual phrase
    hint: "Mera ghar ka naam.",
  },
  {
    id: 3,
    question: "25% coal kiske state se aata h? 😉",
    answer: ["Murgi"],
    hint: "kal maine chickku korma khaya",
  }
];