import MobilePage from "./component/MobilePage";
import styles from '@/app/styles/DeskMain.module.scss'

export default function Home() {
  return (
    // <MobilePage />
    <main>
      <div className={styles.headerPromoBanner}>
        <span>30-40% Off (Almost) Everything + Free Shipping. Use code CHEATCODE.</span>
        <span className={styles.seeDetails}>See Details</span>
      </div>
      <hr className={styles.divider}></hr>


      {/* hero */}
      <div className={styles.hero}>
        <a href="https://www.underarmour.com/en-us/c/cyber-monday-collection/">
          <video
            className={styles.heroVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="https://underarmour.scene7.com/is/image/Underarmour/FW25_Q4_Promo_COG_CyberMondayCont_Hero_3_1_1_Video?scl=1"
          >
            <source src="https://underarmour.scene7.com/is/content/Underarmour/FW25_Q4_Promo_COG_CyberMondayCont_Hero_3_1_1_Video" type="video/mp4" />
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
          <div className={styles.actionListItem}>
            <a href="https://www.underarmour.com/en-us/c/cyber-monday-collection/">
              <span>Shop 30-40% Off</span>
            </a>
          </div>
          <div className={styles.actionListItem}>
            <a>
              <span>Shop 50% Off Outlet</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
