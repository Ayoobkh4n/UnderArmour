import { getMainPageData } from '@/service/retrieveMainPageData';
import MobilePage from '../Mobile/MobilePage';
import styles from './DeskMain.module.scss'

const DeskMain = () => {

    const { heroRedirect, heroPoster, heroVideo, callout } = getMainPageData();
    return (
        <main>
            <MobilePage />

            <div className={styles.headerPromoBanner}>
                <span>30-40% Off (Almost) Everything + Free Shipping. Use code CHEATCODE.</span>
                <span className={styles.seeDetails}>See Details</span>
            </div>
            <hr className={styles.divider}></hr>

            {/* hero */}
            <div className={styles.hero}>
                <a href={heroRedirect}>
                    <video
                        className={styles.heroVideo}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        poster={heroPoster}
                    >
                        <source src={heroVideo} type="video/mp4" />
                    </video>
                </a>
            </div>
            {/* callout */}
            <div className={styles.callout}>
                <div><p>CYBER MONDAY</p></div>
                <div className={styles.calloutMainHeader}>
                    <div>
                        <p>30-50% OFF SITEWIDE</p>
                    </div>
                </div>
                <div className={styles.calloutSubHeader}>
                    <div>
                        <p>Great deals, even better gear. For your gift list. For yourself. Use code <strong>CHEATCODE</strong> at checkout. Exclusions apply.</p>
                    </div>
                </div>
                <div className={styles.callToAction}>

                    {callout.map((item, i) => (
                        <div key={i} className={styles.actionListItem}>
                            <a href={item.redirect}>
                                <span>{item.label}</span>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}
export default DeskMain;