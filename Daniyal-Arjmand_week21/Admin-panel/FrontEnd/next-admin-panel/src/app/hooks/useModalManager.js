import { useState, useMemo } from "react";
import styles from "../../app/dashboard/page.module.css";

export function useModalManager(selectedIds = []) {
  const [modalState, setModalState] = useState({ type: null, data: null });

  const openModal = (type, data = null) => setModalState({ type, data });
  const closeModal = () => setModalState({ type: null, data: null });

  const deleteModalTitle = useMemo(() => {
    if (modalState.type === "DELETE" && modalState.data) {
      return (
        <>
          آیا از حذف محصول
          <span className={styles.highlightedName}>
            «{modalState.data.name}»
          </span>
          مطمئن هستید؟
        </>
      );
    }
    if (modalState.type === "BULK_DELETE") {
      return (
        <>
          آیا از حذف
          <span className={styles.highlightedName}>«{selectedIds.length}»</span>
          محصول مطمئن هستید؟
        </>
      );
    }
    return "";
  }, [modalState, selectedIds]);

  return {
    modalState,
    openModal,
    closeModal,
    deleteModalTitle,
  };
}