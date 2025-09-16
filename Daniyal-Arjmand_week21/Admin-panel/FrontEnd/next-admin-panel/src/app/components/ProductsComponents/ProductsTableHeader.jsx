import styles from "../../dashboard/page.module.css";

export function ProductsTableHeader({
  isBulkDeleteMode,
  areAllOnPageSelected,
  handleSelectAll,
  sortConfig,
  handleSort,
}) {
  return (
    <thead>
      <tr>
        {isBulkDeleteMode && (
          <th className={styles.checkboxAll}>
            <label className={styles.checkboxContainer}>
              <input
                type="checkbox"
                checked={areAllOnPageSelected}
                onChange={handleSelectAll}
              />
              <span className={styles.customCheckbox}></span>
              <span className={styles.selectAllText}>انتخاب همه</span>
            </label>
          </th>
        )}
        <th className={styles.rowNumber}>ردیف</th>
        <th className={styles.nameProducts}>نام کالا</th>
        <th className={styles.quantity}>
          <div className={styles.sortableHeader}>
            موجودی
            <div className={styles.sortIcons}>
              <span
                onClick={() => handleSort("quantity", "descending")}
                className={`${styles.sortIcon} ${
                  sortConfig.key === "quantity" &&
                  sortConfig.direction === "descending"
                    ? styles.activeDesc
                    : ""
                }`}
              >
                ▲
              </span>
              <span
                onClick={() => handleSort("quantity", "ascending")}
                className={`${styles.sortIcon} ${
                  sortConfig.key === "quantity" &&
                  sortConfig.direction === "ascending"
                    ? styles.activeAsc
                    : ""
                }`}
              >
                ▼
              </span>
            </div>
          </div>
        </th>
        <th className={styles.price}>
          <div className={styles.sortableHeader}>
            قیمت
            <div className={styles.sortIcons}>
              <span
                onClick={() => handleSort("price", "descending")}
                className={`${styles.sortIcon} ${
                  sortConfig.key === "price" &&
                  sortConfig.direction === "descending"
                    ? styles.activeDesc
                    : ""
                }`}
              >
                ▲
              </span>
              <span
                onClick={() => handleSort("price", "ascending")}
                className={`${styles.sortIcon} ${
                  sortConfig.key === "price" &&
                  sortConfig.direction === "ascending"
                    ? styles.activeAsc
                    : ""
                }`}
              >
                ▼
              </span>
            </div>
          </div>
        </th>
        <th className={styles.idStyles}>شناسه کالا</th>
        <th className={styles.buttons}></th>
      </tr>
    </thead>
  );
}
