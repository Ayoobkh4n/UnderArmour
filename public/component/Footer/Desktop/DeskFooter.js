import { getFooterData } from "@/service/retieveFooterData";
import PaymentItem from "../../Payment/PaymentItem";
import MobileFooter from "../Mobile/MobileFooter";
import styles from "./Deskfooter.module.scss"
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaComment, FaArrowDown } from 'react-icons/fa';

const DeskFooter = () => {
    const { images, links, payment, list, aboutList, social, copyright: { main, footerLinks, version } } = getFooterData();
    const ICONS = { FaInstagram, FaFacebook, FaTwitter, FaYoutube };

    return (
        <>
            < MobileFooter />
            <footer className={styles.footerWrapper}>
                <div className={styles.footerContainer}>

                    {/* Logo */}
                    <div className={styles.footerLogo}>
                        <img src={images["footerLogo"]} />
                    </div>


                    {/* Footer Row */}
                    <div className={styles.footerRow}>
                        <div className={styles.footerRowWrapper}>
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
                                            <p>By providing your email, you agree to the <a href={footerLinks[1].link}>Terms of Use</a> and <a href={footerLinks[0].link}>Privacy Policy</a> You may unsubscribe later.</p>
                                        </div>
                                    </form>

                                    <div className={styles.footerPaymentRow}>
                                        <div className={styles.footerPaymentItem}>
                                            <a href={links["footerPayment"]}><img alt="Shop" src={images["footerPayment"]} /></a>
                                        </div>
                                    </div>
                                </div>

                                {/* Payment */}
                                <div className={styles.footerPayment}>


                                    <div className={styles.footerPaymentTitles}>Accepted Payment Methods</div>
                                    <ul className={styles.footerPaymentCard}>
                                        {payment.map((data) => <PaymentItem key={data} payment={data} />
                                        )}

                                    </ul>
                                </div>
                            </div>
                            {/* Right block */}
                            <div className={styles.rightBlock}>
                                {/* contact */}
                                <div className={styles.footerContact}>
                                    <div >
                                        <h2 className={styles.footerNavHeader}>Live Chat</h2>
                                        <div className={styles.footerContactRow}>
                                            <FaComment />
                                            <div className={styles.chatContent}>
                                                <a href={links["footerChat"]} className={styles.footerNavLink}>Chat Now</a>
                                                <div>Monday - Sunday</div>
                                            </div>

                                        </div>

                                    </div>
                                </div>
                                {/* {Navigation} */}
                                <div className={styles.footerNavigation}>
                                    <div className={styles.footerNav}>
                                        <h2 className={styles.footerNavHeader}>Need Help?</h2>
                                        <ul className={styles.footerNavContent}>
                                            {list.map((data, index) => {
                                                return (<li key={index}>
                                                    <a href={data.link} target="_blank" className={styles.footerNavLink}>{data.text}</a>
                                                </li>)
                                            })}

                                        </ul>
                                    </div>
                                </div>
                                <div className={styles.footerAbout}>
                                    <div className={styles.footerNav}>
                                        <h2 className={styles.footerNavHeader}>About Under Armour</h2>
                                        <ul className={styles.footerNavContent}>
                                            {aboutList.map((data, index) => {
                                                return (<li key={index}>
                                                    <a href={data.link} target="_blank" className={styles.footerNavLink}>{data.text}</a>
                                                </li>)
                                            })}

                                        </ul>
                                    </div>
                                </div>

                                <div className={styles.footerSocial}>
                                    <div className={styles.footerNav}>
                                        <h2 className={styles.footerNavHeader}>UA Social</h2>
                                        <ul className={styles.footerNavContent}>
                                            {social.map((data, index) => {
                                                const Icon = ICONS[data.icon];
                                                return (<li key={index}>
                                                    <Icon />
                                                    <a href={data.link} target="_blank" className={styles.footerNavLink}>{data.text}</a>
                                                </li>)
                                            })}

                                        </ul>

                                    </div>
                                </div>

                            </div>
                        </div>
                        {/* Socials */}

                    </div>


                    {/* Copyright */}
                    < div className={styles.footerCopy} >
                        <div>{main}/</div>
                        {footerLinks.map((item, i) => (
                            <a key={i} href={item.link}>{item.text + "/"}</a>
                        ))}
                        {/* <a href="https://help.underarmour.com/s/article/UA-Rewards-Terms-and-Conditions">Cookie Preferences/</a> */}
                        <p>{version}</p>
                    </div >
                </div>
            </footer >
        </>

    )
}
export default DeskFooter;