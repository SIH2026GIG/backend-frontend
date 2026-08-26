export const workers = [
  { name: "Ramesh Kumar", rating: 4.8, reviews: 120, phone: "+91 98765 43210" },
  { name: "Suresh Patel", rating: 4.7, reviews: 95, phone: "+91 91234 56789" },
  { name: "Anita Sharma", rating: 4.9, reviews: 140, phone: "+91 99887 66554" },
  { name: "Vikram Singh", rating: 4.6, reviews: 80, phone: "+91 90909 80808" },
];

export function getRandomWorker() {
  return workers[Math.floor(Math.random() * workers.length)];
}
