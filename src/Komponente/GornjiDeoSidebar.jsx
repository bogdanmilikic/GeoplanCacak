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
    const scrollTimerRef = useRef(null);
    const lockTimerRef = useRef(null);

    const ocistiTajmere = () => {
        if (scrollTimerRef.current) {
            clearTimeout(scrollTimerRef.current);
            scrollTimerRef.current = null;
        }
        if (lockTimerRef.current) {
            clearTimeout(lockTimerRef.current);
            lockTimerRef.current = null;
        }
    };

    const idiNaSekciju = (redniBroj, elementId, pozicija) => {
        ocistiTajmere();

        setScroll(false);
        setAktivno(redniBroj);
        if (typeof pozicija === "number") {
            setTrenutnaPozicija(pozicija);
        }

        handleSideBar();

        scrollTimerRef.current = setTimeout(() => {
            const element = document.getElementById(elementId);
            if (element) {
                element.scrollIntoView({ behavior: "smooth", block: "start" });
            } else if (typeof pozicija === "number") {
                window.scrollTo({ top: pozicija, behavior: "smooth" });
            }

            lockTimerRef.current = setTimeout(() => {
                setScroll(true);
            }, 800);
        }, 120);
    };

    useEffect(() => {
        return () => {
            ocistiTajmere();
        };
    }, []);

    return (
        <div
            className={`sideBarContainer ${otvoren ? "sideBarOtvoren" : ""}`}
            onClick={handleSideBar}
        >
            <div
                className="sideBarDiv"
                style={{ width: "60%" }}
                onClick={(e) => e.stopPropagation()}
            >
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
                        minHeight: "48px",
                        height: "auto",
                        textAlign: "center",
                        justifyContent: "center",
                        marginTop: "15px",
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
                        minHeight: "48px",
                        height: "auto",
                        textAlign: "center",
                        justifyContent: "center",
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
                        minHeight: "48px",
                        height: "auto",
                        textAlign: "center",
                        justifyContent: "center",
                    }}
                >
                    <Prevodilac engleski="Gallery" srpski="Галерија" prevod={prevodi} />
                </button>
            </div>
        </div>
    );
};

export default GornjiDeoSlideBar;