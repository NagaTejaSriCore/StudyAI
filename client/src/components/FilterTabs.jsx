
function FilterTabs({ activeFilter, onFilterChange }) {
  const filters = [
    "All",
    "Pending",
    "In-Progress",
    "Completed",
  ];

  return (
    <div className="filter-tabs">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={
            activeFilter === filter ? "active-filter" : ""
          }
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

export default FilterTabs;
