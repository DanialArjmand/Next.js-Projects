import { useMutation } from "@tanstack/react-query";
import apiClient from "../api/apiConfig";
import {
  toastDeleteSuccess,
  toastError,
  toastSuccess,
} from "../utils/toastHelper";

const getMutationErrorMessage = (error) => {
  const apiMessage = error?.response?.data?.message || "";

  if (apiMessage.toLowerCase() === "invalid or expired token") {
    return "دسترسی شما نامعتبر یا منقضی شده است. لطفاً مجدداً وارد شوید.";
  }

  return apiMessage || "خطایی در انجام عملیات رخ داد.";
};

export function useProductMutations({
  onAddSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
  onBulkDeleteSuccess,
  onAnyError,
} = {}) {
  const addProductMutation = useMutation({
    mutationFn: (newProduct) => apiClient.post("/products", newProduct),
    onSuccess: (_data, variables) => {
      toastSuccess(`محصول «${variables.name}» با موفقیت اضافه شد.`);
      onAddSuccess?.(variables);
    },
    onError: (error) => {
      onAnyError?.(error);
      toastError(getMutationErrorMessage(error));
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: (updatedProduct) =>
      apiClient.put(`/products/${updatedProduct.id}`, updatedProduct),
    onSuccess: (_data, variables) => {
      toastSuccess(`محصول «${variables.name}» با موفقیت ویرایش شد.`);
      onUpdateSuccess?.(variables);
    },
    onError: (error) => {
      onAnyError?.(error);
      toastError(getMutationErrorMessage(error));
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: (product) => apiClient.delete(`/products/${product.id}`),
    onSuccess: (_data, variables) => {
      toastDeleteSuccess(`محصول «${variables.name}» با موفقیت حذف شد.`);
      onDeleteSuccess?.(variables);
    },
    onError: (error) => {
      onAnyError?.(error);
      toastError(getMutationErrorMessage(error));
    },
  });

  const bulkDeleteMutation = useMutation({
    mutationFn: (ids) => apiClient.delete("/products", { data: { ids } }),
    onSuccess: (_data, ids) => {
      toastDeleteSuccess(`تعداد ${ids.length} محصول با موفقیت حذف شد.`);
      onBulkDeleteSuccess?.(ids);
    },
    onError: (error) => {
      onAnyError?.(error);
      toastError(getMutationErrorMessage(error));
    },
  });

  return {
    addProductMutation,
    updateProductMutation,
    deleteProductMutation,
    bulkDeleteMutation,
  };
}
