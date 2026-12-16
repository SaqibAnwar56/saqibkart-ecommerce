import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const SearchBox = () => {
  const [searchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const navigate = useNavigate();

  useEffect(() => {
    setKeyword(searchParams.get("keyword") || "");
  }, [searchParams]);

  const submitHandler = (e) => {
    e.preventDefault();
    const value = keyword.trim();
    navigate(value ? `/?keyword=${encodeURIComponent(value)}` : "/");
  };

  return (
    <form onSubmit={submitHandler} className="flex-1 max-w-md mx-auto">
      <div className="flex">
        <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Search products..." aria-label="Search products" className="w-full px-3 py-1.5 rounded-l-md text-gray-800 text-sm outline-none" />
        <button type="submit" className="bg-blue-800 px-4 rounded-r-md text-sm text-white">Search</button>
      </div>
    </form>
  );
};
export default SearchBox;
