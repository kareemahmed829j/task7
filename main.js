
// اكتب كود JavaScript فيه مصفوفة منتجات تحتوي على بيانات واقعية،
// وعايز تعمل فلترة ذكية للمنتجات بناءً على عدة شروط مع بعض (price – category – availability – rating).

const products = [
{ name: "Laptop", category: "Electronics", price: 25000, instock: true, rating: 4.7},
{ name: "Smartphone", category: "Electronics", price: 15000, inStock: false, rating: 4.2},
{name: "Smart Watch", category: "Electronics", price: 900, instock: true, rating: 4.5 },
{name: "Headphones", category: "Electronics", price: 800, inStock: true, rating: 3.9 },
{ name:"T-shirt", category: "Clothing", price: 350, inStock: true, rating: 4.1},
{name: "Sneakers", category: "clothing", price: 900, instock: false, rating: 4.6 },
{ name: "Jacket", category: "Clothing", price: 1200, inStock: true, rating: 4.8 },
{ name: "Backpack", category: "Accessories", price: 500, instock: true, rating: 4.3 },
{name: "Sunglasses", category: "Accessories", price: 700, inStock: false, rating: 3.7 },
]







// ---------------------------------------------------------------------------------------------
//  المنتجات المتوفرة فقط (inStock = true)
let instockFilter = products.filter((product) => product.instock )
// ---------------------------------------------------------------------
// المنتجات اللي سعرها أقل من 1000 جنيه
let priceFilter = products.filter((product) => product.price < 1000 )
// ----------------------------------------------------------------------------
// المنتجات ذات التقييم العالي (rating >= 4.5)
let ratingFilter = products.filter((product) => product.rating >= 4.5)
// -----------------------------------------------------------------------------
// منتجات من نوع معين (مثلاً category ) وسعرها أقل من 5000 ومتوفره
let categoryFilter = products.filter((product) => product.category === "Electronics" && 
product.price < 5000
)
// -----------------------------------------------------------------------------------------------------








// اعمل function تطبع اسم الفلتر وبعده المنتجات اللي خرجت منه

function printproduct (title ,arr,) {
    console.log(title)

arr.forEach((product) => {
    console.log(`${product.name} - ${product.price} EGP - ${product.rating}`)
});




}
printproduct("المنتجات المتوفره" , products)

printproduct("$المنتجات الارخص من 1000" , priceFilter)

printproduct("المنتجات ذات التقيم العالي" , ratingFilter)
printproduct("$الالكترونيات الاقل من 5000" , ratingFilter)






