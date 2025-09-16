import { useState } from "react";
import styles from "../../dashboard/page.module.css";
import { IoCopyOutline } from "react-icons/io5";
import { PAGE_SIZE } from "../../constants/pagination";

const formatPrice = (price) => {
  const num = Number(String(price).replace(/,/g, ""));
  if (isNaN(num)) return price;
  if (num >= 1000000000)
    return `${new Intl.NumberFormat("fa-IR").format(
      num / 1000000000
    )} میلیارد تومان`;
  if (num >= 1000000)
    return `${new Intl.NumberFormat("fa-IR").format(
      num / 1000000
    )} میلیون تومان`;
  if (num >= 10000) {
    return `${new Intl.NumberFormat("fa-IR").format(num)} هزار تومان`;
  }
  return `${new Intl.NumberFormat("fa-IR").format(num)} تومان`;
};

export function ProductRow({
  product,
  index,
  page,
  isBulkDeleteMode,
  selectedIds,
  handleSelectProduct,
  openEditModal,
  openDeleteModal,
}) {
  const [copiedId, setCopiedId] = useState(null);
  const handleCopyId = async (id) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("خطا در کپی کردن شناسه: ", err);
    }
  };

  return (
    <tr
      key={product.id}
      className={selectedIds.includes(product.id) ? styles.selectedRow : ""}
    >
      {isBulkDeleteMode && (
        <td>
          <label className={styles.checkboxContainer}>
            <input
              type="checkbox"
              checked={selectedIds.includes(product.id)}
              onChange={() => handleSelectProduct(product.id)}
            />
            <span className={styles.customCheckbox}></span>
          </label>
        </td>
      )}
      <td className={styles.rowNumber}>{(page - 1) * PAGE_SIZE + index + 1}</td>
      <td>{product.name}</td>
      <td className={styles.quantity}>{product.quantity}</td>
      <td className={styles.price}>{formatPrice(product.price)}</td>
      <td className={styles.idStyles} title={product.id}>
        {product.id.slice(0, 8)}
      </td>
      <td className={styles.buttons}>
        <div className={styles.action}>
          <button
            title="کپی کامل شناسه کالا"
            onClick={() => handleCopyId(product.id)}
          >
            {copiedId === product.id ? (
              <span className={styles.copiedText}>کپی شد</span>
            ) : (
              <IoCopyOutline className={styles.copyIcon} />
            )}
          </button>
          <button title="ویرایش" onClick={() => openEditModal(product)}>
            <img src="/images/edit.svg" alt="editIcon" />
          </button>
          <button title="حذف" onClick={() => openDeleteModal(product)}>
            <img src="/images/trash.svg" alt="deleteIcon" />
          </button>
        </div>
      </td>
    </tr>
  );
}
