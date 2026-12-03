import { useEffect, useRef } from "react";
import { faBars, faX } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Prevodilac from "./Prevodilac";

const GornjiDeoSlideBar = ({
    handleSideBar,
    setScroll,
    setTrenutnaPozicija,
    oNamaScroll,
    kontaktScroll,
    galerijaScroll,
    setAktivno,
    aktivno,
    prviId,
    drugiId,
    treciId,
    prevodi,
    otvoren,
}) => {
    const timeoutRef = useRef(null);

    const idiNaSekciju = (redniBroj, elementId, pozicija) => {
        setScroll(false);
        setTrenutnaPozicija(pozicija);
        setAktivno(redniBroj);

        handleSideBar();

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            const element = document.getElementById(elementId);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }

            timeoutRef.current = setTimeout(() => {
                setScroll(true);
            }, 700);
        }, 50);
    };

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div className={`sideBarContainer ${otvoren ? "sideBarOtvoren" : ""}`}>
            <div className="sideBarDiv" style={{ width: "60%" }}>
                <div className="sideBarGornjiDeo">
                    <button
                        type="button"
                        className="gasiSideBar"
                        onClick={handleSideBar}
                        aria-label="Zatvori meni"
                    >
                        <FontAwesomeIcon icon={faX} />
                    </button>
                    <div>
                        <p>
                            Meni <FontAwesomeIcon icon={faBars} />
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    className={
                        aktivno === 1 ? "gornjiDeoButtonAktivno" : "gornjiDeoButton"
                    }
                    onClick={() => idiNaSekciju(1, prviId, oNamaScroll)}
                    style={{
                        width: "100%",
                        minHeight: "44px",
                        height: "6%",
                        textAlign: "center",
                        justifyContent: "center",
                        marginTop: "15px",
                        position: "relative",
                        zIndex: 2,
                    }}
                >
                    <Prevodilac engleski="About" srpski="О нама" prevod={prevodi} />
                </button>

                <button
                    type="button"
                    className={
                        aktivno === 2 ? "gornjiDeoButtonAktivno" : "gornjiDeoButton"
                    }
                    onClick={() => idiNaSekciju(2, drugiId, kontaktScroll)}
                    style={{
                        width: "100%",
                        minHeight: "44px",
                        height: "6%",
                        textAlign: "center",
                        justifyContent: "center",
                        position: "relative",
                        zIndex: 2,
                    }}
                >
                    <Prevodilac engleski="Contact" srpski="Контакт" prevod={prevodi} />
                </button>

                <button
                    type="button"
                    className={
                        aktivno === 3 ? "gornjiDeoButtonAktivno" : "gornjiDeoButton"
                    }
                    onClick={() => idiNaSekciju(3, treciId, galerijaScroll)}
                    style={{
                        width: "100%",
                        minHeight: "44px",
                        height: "6%",
                        textAlign: "center",
                        justifyContent: "center",
                        position: "relative",
                        zIndex: 2,
                    }}
                >
                    <Prevodilac engleski="Gallery" srpski="Галерија" prevod={prevodi} />
                </button>
            </div>
        </div>
    );
};

export default GornjiDeoSlideBar;