import styles from '@/app/styles/component/Footer.module.scss'
import PaymentItem from './PaymentItem';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaComment, FaArrowDown } from 'react-icons/fa';
const Footer = () => {

    const payment = ["https://www.underarmour.com/on/demandware.static/-/Library-Sites-NASharedLibrary/default/dw5dde1082/images/footer-payment/mastercard.svg", "https://www.underarmour.com/on/demandware.static/-/Library-Sites-NASharedLibrary/default/dw88ca8ccb/images/footer-payment/discover.svg", "https://www.underarmour.com/on/demandware.static/-/Library-Sites-NASharedLibrary/default/dw68513e7f/images/footer-payment/visa.svg", "https://www.underarmour.com/on/demandware.static/-/Library-Sites-NASharedLibrary/default/dw5a9c9c7c/images/footer-payment/amex.svg", "https://www.underarmour.com/on/demandware.static/-/Library-Sites-NASharedLibrary/default/dw589a67a5/images/footer-payment/apple-pay.svg", "https://www.underarmour.com/on/demandware.static/-/Library-Sites-NASharedLibrary/default/dw66f41406/images/footer-payment/pay-pal.svg", "https://www.underarmour.com/on/demandware.static/-/Library-Sites-NASharedLibrary/default/dw60d84e89/images/footer-payment/klarna.svg"]

    const list = [{ link: "https://help.underarmour.com/s/?openchat", text: "Live Chat Now" },
    { link: "https://help.underarmour.com/s/", text: "Help Center" },
    { link: "https://www.underarmour.com/en-us/size-guide/", text: "Size Guide" },
    { link: "https://www.underarmour.com/en-us/t/shipping/", text: "Shipping & Delivery" },
    { link: "https://www.underarmour.com/en-us/returnlabel/", text: "Returns & Exchanges" },
    { link: "https://www.underarmour.com/en-us/store-locator/", text: "Store Locator" },
    { link: "https://www.underarmour.com/en-us/track-order/", text: "Order Tracking" },
    { link: "https://www.underarmour.com/en-us/gift-card-landing/", text: "Gift Cards" },
    { link: "https://www.underarmour.com/en-us/t/sitemap.html", text: "Sitemap" },
    { link: "https://www.underarmour.com/en-us/t/unidays.html", text: "Student Discount" },
    ]

    const aboutList = [{ link: "https://www.underarmour.com/en-us/t/ua-affiliate-programs.html", text: "Affiliates" },
    { link: "https://about.underarmour.com", text: "About Us/Our Story" },
    { link: "/en-us/t/rewards.html", text: "UA Rewards" },
    { link: "https://careers.underarmour.com", text: "Careers" },
    { link: "https://about.underarmour.com/community", text: "UA Community" },
    { link: "https://www.underarmour.com/en-us/t/access-to-sport/", text: "UA Access To Sports" },
    { link: "https://about.underarmour.com/investor-relations/resources", text: "Investor Relations" },
    { link: "https://productsafety.underarmour.com", text: "Product Recalls" },
    { link: "https://www.underarmour.com/en-us/t/corporate-sales.html", text: "Corporate Sales" },
    { link: "https://about.underarmour.com/news", text: "UA Newsroom" },
    { link: "https://account.underarmour.com/en-us/data-management", text: "Do Not Sell or Share My Personal Information" },
    { link: "https://underarmourprd.service-now.com/innovationideahouse", text: "Innovation Idea House" }

    ]

    const social = [
        { link: "https://www.instagram.com/underarmour/", text: "Instagram", icon: <FaInstagram /> },
        { link: "https://www.facebook.com/UnderArmour/", text: "Facebook", icon: <FaFacebook /> },
        { link: "https://x.com/UnderArmour", text: "X", icon: <FaTwitter /> },
        { link: "https://www.youtube.com/user/underarmour", text: "Youtube", icon: <FaYoutube /> },
    ]
    return (
        <footer className={styles.footerWrapper}>
            <div className={styles.footerContainer}>

                {/* Logo */}
                <div className={styles.footerLogo}>
                    <div className={styles.footerLogoContainer}>
                        <img src='https://www.underarmour.com/on/demandware.static/-/Library-Sites-NASharedLibrary/default/dw7789fe42/images/footer/underarmour.svg' />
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
                                    <p>By providing your email, you agree to the <a href="https://privacy.underarmour.com/s/topic/0TO4V00000110jEWAQ/terms-and-conditions-of-use?language=en_US" >Terms of Use</a> and <a href="https://privacy.underarmour.com/s/topic/0TO4V00000110aRWAQ/privacy-policy?language=en_US" >Privacy Policy</a> You may unsubscribe later.</p>
                                </div>
                            </form>
                        </div>

                        {/* Payment */}
                        <div className={styles.footerPayment}>
                            <div>
                                <div className={styles.footerPaymentRow}>
                                    <div className={styles.footerPaymentItem}>
                                        <a href="https://www.underarmour.com/en-us/t/shop-app.html"><img alt="Shop" src="https://www.underarmour.com/on/demandware.static/-/Library-Sites-NASharedLibrary/default/dwab247448/images/footer/shop.png" /></a>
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
                                                <img src='https://cdn.iconscout.com/icon/free/png-512/free-under-armour-logo-icon-svg-download-png-2854293.png?f=webp&w=512' />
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
                                            <span><FaArrowDown /></span>
                                        </summary>
                                        <ul className={styles.footerNavContent}>
                                            {social.map((data, index) => {
                                                return (<li key={index}>
                                                    {data.icon}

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
                    <div>© 2025 Under Armour®, Inc./</div>
                    <a href="https://privacy.underarmour.com/s/topic/0TO4V00000110aRWAQ/privacy-policy?language=en_US">Privacy Policy/</a>
                    <a href="https://privacy.underarmour.com/s/topic/0TO4V00000110jEWAQ/terms-and-conditions-of-use?language=en_US">Terms & Conditions/</a>
                    <a href="https://help.underarmour.com/s/article/UA-Rewards-Terms-and-Conditions">UA Rewards Terms/</a>
                    {/* <a href="https://help.underarmour.com/s/article/UA-Rewards-Terms-and-Conditions">Cookie Preferences/</a> */}
                    <a href="https://privacy.underarmour.com/s/article/Residents-of-the-United-States?language=en_US">US and California Privacy Policy/</a>
                    <p>v2.88.3</p>
                </div>
            </div>
        </footer>
    )
}
export default Footer;