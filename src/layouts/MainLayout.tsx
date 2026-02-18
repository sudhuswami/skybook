import { Outlet, Link } from "react-router-dom";

const MainLayout = () => {
  return (
    <div>
      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <Link to="/search" style={styles.logo}>
            ✈ SkyBook
          </Link>

          <nav style={styles.nav}>
            <Link to="/search" style={styles.navLink}>
              Search
            </Link>
            <Link to="/booking/flights" style={styles.navLink}>
              Booking
            </Link>
          </nav>
        </div>
      </header>

      {/* PAGE CONTENT */}
      <main style={styles.main}>
        <div style={styles.container}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

const styles = {
  header: {
    width: "100%",
    background: "linear-gradient(90deg,#1e3a8a,#2563eb)",
    padding: "16px 0",
  },

  headerContent: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
  },

  logo: {
    color: "white",
    textDecoration: "none",
    fontWeight: 700,
    fontSize: "20px",
  },

  nav: {
    display: "flex",
    gap: "30px",
  },

  navLink: {
    color: "white",
    textDecoration: "none",
    fontWeight: 500,
  },

  main: {
    padding: "40px 20px",
  },

  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
};

export default MainLayout;
