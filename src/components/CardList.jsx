import Card from "./Card";

const cardsData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80",
    badge: "Popular",
    title: "Web Development",
    description:
      "Master HTML, CSS, and JavaScript to build modern, responsive websites from scratch. Start your journey into the world of frontend development.",
    stars: 5,
    reviews: 2480,
    buttonText: "Start Learning",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
    badge: "Trending",
    title: "Mobile Development",
    description:
      "Build cross-platform iOS and Android apps using React Native. Learn to create smooth, native-feeling mobile experiences.",
    stars: 4,
    reviews: 1875,
    buttonText: "Start Learning",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80",
    badge: "New",
    title: "UI/UX Design",
    description:
      "Design beautiful, user-centered interfaces using Figma. Understand user psychology, wireframing, and prototyping principles.",
    stars: 5,
    reviews: 1340,
    buttonText: "Start Learning",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&q=80",
    badge: "Best Seller",
    title: "Data Science",
    description:
      "Explore Python, Pandas, and machine learning to turn raw data into powerful insights and predictive models.",
    stars: 4,
    reviews: 3102,
    buttonText: "Start Learning",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80",
    badge: "Hot",
    title: "Cloud Computing",
    description:
      "Get hands-on with AWS, Azure, and Google Cloud. Deploy scalable, secure, and resilient cloud-based applications.",
    stars: 4,
    reviews: 987,
    buttonText: "Start Learning",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80",
    badge: "Advanced",
    title: "Cybersecurity",
    description:
      "Learn ethical hacking, network defense, and security protocols. Protect systems from modern threats and vulnerabilities.",
    stars: 5,
    reviews: 762,
    buttonText: "Start Learning",
  },
    {
    id: 6,
    image: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWFjaGluZSUyMGxlYXJuaW5nfGVufDB8fDB8fHww",
    badge: "Latest",
    title: "Machine Learning",
    description:
      "Learn algorithms, build predictive models, analyze data, and create intelligent systems using modern machine learning tools.",
    stars: 5,
    reviews: 1087,
    buttonText: "Start Learning",
  },
    {
    id: 6,
    image: "https://plus.unsplash.com/premium_photo-1663100722417-6e36673fe0ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8RXRoaWNhbCUyMEhhY2tpbmd8ZW58MHx8MHx8fDA%3D",
    badge: "Dangerous",
    title: "Hacking",
    description:
      "Explore dark side of technology, uncover vulnerabilities, and simulate powerful cyber attacks in safe learning environments.",
    stars: 5,
    reviews: 7057,
    buttonText: "Start Learning",
  },
];

function CardList() {
  return (
    <div className="card-container">
      {cardsData.map((card) => (
        <Card
          key={card.id}
          image={card.image}
          badge={card.badge}
          title={card.title}
          description={card.description}
          stars={card.stars}
          reviews={card.reviews}
          buttonText={card.buttonText}
        />
      ))}
    </div>
  );
}

export default CardList;