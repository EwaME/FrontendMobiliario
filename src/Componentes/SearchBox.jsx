function SearchBox({ value, onChange, placeholder = "Buscar..." }) {
    return (
        <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
        />
        </div>
    );
}

export default SearchBox;
