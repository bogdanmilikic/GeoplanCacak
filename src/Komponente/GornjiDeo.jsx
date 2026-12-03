import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faLanguage } from "@fortawesome/free-solid-svg-icons";
import Switch from "react-switch";
import ReactCountryFlag from "react-country-flag";
import Prevodilac from "./Prevodilac";


const GornjiDeo = ({ aktivno,
  setAktivno,
  kontaktScroll,
  oNamaScroll,
  setTrenutnaPozicija,
  setScroll,
  prviId,
  drugiId,
  treciId,
  handleSlika,
  setGornjiDeoSideBarOpen,
  galerijaScroll,
  prevedi,
  setPrevedi,
}
) => {
  const handleInfo = () => {
    setScroll(false);
    setTrenutnaPozicija(oNamaScroll);
    setAktivno(1);

    document.getElementById(prviId).scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      setScroll(true);
    }, 700);
  };

  const handleKontakt = () => {
    setScroll(false);
    setTrenutnaPozicija(kontaktScroll);
    setAktivno(2);
    document.getElementById(drugiId).scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      setScroll(true);
    }, 700);
  };
  const handleGalerija = () => {
    setScroll(false);
    setTrenutnaPozicija(galerijaScroll);
    setAktivno(3);
    document.getElementById(treciId).scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      setScroll(true);
    }, 700);
  };
  const handlePrevedi = () => {
    setPrevedi((prev) => !prev);
  };
  return (
    <div className="gornjiDeoDiv">
      <img src="/GeoPlanLogo.png" alt="Logo" className="logo" onClick={handleSlika} />

      {window.innerWidth > 651 ? <menu className="gornjiDeoMenu">
        <div style={{ height: "100%", display: "flex", alignItems: "center" }}>
          <button className={aktivno === 1 ? "gornjiDeoDugmiciAktivno" : "gornjiDeoDugmici"} onClick={handleInfo}><Prevodilac srpski={"О нама"} engleski={"About"} prevod={prevedi} /></button>
          <button className={aktivno === 2 ? "gornjiDeoDugmiciAktivno" : "gornjiDeoDugmici"} onClick={handleKontakt}><Prevodilac srpski={"Контакт"} engleski={"Contact"} prevod={prevedi} /></button>
          <button className={aktivno === 3 ? "gornjiDeoDugmiciAktivno" : "gornjiDeoDugmici"} onClick={handleGalerija}><Prevodilac srpski={"Галерија"} engleski={"Gallery"} prevod={prevedi} /></button>
        </div>
        <div className="switchDiv">
          <FontAwesomeIcon icon={faLanguage} />
          <Switch
            onColor="rgb(255,255,255,0.6)"
            offColor="rgb(255,255,255,0.6)"
            checked={prevedi}
            onChange={handlePrevedi}
            uncheckedIcon={
              <ReactCountryFlag
                svg
                countryCode="RS"
                style={{
                  fontSize: "30px",
                }}
              />
            }
            checkedIcon={
              <ReactCountryFlag
                svg
                countryCode="GB"
                style={{
                  fontSize: "30px",
                }}
              />
            }
          />
        </div>
      </menu> : <div style={{ display: "flex", gap: "10px" }}><div style={{ height: "100%", display: "flex", alignItems: "center", color: "white", gap: "10px", padding: "5px 10px", borderRadius: "5px", backgroundColor: "rgb(255,255,255,0.2)" }}>
        <FontAwesomeIcon icon={faLanguage} />
        <Switch
          onColor="rgb(255,255,255,0.6)"
          offColor="rgb(255,255,255,0.6)"
          checked={prevedi}
          onChange={handlePrevedi}
          uncheckedIcon={
            <ReactCountryFlag
              svg
              countryCode="RS"
              style={{
                fontSize: "30px",
              }}
            />
          }
          checkedIcon={
            <ReactCountryFlag
              svg
              countryCode="GB"
              style={{
                fontSize: "30px",
              }}
            />
          }
        />
      </div><button className="gornjiDeoSlideBarDugme" onClick={() => setGornjiDeoSideBarOpen(true)}><FontAwesomeIcon icon={faBars} /></button></div>}


    </div>
  );
};
export default GornjiDeo;