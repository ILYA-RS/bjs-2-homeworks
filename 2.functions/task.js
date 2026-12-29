function getArrayParams(...arr) {
  let min = Infinity;
  let max = -Infinity;
  let sum = 0;

  for (const value of arr) {
    min = Math.min(min, value);
    max = Math.max(max, value);
    sum += value;
  }

  const avg = Number((sum / arr.length).toFixed(2));
  return { min, max, avg };
}

function summElementsWorker(...arr) {
  if (arr.length === 0) {
    return 0;
  }

  return arr.reduce((sum, value) => sum + value, 0);
}

function differenceMaxMinWorker(...arr) {
  if (arr.length === 0) {
    return 0;
  }

  return Math.max(...arr) - Math.min(...arr);
}

function differenceEvenOddWorker(...arr) {
  if (arr.length === 0) {
    return 0;
  }

  let evenSum = 0;
  let oddSum = 0;

  for (const value of arr) {
    if (value % 2 === 0) {
      evenSum += value;
    } else {
      oddSum += value;
    }
  }

  return evenSum - oddSum;
}

function averageEvenElementsWorker(...arr) {
  let evenSum = 0;
  let evenCount = 0;

  for (const value of arr) {
    if (value % 2 === 0) {
      evenSum += value;
      evenCount++;
    }
  }

  return evenCount === 0 ? 0 : evenSum / evenCount;
}

function makeWork(arrOfArr, func) {
  let maxWorkerResult = -Infinity;

  for (const values of arrOfArr) {
    const result = func(...values);

    if (result > maxWorkerResult) {
      maxWorkerResult = result;
    }
  }

  return maxWorkerResult;
}
