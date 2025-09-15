import { CiLogout } from "react-icons/ci";
import styles from "../../dashboard/page.module.css";
import { useState, useEffect } from "react";

export function ProductsHeader({
  username,
  logout,
  searchTerm,
  setSearchTerm,
}) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.searchProduct}>
        <img src="/images/search-normal.svg" alt="searchIcon" />
        <input
          type="text"
          placeholder="جستجو کالا"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className={styles.adminStyles}>
        <img src="/images/Felix-Vogel-4.svg" alt="profile" />
        <p>
          {isClient ? username : "..."}
          <span>مدیر</span>
        </p>
        <button onClick={logout} title="خروج از حساب کاربری">
          <CiLogout className={styles.iconLogout} />
        </button>
      </div>
    </header>
  );
}
