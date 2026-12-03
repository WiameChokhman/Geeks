import CelebrityCard from "./components/CelebrityCard";
import PlanetsList from "./components/PlanetsList";

const celebrities = [
  {
    title: "Bob Dylan",
    imageUrl:
      "https://miro.medium.com/max/4800/1*_EDEWvWLREzlAvaQRfC_SQ.jpeg",
    buttonLabel: "Go to Wikipedia",
    buttonUrl: "https://en.wikipedia.org/wiki/Bob_Dylan",
    description:
      "Bob Dylan is an American singer, songwriter and cultural icon who has influenced music for more than five decades.",
  },
  {
    title: "Paul McCartney",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Paul_McCartney_in_October_2018.jpg/240px-Paul_McCartney_in_October_2018.jpg",
    buttonLabel: "Go to Wikipedia",
    buttonUrl: "https://en.wikipedia.org/wiki/Paul_McCartney",
    description:
      "Paul McCartney is an English singer, songwriter, and musician best known as a member of the Beatles.",
  },
];

const planets = [
  "Mars",
  "Venus",
  "Jupiter",
  "Earth",
  "Saturn",
  "Neptune",
];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 space-y-12">
      {/* Exercise 1: Celebrity Cards */}
      <section className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Exercise 1: Celebrity Cards
        </h1>
        <div className="flex flex-wrap justify-center gap-6">
          {celebrities.map((celebrity) => (
            <CelebrityCard
              key={celebrity.title}
              title={celebrity.title}
              imageUrl={celebrity.imageUrl}
              description={celebrity.description}
              buttonLabel={celebrity.buttonLabel}
              buttonUrl={celebrity.buttonUrl}
            />
          ))}
        </div>
      </section>

      {/* Exercise 2: Planets List */}
      <section className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Exercise 2: Planets List
        </h1>
        <PlanetsList planets={planets} />
      </section>
    </div>
  );
}