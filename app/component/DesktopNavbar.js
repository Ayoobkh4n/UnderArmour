import styles from '@/app/styles/component/DesktopNavbar.module.scss'
import Image from 'next/image';
import Link from 'next/link';
import { FaAngleDown, FaHeart, FaSearch, FaShoppingBag, FaUser } from 'react-icons/fa';
const Desktopnavbar = () => {
    return (
        <header className={styles.wrapper}>

            {/* <MobileNavbar /> */}

            {/* Desktop */}
            <div className={styles.desktopHeader}>
                <div className={styles.headerBanner}>
                    <div><a className={styles.accessibility} href="#">Skip to main content</a></div>
                    {/* Top Banner */}
                    <div className={styles.bannerMessage}>
                        <a>FREE U.S. Standard Shipping No Minimum & FREE Returns</a>
                    </div>

                    {/* Main Header */}
                    <div className={styles.headerUtility}>
                        <div className={styles.needHelp}>
                            <Link href="#">Need Help?</Link>
                        </div>

                        <div className={styles.dropMenu}>
                            <button>
                                <span>
                                    <img src='https://img.icons8.com/?size=100&id=15532&format=png&color=000000' />
                                    US
                                </span>
                                <FaAngleDown />
                            </button>
                        </div>

                        <div className={styles.language}>
                            <span>English</span>
                        </div>

                        <div className={styles.rewardsAccount}>
                            <Link href="#">UA Rewards</Link>

                            <div className={styles.account}>
                                <button>
                                    <div>
                                        <FaUser />
                                        <span>Log In or Join</span>
                                        <FaAngleDown />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <hr className={styles.divider}></hr>

                <div className={styles.headerNavbar}>
                    <div className={styles.logoWrapper}>
                        <a title="Unknown  (Vector graphics logo by Kalel2007), Public domain, via Wikimedia Commons" href="https://commons.wikimedia.org/wiki/File:Under_armour_logo.svg"><img alt="Under armour logo" src="https://www.pngmart.com/files/22/Under-Armour-Logo-PNG-Clipart.png" /></a>
                    </div>

                    <div className={styles.navMenu}>
                        <ul>
                            <li>Black Friday</li>
                            <li>New & Featured</li>
                            <li>Men</li>
                            <li>Women</li>
                            <li>Kids</li>
                            <li>Shoes</li>
                            <li>Curry</li>
                            <li>Outlet</li>
                        </ul>
                    </div>

                    <div className={styles.navUtility}>

                        <div className={styles.search}>
                            <div className={styles.searchWidth}>
                                <input placeholder="Search" />
                                <FaSearch />
                            </div>

                        </div>
                        <FaHeart />
                        <div>
                            <FaShoppingBag />
                        </div>
                    </div>
                </div>
                <hr className={styles.divider}></hr>
            </div>

        </header>
    )
}

export default Desktopnavbar;