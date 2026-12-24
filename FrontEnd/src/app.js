import {
  fetchCategories,
  fetchOrders,
  createOrder,
  updateOrder,
  deleteOrder,
} from './api/supplyApi.js';
import {
  setOrders,
  getSupplyOrderById,
  addSupplyOrder,
  updateSupplyOrder,
  deleteSupplyOrder,
  filterSupplyOrders,
  getSummaryStats,
} from './data/state.js';
import { validateSupplyInput } from './utils/helpers.js';
import {
  renderCategoryOptions,
  renderSupplyList,
  renderStats,
  renderFormErrors,
  clearFormErrors,
  setFormMode,
  setLoadingState,
  showToast,
} from './ui/render.js';

const supplyForm = document.querySelector('#supply-form');
const cancelEditBtn = document.querySelector('#cancel-edit-btn');
const searchInput = document.querySelector('#search-input');
const filterStatusSelect = document.querySelector('#filter-status');

const refreshUI = () => {
  const keyword = searchInput.value;
  const statusFilter = filterStatusSelect.value;
  const visibleOrders = filterSupplyOrders(keyword, statusFilter);

  renderSupplyList(visibleOrders, {
    onEdit: handleEditRequest,
    onDelete: handleDeleteRequest,
  });
  renderStats(getSummaryStats());
};

const readFormPayload = () => ({
  contractorName: document.querySelector('#contractor-name').value.trim(),
  picEmail: document.querySelector('#pic-email').value.trim(),
  materialName: document.querySelector('#material-name').value.trim(),
  quantity: Number(document.querySelector('#material-qty').value),
  categoryId: Number(document.querySelector('#material-category').value),
  fleetType: document.querySelector('#fleet-type').value,
  totalPrice: Number(document.querySelector('#total-price').value),
  status: document.querySelector('#supply-status').value,
  notes: document.querySelector('#delivery-notes').value.trim(),
});

const resetFormState = () => {
  supplyForm.reset();
  clearFormErrors();
  setFormMode(false);
};

const handleEditRequest = (id) => {
  const targetOrder = getSupplyOrderById(id);
  if (!targetOrder) {
    showToast(`Order supply #${id} tidak ditemukan.`, 'error');
    return;
  }

  clearFormErrors();
  setFormMode(true, targetOrder);
  supplyForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const handleDeleteRequest = async (id) => {
  setLoadingState(true, `Menghapus order supply #${id}...`);
  try {
    await deleteOrder(id);
    const deleted = deleteSupplyOrder(id);
    refreshUI();

    if (Number(document.querySelector('#supply-id').value) === Number(id)) {
      resetFormState();
    }

    showToast(`Order #${id} (${deleted?.materialName || 'supply'}) berhasil dihapus.`);
  } catch (error) {
    showToast(error.message, 'error');
  } finally {
    setLoadingState(false);
  }
};

const handleFormSubmit = async (event) => {
  event.preventDefault();
  clearFormErrors();

  const payload = readFormPayload();
  const { isValid, errors } = validateSupplyInput(payload);

  if (!isValid) {
    renderFormErrors(errors);
    showToast('Periksa kembali isian formulir yang masih belum valid.', 'error');
    return;
  }

  const editingId = document.querySelector('#supply-id').value;
  const isEditing = Boolean(editingId);

  setLoadingState(
    true,
    isEditing
      ? `Menyimpan perubahan order #${editingId}...`
      : 'Menyimpan order supply baru...'
  );

  try {
    if (isEditing) {
      const updated = await updateOrder(editingId, payload);
      updateSupplyOrder(updated);
      showToast(`Order #${updated.id} berhasil diperbarui.`);
    } else {
      const created = await createOrder(payload);
      addSupplyOrder(created);
      showToast(`Order #${created.id} berhasil ditambahkan.`);
    }

    resetFormState();
    refreshUI();
  } catch (error) {
    showToast(error.message, 'error');
  } finally {
    setLoadingState(false);
  }
};

const bootstrapApp = async () => {
  supplyForm.addEventListener('submit', handleFormSubmit);
  cancelEditBtn.addEventListener('click', resetFormState);
  searchInput.addEventListener('input', refreshUI);
  filterStatusSelect.addEventListener('change', refreshUI);

  setLoadingState(true, 'Memuat data order supply dari server...');
  try {
    const [categories, orders] = await Promise.all([
      fetchCategories(),
      fetchOrders(),
    ]);
    renderCategoryOptions(categories);
    setOrders(orders);
    refreshUI();
  } catch (error) {
    showToast(`Gagal terhubung ke server: ${error.message}`, 'error');
  } finally {
    setLoadingState(false);
  }
};

bootstrapApp();