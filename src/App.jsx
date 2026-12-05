import { useEffect, useState } from "react";
import GornjiDeo from "./Komponente/GornjiDeo";
import "./Komponente/stilovi.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStreetView,
  faPhone,
  faClock,
  faEnvelope,
  faMap,
  faAddressCard,
  faQuestionCircle,
  faImages,
} from "@fortawesome/free-solid-svg-icons";

import Prevodilac from "./Komponente/Prevodilac";
import tekstLista from "./Komponente/Tekst";
import Pitanje from "./Komponente/Pitanje";
import DonjiDeo from "./Komponente/DonjiDeo";
import Galerija from "./Komponente/Galerija";
import KontaktPolje from "./Komponente/KontaktPolje";
import GornjiDeoSlideBar from "./Komponente/GornjiDeoSidebar";

function App() {
  const [aktivnoDugme, setAktivnoDugme] = useState(0);
  const [trenutniScroll, setTrenutniScroll] = useState(0);
  const [oNamaScroll, setONamaScroll] = useState(0);
  const [kontaktScroll, setKontaktScroll] = useState(0);
  const [galerijaScroll, setGalerijaScroll] = useState(0);
  const [gornjiDeoSideBarOpen, setGornjiDeoSideBarOpen] = useState(false);
  const [scroll, setScroll] = useState(true);
  const [prevedi, setPrevedi] = useState(false);

  const slike = [
    "Slika1.jpg",
    "Slika2.jpg",
    "Slika3.jpg",
    "Slika4.jpg",
    "Slika5.jpg",
    "Slika6.jpg",
    "Slika7.jpg",
  ];

  const [poruka, setPoruka] = useState({
    srb: "",
    eng: "",
  });



  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const izracunajPozicije = () => {
      const offset = 150;
      const oNama = document.getElementById("oNama");
      const kontakt = document.getElementById("kontakt");
      const galerija = document.getElementById("galerija");

      if (oNama) {
        setONamaScroll(oNama.getBoundingClientRect().top + window.scrollY - offset);
      }
      if (kontakt) {
        setKontaktScroll(kontakt.getBoundingClientRect().top + window.scrollY - offset);
      }
      if (galerija) {
        setGalerijaScroll(galerija.getBoundingClientRect().top + window.scrollY - offset);
      }
    };

    izracunajPozicije();
    window.addEventListener("resize", izracunajPozicije);
    return () => {
      window.removeEventListener("resize", izracunajPozicije);
    };
  }, [prevedi]);

  useEffect(() => {
    const onAnyScroll = (e) => {
      const target = e.target;
      const scrollTop =
        target === document
          ? window.scrollY || document.documentElement.scrollTop
          : target.scrollTop;

      setTrenutniScroll(scrollTop);
      console.log("SCROLL:", {
        scrollTop,
        targetTag: target === document ? "window/document" : target.tagName,
        targetClass: target.className || "",
        oNamaScroll,
        kontaktScroll,
        galerijaScroll,
        aktivnoDugme,
      });
    };

    document.addEventListener("scroll", onAnyScroll, {
      capture: true,
      passive: true,
    });
    return () => {
      document.removeEventListener("scroll", onAnyScroll, { capture: true });
    };
  }, [oNamaScroll, kontaktScroll, galerijaScroll, aktivnoDugme]);

  useEffect(() => {
    if (!scroll) return;
    if (trenutniScroll < oNamaScroll) {
      setAktivnoDugme(0);
    } else if (trenutniScroll < kontaktScroll) {
      setAktivnoDugme(1);
    } else if (
      window.innerWidth < 651 &&
      trenutniScroll >= galerijaScroll - 300
    ) {
      setAktivnoDugme(3);
    } else if (trenutniScroll < galerijaScroll) {
      setAktivnoDugme(2);
    } else {
      setAktivnoDugme(3);
    }
  }, [scroll, oNamaScroll, kontaktScroll, galerijaScroll, trenutniScroll]);

  return (
    <>
      <GornjiDeoSlideBar prevodi={prevedi} otvoren={gornjiDeoSideBarOpen} handleSideBar={() => setGornjiDeoSideBarOpen(false)} setScroll={setScroll} setTrenutnaPozicija={setTrenutniScroll} oNamaScroll={oNamaScroll} kontaktScroll={kontaktScroll} setAktivno={setAktivnoDugme} aktivno={aktivnoDugme} prviId={'oNama'} drugiId={'kontakt'} treciId={'galerija'} />
      <div className="bg" />
      <div style={{ position: "relative", marginTop: "30px" }}>
        <header>
          <GornjiDeo
            prevedi={prevedi}
            slika="GeoPlanLogo.png"
            aktivno={aktivnoDugme}
            setAktivno={setAktivnoDugme}
            kontaktScroll={kontaktScroll}
            galerijaScroll={galerijaScroll}
            oNamaScroll={oNamaScroll}
            setTrenutnaPozicija={setTrenutniScroll}
            prviId="oNama"
            drugiId="kontakt"
            treciId="galerija"
            setScroll={setScroll}
            setPrevedi={setPrevedi}
            setGornjiDeoSideBarOpen={setGornjiDeoSideBarOpen}
          />
        </header>
        <br />
        <main
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
            width: "100%",
          }}
        >

          <div className="divSadrzaj" id="oNama">
            <Prevodilac
              engleski={tekstLista[0].engleski}
              prevod={prevedi}
              srpski={tekstLista[0].srpski}
            />
          </div>

          <div className="divSadrzaj" id="kontakt">
            <p className="sadrzajNaslov"><FontAwesomeIcon icon={faAddressCard} />{"   "}
              <Prevodilac srpski="Контакт" engleski="Contact" prevod={prevedi} />
            </p>
            <hr />
            <div className="kontaktDivPolja">
              <KontaktPolje ikonica={<FontAwesomeIcon icon={faEnvelope} />}>
                geoplancacak@mts.rs <br />
                milan.geoplan@gmail.com
              </KontaktPolje>
              <KontaktPolje ikonica={<FontAwesomeIcon icon={faPhone} />}>
                032/341 368 <br /> 064/133 71 58
              </KontaktPolje>
              <KontaktPolje ikonica={<FontAwesomeIcon icon={faStreetView} />}>
                <Prevodilac
                  engleski=" 32000 Čačak, Kralja Petra I br.30"
                  srpski=" 32000 Чачак, Краља Петра I бр.30"
                  prevod={prevedi}
                />
              </KontaktPolje>
              <KontaktPolje ikonica={<FontAwesomeIcon icon={faClock} />}>
                <Prevodilac
                  prevod={prevedi}
                  engleski="Monday-Friday"
                  srpski="Понедељак-Петак"
                />{" "}
                : 07:00-15:00<br />
                <Prevodilac
                  prevod={prevedi}
                  engleski="Saturday-Sunday"
                  srpski="Subota-Nedelja"
                />
                :{" "}
                <Prevodilac
                  prevod={prevedi}
                  engleski="closed"
                  srpski="zatvoreno"
                />

              </KontaktPolje>

            </div>
            <div className="sadrzaj">


              <div
                className="kontaktDiv"
              ><div className="mapaDiv">
                  <p className="sadrzajNaslov">
                    <FontAwesomeIcon icon={faMap} />{" "}
                    <Prevodilac
                      engleski="Location"
                      srpski="Локација"
                      prevod={prevedi}
                    />
                    :</p>
                  <hr />
                  <center>
                    <iframe
                      title="Mapa"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2875.1783104725055!2d20.344077426189436!3d43.89357357109168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa8c75bda6b72a62f%3A0x47e411746b24cbbc!2sGEOPLAN%20%C4%8CA%C4%8CAK%20-%20GEOMETAR!5e0!3m2!1ssr!2srs!4v1764458083250!5m2!1ssr!2srs"
                      className="mapa"
                    /></center></div>
                <div className="pitanjeDiv">
                  <p className="sadrzajNaslov">
                    <FontAwesomeIcon icon={faQuestionCircle} />{"   "}
                    <Prevodilac
                      prevod={prevedi}
                      srpski="Поставите питање"
                      engleski="Ask a question"
                    />{" "}
                  </p>
                  <hr />
                  <Pitanje prevod={prevedi} poruka={poruka} setPoruka={setPoruka} />
                </div>
              </div>

            </div>
          </div>

          <div className="divSadrzaj" id="galerija">
            <p className="sadrzajNaslov">
              <FontAwesomeIcon icon={faImages} />{"   "}
              <Prevodilac srpski="Галерија" engleski="Gallery" prevod={prevedi} />
            </p>
            <hr />
            <Galerija slike={slike} prevod={prevedi} />
          </div>
        </main>
      </div>

      <DonjiDeo
      />
    </>
  );
}

export default App;