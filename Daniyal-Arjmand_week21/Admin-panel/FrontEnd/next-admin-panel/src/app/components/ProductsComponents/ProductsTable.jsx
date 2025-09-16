import styles from "../../dashboard/page.module.css";
import { ProductsTableHeader } from "./ProductsTableHeader";
import { ProductRow } from "./ProductRow";

export function ProductsTable(props) {
  const {
    isLoading,
    isError,
    error,
    products,
    debouncedSearchTerm,
    isBulkDeleteMode,
  } = props;

  const renderTableBody = () => {
    if (isLoading)
      return (
        <tr>
          <td
            colSpan={isBulkDeleteMode ? 7 : 6}
            style={{ textAlign: "center" }}
          >
            درحال بارگذاری...
          </td>
        </tr>
      );
    if (isError)
      return (
        <tr>
          <td
            colSpan={isBulkDeleteMode ? 7 : 6}
            style={{ textAlign: "center" }}
          >
            {error.response?.data?.message ===
            "Page 1 is out of bounds. There are only 0 pages."
              ? "محصولی یافت نشد"
              : error.message || "خطا در دریافت اطلاعات"}
          </td>
        </tr>
      );
    if (products.length === 0)
      return (
        <tr>
          <td
            colSpan={isBulkDeleteMode ? 7 : 6}
            className={styles.noProductsText}
          >
            {debouncedSearchTerm ? "محصولی یافت نشد" : "هیچ محصولی ثبت نشده"}
          </td>
        </tr>
      );

    return products.map((product, index) => (
      <ProductRow
        key={product.id}
        product={product}
        index={index}
        page={props.page}
        isBulkDeleteMode={props.isBulkDeleteMode}
        selectedIds={props.selectedIds}
        handleSelectProduct={props.handleSelectProduct}
        openEditModal={props.openEditModal}
        openDeleteModal={props.openDeleteModal}
      />
    ));
  };

  return (
    <table>
      <ProductsTableHeader
        isBulkDeleteMode={props.isBulkDeleteMode}
        areAllOnPageSelected={props.areAllOnPageSelected}
        handleSelectAll={props.handleSelectAll}
        sortConfig={props.sortConfig}
        handleSort={props.handleSort}
      />
      <tbody>{renderTableBody()}</tbody>
    </table>
  );
}
