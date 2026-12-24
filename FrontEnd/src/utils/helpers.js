export const formatRupiah = (amount) => {
  const numericAmount = Number(amount) || 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(numericAmount);
};

export const getStatusBadgeClass = (status) => {
  const statusMap = {
    'Menunggu PO': 'badge-po',
    'Siap Muat': 'badge-muat',
    'Dalam Pengiriman': 'badge-kirim',
    Terkirim: 'badge-terkirim',
  };
  return statusMap[status] || 'badge-po';
};

export const validateSupplyInput = (formData) => {
  const errors = {};
  const {
    contractorName,
    picEmail,
    materialName,
    quantity,
    categoryId,
    fleetType,
    totalPrice,
    status,
  } = formData;

  if (!contractorName || contractorName.trim().length < 3) {
    errors.contractorName = 'Nama kontraktor atau proyek wajib diisi (minimal 3 karakter).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!picEmail || !emailPattern.test(picEmail.trim())) {
    errors.picEmail = 'Masukkan email PIC proyek yang valid (contoh: pic@proyek.com).';
  }

  if (!materialName || materialName.trim().length < 3) {
    errors.materialName = 'Nama material & spesifikasi wajib diisi (minimal 3 karakter).';
  }

  const qtyNum = Number(quantity);
  if (!quantity || Number.isNaN(qtyNum) || qtyNum < 1) {
    errors.quantity = 'Jumlah material minimal 1 unit.';
  }

  if (!categoryId || Number.isNaN(Number(categoryId))) {
    errors.category = 'Pilih salah satu kategori material.';
  }

  if (!fleetType) {
    errors.fleetType = 'Pilih armada pengiriman yang sesuai.';
  }

  const priceNum = Number(totalPrice);
  if (!totalPrice || Number.isNaN(priceNum) || priceNum < 50000) {
    errors.totalPrice = 'Total nilai supply minimal Rp 50.000.';
  }

  if (!status) {
    errors.status = 'Pilih status supply.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};