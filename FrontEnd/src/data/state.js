let supplyState = [];

export const setOrders = (orders = []) => {
  supplyState = orders.map((item) => ({ ...item }));
  return getSupplyOrders();
};

export const getSupplyOrders = () => supplyState.map((item) => ({ ...item }));

export const getSupplyOrderById = (id) => {
  const found = supplyState.find((item) => Number(item.id) === Number(id));
  return found ? { ...found } : null;
};

export const addSupplyOrder = (createdOrder) => {
  supplyState.unshift({ ...createdOrder });
  return { ...createdOrder };
};

export const updateSupplyOrder = (updatedOrder) => {
  supplyState = supplyState.map((item) =>
    Number(item.id) === Number(updatedOrder.id) ? { ...updatedOrder } : item
  );
  return { ...updatedOrder };
};

export const deleteSupplyOrder = (id) => {
  const target = getSupplyOrderById(id);
  supplyState = supplyState.filter((item) => Number(item.id) !== Number(id));
  return target;
};

export const filterSupplyOrders = (searchKeyword = '', statusFilter = 'Semua') => {
  const normalizedKeyword = searchKeyword.trim().toLowerCase();

  return supplyState
    .filter((item) => {
      const { contractorName, materialName, category, fleetType, status } = item;
      const categoryName = category?.name || '';
      const matchesStatus = statusFilter === 'Semua' || status === statusFilter;
      const matchesKeyword =
        !normalizedKeyword ||
        contractorName.toLowerCase().includes(normalizedKeyword) ||
        materialName.toLowerCase().includes(normalizedKeyword) ||
        categoryName.toLowerCase().includes(normalizedKeyword) ||
        fleetType.toLowerCase().includes(normalizedKeyword);

      return matchesStatus && matchesKeyword;
    })
    .map((item) => ({ ...item }));
};

export const getSummaryStats = () => {
  const total = supplyState.length;
  const active = supplyState.filter(
    ({ status }) => status === 'Siap Muat' || status === 'Dalam Pengiriman'
  ).length;
  const done = supplyState.filter(({ status }) => status === 'Terkirim').length;

  const totalRevenue = supplyState.reduce(
    (sum, { totalPrice }) => sum + (Number(totalPrice) || 0),
    0
  );

  return {
    total,
    active,
    done,
    totalRevenue,
  };
};