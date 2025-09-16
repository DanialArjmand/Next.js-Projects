import AddModal from "../modals/AddModal";
import EditModal from "../modals/EditModal";
import DeleteModal from "../modals/DeleteModal";

export function ProductsModals({
  modalState,
  closeModal,
  addProductHandler,
  updateProductHandler,
  handleConfirmDeletion,
  deleteModalTitle,
  mutations,
}) {
  return (
    <>
      <AddModal
        isOpen={modalState.type === "ADD"}
        onClose={closeModal}
        onAddProduct={addProductHandler}
        isSubmitting={mutations.addProductMutation.isLoading}
      />
      <EditModal
        isOpen={modalState.type === "EDIT"}
        onClose={closeModal}
        product={modalState.data}
        onUpdateProduct={updateProductHandler}
        isSubmitting={mutations.updateProductMutation.isLoading}
      />
      <DeleteModal
        isOpen={
          modalState.type === "DELETE" || modalState.type === "BULK_DELETE"
        }
        onClose={closeModal}
        onConfirm={handleConfirmDeletion}
        title={deleteModalTitle}
        isSubmitting={
          mutations.deleteProductMutation.isLoading ||
          mutations.bulkDeleteMutation.isLoading
        }
      />
    </>
  );
}
