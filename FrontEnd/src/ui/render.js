import { formatRupiah, getStatusBadgeClass } from '../utils/helpers.js';

const createMetaItem = (label, value) => {
  const wrapper = document.createElement('div');
  wrapper.className = 'supply-meta-item';

  const strongLabel = document.createElement('strong');
  strongLabel.textContent = `${label}: `;

  const valueSpan = document.createElement('span');
  valueSpan.textContent = value;

  wrapper.appendChild(strongLabel);
  wrapper.appendChild(valueSpan);
  return wrapper;
};

export const renderCategoryOptions = (categories = []) => {
  const selectEl = document.querySelector('#material-category');
  selectEl.replaceChildren();

  const defaultOption = document.createElement('option');
  defaultOption.value = '';
  defaultOption.textContent = '-- Pilih Material --';
  selectEl.appendChild(defaultOption);

  categories.forEach((cat) => {
    const option = document.createElement('option');
    option.value = String(cat.id);
    option.textContent = cat.name;
    selectEl.appendChild(option);
  });
};

const createSupplyCard = (order, handlers) => {
  const {
    id,
    contractorName,
    picEmail,
    materialName,
    quantity,
    category,
    fleetType,
    totalPrice,
    status,
    notes,
  } = order;

  const card = document.createElement('article');
  card.className = 'supply-card';
  card.dataset.id = id;

  // Top Row: Material Title, Order ID, and Status Badge
  const topRow = document.createElement('div');
  topRow.className = 'supply-card-top';

  const titleGroup = document.createElement('div');
  const titleEl = document.createElement('h3');
  titleEl.className = 'supply-title';
  titleEl.textContent = `${materialName} (${quantity} unit)`;

  const subEl = document.createElement('span');
  subEl.className = 'supply-sub';
  subEl.textContent = `Order #${id} • ${contractorName}`;

  titleGroup.appendChild(titleEl);
  titleGroup.appendChild(subEl);

  const badge = document.createElement('span');
  badge.className = `badge ${getStatusBadgeClass(status)}`;
  badge.textContent = status;

  topRow.appendChild(titleGroup);
  topRow.appendChild(badge);
  card.appendChild(topRow);

  // Meta Info Grid
  const metaGrid = document.createElement('div');
  metaGrid.className = 'supply-meta';
  metaGrid.appendChild(createMetaItem('Kategori', category?.name || '-'));
  metaGrid.appendChild(createMetaItem('Armada', fleetType));
  metaGrid.appendChild(createMetaItem('Email PIC', picEmail));
  metaGrid.appendChild(createMetaItem('Status', status));
  card.appendChild(metaGrid);

  // Notes (optional)
  if (notes && notes.trim() !== '') {
    const notesEl = document.createElement('p');
    notesEl.className = 'supply-notes';
    notesEl.textContent = `Catatan: ${notes}`;
    card.appendChild(notesEl);
  }

  // Footer: Total Price + Action Buttons
  const footer = document.createElement('div');
  footer.className = 'supply-card-footer';

  const priceEl = document.createElement('span');
  priceEl.className = 'supply-price';
  priceEl.textContent = formatRupiah(totalPrice);

  const actions = document.createElement('div');
  actions.className = 'supply-actions';

  const editBtn = document.createElement('button');
  editBtn.type = 'button';
  editBtn.className = 'btn btn-sm btn-edit';
  editBtn.textContent = 'Edit';
  editBtn.addEventListener('click', () => handlers.onEdit(id));

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'btn btn-sm btn-delete';
  deleteBtn.textContent = 'Hapus';
  deleteBtn.addEventListener('click', () => handlers.onDelete(id));

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  footer.appendChild(priceEl);
  footer.appendChild(actions);
  card.appendChild(footer);

  return card;
};

export const renderSupplyList = (orders, handlers) => {
  const container = document.querySelector('#supply-list-container');
  const emptyState = document.querySelector('#empty-state');

  container.replaceChildren();

  if (orders.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  orders.forEach((order) => {
    const cardElement = createSupplyCard(order, handlers);
    container.appendChild(cardElement);
  });
};

export const renderStats = ({ total, active, done, totalRevenue }) => {
  document.querySelector('#stat-total').textContent = String(total);
  document.querySelector('#stat-active').textContent = String(active);
  document.querySelector('#stat-done').textContent = String(done);
  document.querySelector('#stat-revenue').textContent = formatRupiah(totalRevenue);
};

export const clearFormErrors = () => {
  const errorSpans = document.querySelectorAll('.error-msg');
  errorSpans.forEach((span) => {
    span.textContent = '';
  });

  const invalidInputs = document.querySelectorAll('.input-invalid');
  invalidInputs.forEach((input) => {
    input.classList.remove('input-invalid');
  });
};

export const renderFormErrors = (errors) => {
  clearFormErrors();

  Object.entries(errors).forEach(([fieldName, message]) => {
    const errorEl = document.querySelector(`#error-${fieldName}`);
    const inputEl = document.querySelector(`[name="${fieldName}"]`);

    if (errorEl) {
      errorEl.textContent = message;
    }
    if (inputEl) {
      inputEl.classList.add('input-invalid');
    }
  });
};

export const setFormMode = (isEditing, orderData = null) => {
  const heading = document.querySelector('#form-heading');
  const submitBtn = document.querySelector('#submit-btn');
  const cancelBtn = document.querySelector('#cancel-edit-btn');
  const idInput = document.querySelector('#supply-id');

  if (isEditing && orderData) {
    heading.textContent = `Edit Order #${orderData.id}`;
    submitBtn.textContent = 'Simpan Perubahan';
    cancelBtn.classList.remove('hidden');

    idInput.value = orderData.id;
    document.querySelector('#contractor-name').value = orderData.contractorName;
    document.querySelector('#pic-email').value = orderData.picEmail;
    document.querySelector('#material-name').value = orderData.materialName;
    document.querySelector('#material-qty').value = orderData.quantity;
    document.querySelector('#material-category').value = String(orderData.categoryId);
    document.querySelector('#fleet-type').value = orderData.fleetType;
    document.querySelector('#total-price').value = orderData.totalPrice;
    document.querySelector('#supply-status').value = orderData.status;
    document.querySelector('#delivery-notes').value = orderData.notes || '';
  } else {
    heading.textContent = 'Tambah Order Supply';
    submitBtn.textContent = 'Simpan Order Supply';
    cancelBtn.classList.add('hidden');
    idInput.value = '';
  }
};

export const setLoadingState = (isLoading, message = 'Memproses data supply...') => {
  const banner = document.querySelector('#status-banner');
  const bannerText = document.querySelector('#status-banner-text');
  const submitBtn = document.querySelector('#submit-btn');

  if (isLoading) {
    bannerText.textContent = message;
    banner.classList.remove('hidden');
    submitBtn.disabled = true;
  } else {
    banner.classList.add('hidden');
    submitBtn.disabled = false;
  }
};

export const showToast = (message, type = 'success') => {
  const container = document.querySelector('#toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'toast-error' : 'toast-success'}`;
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3500);
};