import { Outlet, useLocation, Link } from "react-router-dom";

const steps = [
  { name: "Flights", path: "/booking/flights" },
  { name: "Passenger", path: "/booking/passenger" },
  { name: "Extras", path: "/booking/extras" },
  { name: "Checkout", path: "/booking/payment" },
];

const BookingLayout = () => {
  const location = useLocation();
  const isConfirmationPage = location.pathname.includes("/booking/confirmation");
  const currentStepIndex = steps.findIndex((step) =>
    location.pathname.includes(step.path)
  );

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        {/* Progress Steps */}
        {!isConfirmationPage && (
        <div style={styles.stepsContainer}>
          {steps.map((step, index) => {
            const isActive = location.pathname.includes(step.path);
            const isCompleted = index < currentStepIndex;
            return (
              <Link
                key={step.name}
                to={step.path}
                style={{
                  ...styles.step,
                  ...(isActive ? styles.activeStep : {}),
                }}
              >
                <div style={{
                      ...styles.stepCircle,
                      ...(isCompleted ? styles.completedCircle : {}),
                    }}
                  >
                    {isCompleted ? "✔" : index + 1}
                  </div>
                <span>{step.name}</span>
              </Link>
            );
          })}
        </div>
        )}
        {/* Page Content */}
        <div style={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
  },

  card: {
    width: "100%",
    maxWidth: "1000px",
    background: "white",
    borderRadius: "16px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
    padding: "30px",
  },

  stepsContainer: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "30px",
    borderBottom: "1px solid #eee",
    paddingBottom: "20px",
  },

  step: {
    textDecoration: "none",
    color: "#64748b",
    fontSize: "14px",
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  activeStep: {
    color: "#2563eb",
    fontWeight: 600,
  },

  stepCircle: {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    background: "#e2e8f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: 600,
  },

  content: {
    marginTop: "10px",
  },

  completedCircle: {
  background: "#16a34a",
  color: "white",
},

};

export default BookingLayout;
