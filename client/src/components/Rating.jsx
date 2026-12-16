const Rating = ({ value, numReviews }) => {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex items-center gap-1 text-yellow-500 text-sm">
      {stars.map((s) => (
        <span key={s}>
          {value >= s ? "★" : value >= s - 0.5 ? "★" : "☆"}
        </span>
      ))}
      {numReviews !== undefined && (
        <span className="text-gray-500 ml-1">({numReviews})</span>
      )}
    </div>
  );
};

export default Rating;
