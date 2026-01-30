const SearchBar = ({ onSearch }) => {
  return (
    <input
      placeholder="Search employees..."
      onChange={(e) => onSearch(e.target.value)}
      style={{
        marginBottom: 12,
        padding: 8,
        width: 280,
        borderRadius: 6,
        border: "1px solid #ccc",
      }}
    />
  );
};

export default SearchBar;
