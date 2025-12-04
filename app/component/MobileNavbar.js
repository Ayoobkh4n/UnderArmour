"use client";
import styles from '@/app/styles/component/navbar.module.scss'
import { useState } from 'react';
import { FaAngleDown, FaUser, FaSearch, FaHeart, FaShoppingBag, FaBars, FaTimes, FaInfo } from 'react-icons/fa';
import Image from 'next/image';
const Navbar = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        console.log("open")
    };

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
                        <img src='https://www.pngmart.com/files/22/Under-Armour-Logo-PNG-Clipart.png' />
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
                    <img src='https://cdn.iconscout.com/icon/free/png-512/free-under-armour-logo-icon-svg-download-png-2854293.png?f=webp&w=512' />
                    <button className={styles.closeBtn} onClick={toggleMenu}>
                        <FaTimes />
                    </button>
                </div>
                <img className={styles.drawerImage} src='https://underarmour.scene7.com/is/image/Underarmour/FW25_Q4_Promo_COG_CyberMondayCont_Hero_3_1_1' />
                <nav className={styles.drawerNav}>
                    <ul>
                        <li>Black Friday</li>
                        <li>New & Featured</li>
                        <li>Men</li>
                        <li>Women</li>
                        <li>Kids</li>
                        <li>Shoes</li>
                        <li>Curry</li>
                        <li>Outlet</li>
                        <li> <span>
                            <img src='https://img.icons8.com/?size=100&id=15532&format=png&color=000000' />
                            Region: US
                        </span>
                        </li>
                    </ul>
                </nav>

                <div className={styles.drawerBottom}>
                    <div className={styles.drawerLink} ><FaUser /> Log In</div>
                    <div className={styles.drawerLink}><img src='https://www.pngmart.com/files/22/Under-Armour-Logo-PNG-Isolated-HD.png' />
                        Join UA Rewards</div>
                    <div className={styles.drawerLink}><FaHeart />Saved</div>
                    <div className={styles.drawerLink}><FaInfo />Help</div>
                </div>
            </div>
        </>
    )
}

export default Navbar;