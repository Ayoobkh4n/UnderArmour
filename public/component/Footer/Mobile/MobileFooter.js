import { getFooterData } from '@/service/retieveFooterData';
import PaymentItem from '../../Payment/PaymentItem';
import styles from './MobileFooter.module.scss'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaComment, FaArrowDown } from 'react-icons/fa';
import { getDesktopNav } from '@/service/retrieveNavbarData';
const MobileFooter = () => {

    const { images, links, payment, list, aboutList, social, copyright: { main, footerLinks, version } } = getFooterData();
    const navbarData = getDesktopNav();
    const footerAboutImage = navbarData.images[images.footerAbout];
    const ICONS = { FaInstagram, FaFacebook, FaTwitter, FaYoutube }

    return (
        <footer className={styles.mobilefooterWrapper}>
            <div className={styles.footerContainer}>

                {/* Logo */}
                <div className={styles.footerLogo}>
                    <div className={styles.footerLogoContainer}>
                        <img src={images["footerLogo"]} />
                    </div>
                </div>


                {/* Footer Row */}
                <div className={styles.footerRow}>
                    {/* Info */}
                    <div className={styles.footerInfo}>
                        <div className={styles.footerSignup}>
                            <div className={styles.emailSignUpTitle}>
                                Stay in the loop.
                            </div>

                            {/* form */}
                            <form className={styles.footerForm}>
                                <div className={styles.signupContainer}>
                                    <div className={styles.footerrequired}>
                                        <input type='email' className={`${styles.signupInput} ${styles.ginput}`} />
                                        <label className={styles.footerlabel}>Email Address</label>
                                    </div>
                                    <button className={styles.signupButton}>Submit</button>
                                </div>


                                <div className={styles.signupdescription}>
                                    <p>By providing your email, you agree to the <a href={footerLinks[1].link} >Terms of Use</a> and <a href={footerLinks[0].link} >Privacy Policy</a> You may unsubscribe later.</p>
                                </div>
                            </form>
                        </div>

                        {/* Payment */}
                        <div className={styles.footerPayment}>
                            <div>
                                <div className={styles.footerPaymentRow}>
                                    <div className={styles.footerPaymentItem}>
                                        <a href={links["footerPayment"]}><img alt="Shop" src={images["footerPayment"]} /></a>
                                    </div>
                                </div>

                                <div className={styles.footerPaymentTitles}>Accepted Payment Methods</div>
                                <div className={styles.footerPaymentCard}>
                                    {payment.map((data) => <PaymentItem key={data} payment={data} />
                                    )}

                                </div>
                            </div>
                        </div>
                    </div>

                    <div>

                    </div>
                    {/* contact */}
                    {/* <div className={styles.footerContact}>
                        <div >
                            <div>
                                <div className={styles.footerNav}>
                                    <div className={styles.footerNavHeader}>Live Chat</div>
                                    <div className={styles.footerContactRow}>
                                        <a href="https://help.underarmour.com/s/?openchat" className={styles.footerNavLink}>Chat Now</a>
                                        <p>Monday - Sunday</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> */}
                    {/* {Navigation} */}
                    <div className={styles.footerNavigation}>
                        <div className={styles.footerRow}>
                            <div className={styles.footerCustomer}>
                                <div className={styles.footerNav}>
                                    <details className={styles.accordian}>
                                        <summary className={styles.footerNavHeader}>
                                            <div className={styles.left}>
                                                <FaComment />
                                                <span> Need Help?</span>
                                            </div>
                                            <span><FaArrowDown /></span>
                                        </summary>
                                        <ul className={styles.footerNavContent}>
                                            {list.map((data, index) => {
                                                return (<li key={index}>
                                                    <a href={data.link} target="_blank" className={styles.footerNavLink}>{data.text}</a>
                                                </li>)
                                            })}

                                        </ul>
                                    </details>
                                </div>
                            </div>
                            <div className={styles.footerAbout}>
                                <div className={styles.footerNav}>
                                    <details className={styles.accordian}>
                                        <summary className={styles.footerNavHeader}>
                                            <div className={styles.left}>
                                                <img src={footerAboutImage} />
                                                <span> About Under Armour</span>
                                            </div>
                                            <span><FaArrowDown /></span>
                                        </summary>
                                        <ul className={styles.footerNavContent}>
                                            {aboutList.map((data, index) => {
                                                return (<li key={index}>
                                                    <a href={data.link} target="_blank" className={styles.footerNavLink}>{data.text}</a>
                                                </li>)
                                            })}

                                        </ul>
                                    </details>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Socials */}
                    <div className={styles.footerSocial}>
                        <div >
                            <div>
                                <div className={styles.footerNav}>
                                    <details className={styles.accordian}>

                                        <summary className={styles.footerNavHeader}>
                                            <div className={styles.left}>
                                                <FaInstagram />
                                                <span> UA Socials</span>
                                            </div>
                                            <span className={styles.arrow}><FaArrowDown /></span>
                                        </summary>
                                        <ul className={styles.footerNavContent}>
                                            {social.map((data, index) => {
                                                const Icon = ICONS[data.icon]
                                                return (<li key={index}>
                                                    <Icon />
                                                    <a href={data.link} target="_blank" className={styles.footerNavLink}>{data.text}</a>
                                                </li>)
                                            })}

                                        </ul>
                                    </details>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className={styles.footerCopy}>
                    <div>{main}/</div>
                    {footerLinks.map((item, i) => (
                        <a key={i} href={item.link}>{item.text + "/"}</a>
                    ))}
                    {/* <a href="https://help.underarmour.com/s/article/UA-Rewards-Terms-and-Conditions">Cookie Preferences/</a> */}
                    <p>{version}</p>
                </div>
            </div>
        </footer>
    )
}
export default MobileFooter;