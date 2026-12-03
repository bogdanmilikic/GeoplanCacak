import { faFacebook, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const DonjiDeo = () => {
  return (
    <div className="donjiDeoDiv">
      <menu style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
        {" "}
        <img
          src="GeoPlanLogo.png"
          style={{ width: "140px" }}
          alt="Nema slike"
        />
        <div>
          <button
            style={{
              border: "none",
              backgroundColor: "white",
              borderRadius: "25px",
              fontSize: "25px",
              height: "40px",
              width: "40px",
              color: "black",
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            <a
              href="https://www.facebook.com/people/Geoplan-%C4%8Ca%C4%8Dak-Geometar/100009283788972/?locale=sr_RS"
              target="blank"
              style={{ color: "black" }}
            >
              <FontAwesomeIcon icon={faFacebook} />
            </a>
          </button>
          <button
            style={{
              border: "none",
              backgroundColor: "white",
              borderRadius: "25px",
              fontSize: "25px",
              height: "40px",
              width: "40px",
              color: "black",
              marginLeft: "10px",
              cursor: "pointer",
            }}
          >
            <a
              href="https://rs.linkedin.com/company/geoplan-%C4%8Da%C4%8Dak"
              target="blank"
              style={{ color: "black" }}
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
          </button></div></menu></div>
  );
};
export default DonjiDeo;
