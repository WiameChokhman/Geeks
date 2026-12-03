export default function CelebrityCard({
  title,
  imageUrl,
  description,
  buttonLabel,
  buttonUrl,
}) {
  return (
    <div className="max-w-md bg-white border border-gray-200 shadow-sm rounded-lg overflow-hidden">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-72 object-cover"
      />

      <div className="p-6 text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          {title}
        </h2>

        <p className="text-gray-600 text-sm leading-relaxed mb-5">
          {description}
        </p>

        <a
          href={buttonUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2 rounded transition-colors"
        >
          {buttonLabel}
        </a>
      </div>
    </div>
  );
}