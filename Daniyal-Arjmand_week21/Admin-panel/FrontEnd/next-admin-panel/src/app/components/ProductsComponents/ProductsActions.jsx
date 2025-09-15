import styles from "../../dashboard/page.module.css";

export function ProductsActions({
  isBulkDeleteMode,
  setIsBulkDeleteMode,
  handleCancelBulkDelete,
  openBulkDeleteModal,
  selectedIds,
  isBulkDeleting,
  openAddModal,
}) {
  return (
    <div className={styles.headTitle}>
      <div className={styles.title}>
        <img src="/images/setting-3.svg" alt="settingIcon" />
        <h2>مدیریت کالا</h2>
      </div>
      <div className={styles.buttonContainer}>
        {!isBulkDeleteMode ? (
          <>
            <button className={styles.addButton} onClick={openAddModal}>
              افزودن محصول
            </button>
            <button
              className={styles.deleteGroup}
              onClick={() => setIsBulkDeleteMode(true)}
            >
              حذف گروهی
            </button>
          </>
        ) : (
          <>
            <button
              className={styles.cancelButton}
              onClick={handleCancelBulkDelete}
            >
              لغو
            </button>
            <button
              className={styles.deleteConfirm}
              onClick={openBulkDeleteModal}
              disabled={selectedIds.length === 0 || isBulkDeleting}
            >
              {isBulkDeleting ? "در حال حذف..." : `حذف (${selectedIds.length})`}
            </button>
          </>
        )}
      </div>
      
    </div>
  );
}
