
const KontaktPolje = ({ ikonica, children }) => {
    return (
        <div className="kontaktPoljeContainer">
            <div className="kontaktPoljeDiv">
                <div className="kontaktPoljeIkonica">
                    {ikonica}
                </div>
            </div>
            <p className="kontaktPoljeTekst">
                {children}
            </p>

        </div>
    )
}
export default KontaktPolje;