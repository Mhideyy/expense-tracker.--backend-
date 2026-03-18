import trans from "../models/trans.js";

const createTrans = async (req, res) => {
  const { userId, ...others } = req.body;
  const { id } = req.user;
  try {
    const previousTrans = await trans.find({ userId: id });

    const determineType =
      others.category === "salary" ||
      others.category === "bonus" ||
      others.category === "reimbursement" ||
      others.category === "gift"
        ? "income"
        : "expense";
    let bal = 0;
    previousTrans.forEach((tran) => {
      if (tran.type === "income") bal += tran.amount;
      else bal -= tran.amount;
    });

    const newBalance =
      determineType === "income" ? bal + others.amount : bal - others.amount;
    const transaction = new trans({
      ...others,
      userId: id,
      balaceAfter: newBalance,
      type: determineType,
    });

    const savedTrans = await transaction.save();
    res.status(201).json({
      message: "Transaction created successfully",
      transaction: savedTrans,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// get all transactions for a user
const getTrans = async (req, res) => {
  const { id } = req.user;
  try {
    const transactions = await trans.find({ userId: id });
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get one transaction
const getTaskById = async (req, res) => {
  // extracting the transaction ID from the request parameters and storing it in a variable called id
  const userId = req.user.id;
  const { id } = req.params;
  try {
    // find the transaction by its ID using the findOne method of the trans
    const findTask = await trans.findOne({ _id: id, userId });
    if (!findTask) {
      return res.status(404).json({ message: "transaction not found" });
    }
    res.status(200).json(findTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getSummary
const getSummary = async (req, res) => {
  const { id } = req.user;

  try {
    const summary = await trans.find({ userId: id });
    const getMonth = summary.date.getMonth();
    const totalIncome = summary
      .filter((tran) => tran.type === "income")
      // using the reduce method to calculate the total income by summing up the amount of each transaction that has a type of "income"
      .reduce((acc, tran) => acc + tran.amount, 0);
    const totalExpense = summary
      .filter((tran) => tran.type === "expense")
      // using the reduce method to calculate the total expense by summing up the amount of each transaction that has a type of "expense"
      .reduce((acc, tran) => acc + tran.amount, 0);

    const bal = totalIncome - totalExpense;
    res.status(200).json({
      [`${getMonth + 1}`]: { totalIncome, totalExpense, balance: bal },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getBalance

const getBalance = async (req, res) => {
  const { id } = req.user;
  try {
    const user = await trans.find({ userId: id });
    let income = 0;
    let expense = 0;

    user.forEach((tran) => {
      if (tran.type === "income") income += tran.amount;
      else expense += tran.amount;
    });
    const balance = income - expense;
    res.status(200).json({ balance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get category

const getCategory = async (req, res) => {
  const { id } = req.user;
  try {
    const user = await trans.find({ userId: id });
    const categorySummary = {};

    // iterating over each transaction in the user array and categorizing them based on their category and type (income or expense). It creates an object called categorySummary where each key is a category and the value is an object containing the total income and total expense for that category.
    user.forEach((tran) => {
      // checking if the category of the current transaction (tran.category) already exists as a key in the categorySummary object. If it doesn't exist, it initializes that key with an object containing income and expense properties set to 0.
      if (!categorySummary[tran.category]) {
        // if the category does not exist in the categorySummary object, it creates a new entry for that category with initial values of income and expense set to 0.
        categorySummary[tran.category] = {
          income: 0,
          expense: 0,
        };
      }
      if (tran.type === "income") {
        categorySummary[tran.category].income += tran.amount;
      } else {
        categorySummary[tran.category].expense += tran.amount;
      }
    });

    res.status(200).json(categorySummary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  createTrans,
  getTrans,
  getTaskById,
  getSummary,
  getBalance,
  getCategory,
};
