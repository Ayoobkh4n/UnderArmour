import styles from '@/app/styles/component/Payment.module.scss'

const PaymentItem = ({ payment }) => {
    return (
        <li className={styles.footerImages}>
            <img src={payment} />

        </li>
    )
}

export default PaymentItem;