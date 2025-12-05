import styles from "./Header.module.css";
import "../../styles/common.css";
import svgLogo from "../../assets/icons/logo.svg";
import Navigation from "../Navigation/Navigation";

const Header = () => {
    return (
        <header className={styles["site-header"]} id="header">
            <div className={`container ${styles["site-header__container"]}`}>
                <a href="#hero" className={styles["site-header__logo"]}>
                    <img src={svgLogo} alt="MEDARIA Logo" />
                </a>

                {/* Вставляем компонент навигации */}
                <Navigation />
            </div>
        </header>
    );
};

export default Header;