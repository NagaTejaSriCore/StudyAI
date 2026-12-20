
function FilterTabs({ activeFilter, onFilterChange }) {
  const filters = [
    { label: "All", value: "All" },
    { label: "Pending", value: "pending" },
    { label: "In-Progress", value: "in-progress" },
    { label: "Completed", value: "completed" },
  ];

  return (
    <div className="filter-tabs">
      {filters.map((item) => (
        <button
          key={item.value}
          onClick={() => onFilterChange(item.value)}
          className={
            activeFilter === item.value ? "active-filter" : ""
          }
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default FilterTabs;
