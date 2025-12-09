"use client";
import { getMobileNav } from '@/service/retrieveNavbarData';
import styles from './Mobilenavbar.module.scss'
import { useState } from 'react';
import { FaAngleDown, FaUser, FaSearch, FaHeart, FaShoppingBag, FaBars, FaTimes, FaInfo } from 'react-icons/fa';
const MobileNavbar = () => {

    const { images, navMenu, mobileExtras, drawerLinks } = getMobileNav();;

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        console.log("open")
    };

    const ICONS = { FaUser, FaHeart, FaInfo };

    return (
        <>
            {/* Mobile Header */}
            <div className={styles.mobileHeader}>
                <div className={styles.mobileBanner}>
                    <span>FREE U.S. Standard Shipping No Minimum & FREE Returns</span>
                </div>
                <div className={styles.mobileNav}>
                    <div className={styles.leftside}>
                        <button className={styles.bars} onClick={toggleMenu}>
                            <FaBars />
                        </button>
                        <img alt='logo' src={images["navbar-Logo-White"]} />
                    </div>

                    <FaSearch />


                    <div className={styles.mobileIcons}>
                        <FaUser />
                        <FaShoppingBag />

                    </div>
                </div>
            </div>

            <div className={`${styles.mobileDrawer} ${isMenuOpen ? styles.open : ''}`}>
                <div className={styles.drawerHeader}>
                    <img src={images["navbar-Logo-Black"]} />
                    <button className={styles.closeBtn} onClick={toggleMenu}>
                        <FaTimes />
                    </button>
                </div>
                <img className={styles.drawerImage} src={images["mobile-Navbar-DrawerImage"]} />
                <nav className={styles.drawerNav}>
                    <ul>
                        {navMenu.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                        <li>
                            <span>
                                <img src={images[mobileExtras.regionFlag]} />
                                {mobileExtras.regionLabel}
                            </span>
                        </li>
                    </ul>
                </nav>

                <div className={styles.drawerBottom}>
                    {drawerLinks.map((item, i) => {
                        const Icon = ICONS[item.icon];

                        return (
                            <div key={i} className={styles.drawerLink}>
                                {Icon && <Icon />}
                                {item.image && <img src={images[item.image]} />}
                                {item.label}
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    )
}

export default MobileNavbar;