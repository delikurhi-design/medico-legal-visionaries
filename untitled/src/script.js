const articles = [
  {
    title: "Legal Aspects of End-of-Life Care",
    author: "Dr. A. Mahani",
    year: 2024
  },
  {
    title: "Informed Consent in Oncology Practice",
    author: "Dr. T. Singh",
    year: 2025
  },
  {
    title: "Ethical Challenges in Telemedicine",
    author: "Dr. N. Verma",
    year: 2025
  },
  {
    title: "Medical Negligence in India: A Review",
    author: "Dr. P. Rao",
    year: 2023
  }
];

const container = document.getElementById("articles");
function displayArticles(list) {
  container.innerHTML = "";
  list.forEach((a) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h4 class="text-xl font-semibold mb-2 text-blue-800">${a.title}</h4>
                      <p class="text-gray-700 mb-1"><strong>Author:</strong> ${a.author}</p>
                      <p class="text-gray-600 text-sm">Year: ${a.year}</p>`;
    container.appendChild(card);
  });
}
displayArticles(articles);

document.getElementById("search").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(query) ||
      a.author.toLowerCase().includes(query)
  );
  displayArticles(filtered);
});
