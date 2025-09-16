"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import Pagination from "../components/Pagination";
import { ProductsTable } from "../components/ProductsComponents/ProductsTable";
import { ProductsHeader } from "../components/ProductsComponents/ProductsHeader";
import { ProductsActions } from "../components/ProductsComponents/ProductsActions";
import { ProductsModals } from "../components/ProductsComponents/ProductsModals";

import { useAuth } from "../context/AuthContext";
import { useProductsQuery } from "../hooks/useProductsQuery";
import { useProductMutations } from "../hooks/useProductMutations";
import { useSorting } from "../hooks/useSorting";
import useDebouncedValue from "../hooks/useDebouncedValue";
import { usePagination } from "../hooks/usePagination";
import { useBulkActions } from "../hooks/useBulkActions";
import { useModalManager } from "../hooks/useModalManager";
import { PAGE_SIZE } from "../constants/pagination";
import styles from "./page.module.css";

export default function DashboardPage() {
  const queryClient = useQueryClient();
  const { username, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { page, setPage } = usePagination();

  const searchFromUrl = searchParams.get("search") || "";

  const [searchTerm, setSearchTerm] = useState(searchFromUrl);
  const debouncedSearchTerm = useDebouncedValue(searchTerm, 500);

  const { sortConfig, handleSort, sortWithMemo } = useSorting();

  const {
    data: queryData,
    isLoading,
    isError,
    error,
  } = useProductsQuery({
    page: Number(searchParams.get("page")) || 1,
    limit: PAGE_SIZE,
    name: searchFromUrl,
  });

  const products = queryData?.data ?? [];
  const totalPages = queryData?.totalPages ?? 1;
  const sortedProducts = sortWithMemo(products);

  const {
    isBulkDeleteMode,
    setIsBulkDeleteMode,
    selectedIds,
    handleSelectProduct,
    areAllOnPageSelected,
    handleSelectAll,
    handleCancelBulkDelete,
    resetBulkActions,
  } = useBulkActions(sortedProducts);

  const { modalState, openModal, closeModal, deleteModalTitle } =
    useModalManager(selectedIds);

  const mutations = useProductMutations({
    onAddSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["products"] }),
    onUpdateSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["products"] }),
    onDeleteSuccess: () => {
      if (products.length === 1 && page > 1) setPage(page - 1);
      else queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onBulkDeleteSuccess: () => {
      resetBulkActions();
      if (selectedIds.length === products.length && page > 1) setPage(page - 1);
      else queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });

  const addProductHandler = (data) =>
    mutations.addProductMutation.mutate({
      ...data,
      price: Number(data.price),
      quantity: Number(data.quantity),
    });
  const updateProductHandler = (data) =>
    mutations.updateProductMutation.mutate({
      ...modalState.data,
      ...data,
      price: Number(data.price),
      quantity: Number(data.quantity),
    });
  const handleConfirmDeletion = () => {
    if (modalState.type === "DELETE")
      mutations.deleteProductMutation.mutate(modalState.data);
    else if (modalState.type === "BULK_DELETE")
      mutations.bulkDeleteMutation.mutate(selectedIds);
    closeModal();
  };

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (debouncedSearchTerm) {
      params.set("search", debouncedSearchTerm);
      params.set("page", "1");
    } else {
      params.delete("search");
    }

    if (searchParams.toString() !== params.toString()) {
      router.push(`${pathname}?${params.toString()}`);
    }
  }, [debouncedSearchTerm, pathname, router, searchParams]);

  return (
    <div className={styles.pageContainer}>
      <div className={styles.form}>
        <ProductsHeader
          username={username}
          logout={logout}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <main className={styles.main}>
          <ProductsActions
            isBulkDeleteMode={isBulkDeleteMode}
            setIsBulkDeleteMode={setIsBulkDeleteMode}
            handleCancelBulkDelete={handleCancelBulkDelete}
            openAddModal={() => openModal("ADD")}
            openBulkDeleteModal={() => openModal("BULK_DELETE")}
            selectedIds={selectedIds}
            isBulkDeleting={mutations.bulkDeleteMutation.isLoading}
          />

          <div dir="rtl" className={styles.tableProducts}>
            <ProductsTable
              isLoading={isLoading}
              isError={isError}
              error={error}
              products={sortedProducts}
              debouncedSearchTerm={debouncedSearchTerm}
              isBulkDeleteMode={isBulkDeleteMode}
              selectedIds={selectedIds}
              handleSelectProduct={handleSelectProduct}
              areAllOnPageSelected={areAllOnPageSelected}
              handleSelectAll={handleSelectAll}
              page={page}
              sortConfig={sortConfig}
              handleSort={handleSort}
              openEditModal={(product) => openModal("EDIT", product)}
              openDeleteModal={(product) => openModal("DELETE", product)}
            />
          </div>

          {totalPages > 1 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          )}
        </main>

        <ProductsModals
          modalState={modalState}
          closeModal={closeModal}
          addProductHandler={addProductHandler}
          updateProductHandler={updateProductHandler}
          handleConfirmDeletion={handleConfirmDeletion}
          deleteModalTitle={deleteModalTitle}
          selectedIds={selectedIds}
          mutations={mutations}
        />
      </div>
    </div>
  );
}
