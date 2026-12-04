const alertStyles = {
    error: {
      icon: "☹",
      backgroundColor: "#f8c6c6",
      message: "This is error alert box",
    },
    warning: {
      icon: "⚠",
      backgroundColor: "#f9d8c8",
      message: "This is a warning alert box",
    },
    info: {
      icon: "ⓘ",
      backgroundColor: "#faedc7",
      message: "This is an info alert box",
    },
    success: {
      icon: "✓",
      backgroundColor: "#c9f5cc",
      message: "This is a success alert box",
    },
  };
  
  function Alert({ type }) {
    const alert = alertStyles[type];
  
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "calc(100% - 48px)",
          maxWidth: "1200px",
          margin: "40px auto",
          boxSizing: "border-box",
          gap: "24px",
          padding: "24px 28px",
          marginBottom: "16px",
          borderRadius: "18px",
          backgroundColor: alert.backgroundColor,
          color: "#444",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        <span style={{ fontSize: "30px" }}>{alert.icon}</span>
        <span>{alert.message}</span>
      </div>
    );
  }
  
  export default Alert;