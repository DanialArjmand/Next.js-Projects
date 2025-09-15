import Link from "next/link";
import styles from "./notfound.module.css";

function NotFoundPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.errorCode}>404</h1>
      <p className={styles.message}>صفحه مورد نظر یافت نشد</p>
      <Link href="/" className={styles.link}>
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
}

export default NotFoundPage;
