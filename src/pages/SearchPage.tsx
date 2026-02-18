import SearchWidget from "../components/search/SearchWidget";

const SearchPage = () => {
  return (
    <div style={styles.wrapper}>
        <div style={styles.card}>
            <SearchWidget />
        </div>
    </div>
  );
};

export default SearchPage;


const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
  },

  card: {
    width: "100%",
    maxWidth: "900px",
    background: "white",
    padding: "40px",
    borderRadius: "18px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
  },
};
