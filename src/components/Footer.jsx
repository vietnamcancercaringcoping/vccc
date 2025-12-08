import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
const { t } = useTranslation('footer');
const base = import.meta.env.BASE_URL || "/"; // works locally and on GitHub

return ( <footer className="footer"> <div className="container">
© {new Date().getFullYear()} · {t("copyright")} </div>
<div
style={{
display: "flex",
justifyContent: "space-around",
marginTop: "2%",
}}
> <Link to="/about">
<img
width="75px"
height="75px"
src={`${base}/images/logos/global.jpeg`}
/> </Link> <Link to="/about">
<img
width="75px"
height="75px"
src={`${base}/images/logos/hanoi.jpeg`}
/> </Link> <Link to="/about">
<img
width="75px"
height="75px"
src={`${base}/images/logos/queens.jpeg`}
/> </Link> </div> </footer>
);
}
