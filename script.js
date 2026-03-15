function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

const products = [
    new Product("P01", "Laptop Dell XPS", 35000000, 5, "Electronics", true),
    new Product("P02", "Chuột Logitech", 500000, 0, "Accessories", false),
    new Product("P03", "Bàn phím cơ Mạch Xuôi", 1200000, 10, "Accessories", true),
    new Product("P04", "MacBook Pro M3", 40000000, 2, "Electronics", true),
    new Product("P05", "Tai nghe Sony WH-1000XM5", 7500000, 15, "Accessories", true),
    new Product("P06", "Màn hình LG 27 inch", 8000000, 0, "Electronics", true)
];

const nameAndPriceArr = products.map(product => {
    return { name: product.name, price: product.price };
});
console.log("--- Câu 3 ---");
console.log(nameAndPriceArr);

const inStockProducts = products.filter(product => product.quantity > 0);
console.log("\n--- Câu 4 ---");
console.log(inStockProducts);

const hasExpensiveProduct = products.some(product => product.price > 30000000);
console.log("\n--- Câu 5 ---");
console.log(hasExpensiveProduct);

const accessoriesProducts = products.filter(product => product.category === "Accessories");
const isAllAccessoriesAvailable = accessoriesProducts.every(product => product.isAvailable === true);
console.log("\n--- Câu 6 ---");
console.log(isAllAccessoriesAvailable);

const totalInventoryValue = products.reduce((total, product) => {
    return total + (product.price * product.quantity);
}, 0);
console.log("\n--- Câu 7 ---");
console.log(totalInventoryValue);

console.log("\n--- Câu 8 ---");
for (const product of products) {
    const statusStr = product.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${product.name} - ${product.category} - ${statusStr}`);
}

console.log("\n--- Câu 9 ---");
const firstProduct = products[0];
for (const key in firstProduct) {
    console.log(`Thuộc tính: ${key} | Giá trị: ${firstProduct[key]}`);
}

const availableAndInStockNames = products
    .filter(product => product.isAvailable === true && product.quantity > 0)
    .map(product => product.name);

console.log("\n--- Câu 10 ---");
console.log(availableAndInStockNames);