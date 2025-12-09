import styles from './DesktopNavbar.module.scss'
import Link from 'next/link';
import { FaAngleDown, FaHeart, FaSearch, FaShoppingBag, FaUser } from 'react-icons/fa';
import MobileNavbar from '../Mobile/MobileNavbar';
import { getDesktopNav } from '@/service/retrieveNavbarData';

const Desktopnavbar = () => {
    const { images, navMenu } = getDesktopNav();

    return (
        <header className={styles.wrapper}>

            <MobileNavbar />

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
                                    <img src={images["navbar-us-flag"]} />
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
                        <a title="Logo" ><img alt="Under armour logo" src={images["navbar-Logo-White"]} /></a>
                    </div>

                    <div className={styles.navMenu}>
                        <ul>
                            {navMenu.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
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