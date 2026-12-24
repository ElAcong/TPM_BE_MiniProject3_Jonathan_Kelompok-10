export const simulateDelay = (ms = 550) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

export const simulateAsyncRequest = async (operationName, callback, delayMs = 550) => {
  await simulateDelay(delayMs);

  try {
    return callback();
  } catch (error) {
    throw new Error(`Gagal ${operationName}: ${error.message}`);
  }
};
