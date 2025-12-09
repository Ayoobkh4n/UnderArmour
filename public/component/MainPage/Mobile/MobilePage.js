import { getMainPageData } from '@/service/retrieveMainPageData';
import styles from './MobileMain.module.scss'
const MobilePage = () => {
    const { heroRedirect, mobileHeroPoster, mobileHeroVideo, callout } = getMainPageData();
    console.log(mobileHeroPoster, mobileHeroVideo)

    return (
        <section>
            {/* hero */}
            <div className={styles.mobilehero}>
                <a href={heroRedirect}>
                    <video
                        className={styles.heroVideo}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        poster={mobileHeroPoster}
                    >
                        <source src={mobileHeroVideo} type="video/mp4" />
                    </video>
                </a>
            </div>
            {/* callout */}
            <div className={styles.mobilecallout}>
                <div><p>CYBER MONDAY</p></div>
                <div className={styles.calloutMainHeader}>
                    <div>
                        <p>30-50% OFF SITEWIDE + FREE SHIPPING</p>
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
        </section >
    )
}

export default MobilePage;