export default function PlanetsList({ planets }) {
  return (
    <ul className="max-w-md mx-auto bg-white border border-gray-200 rounded-lg divide-y divide-gray-200 shadow-sm">
      {planets.map((planet) => (
        <li
          key={planet}
          className="p-4 text-gray-800 font-medium hover:bg-gray-50 transition-colors"
        >
          {planet}
        </li>
      ))}
    </ul>
  );
}