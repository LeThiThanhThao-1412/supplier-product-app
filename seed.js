const mongoose = require('mongoose');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');
require('dotenv').config();

// Kết nối MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Đã kết nối MongoDB'))
.catch(err => console.log(err));

// Dữ liệu mẫu
const seedData = async () => {
  try {
    // Xóa dữ liệu cũ
    await Supplier.deleteMany({});
    await Product.deleteMany({});

    // Tạo nhà cung cấp
    const supplier1 = await Supplier.create({
      name: 'Công ty TNHH ABC',
      address: '123 Đường ABC, Quận 1, TP.HCM',
      phone: '02838223344'
    });

    const supplier2 = await Supplier.create({
      name: 'Công ty CP XYZ',
      address: '456 Đường XYZ, Quận 3, TP.HCM',
      phone: '02839998877'
    });

    const supplier3 = await Supplier.create({
      name: 'Doanh nghiệp tư nhân DEF',
      address: '789 Đường DEF, Quận 5, TP.HCM',
      phone: '02837776655'
    });

    // Tạo sản phẩm
    await Product.create([
      {
        name: 'Laptop Dell XPS 13',
        price: 28990000,
        quantity: 15,
        supplierId: supplier1._id
      },
      {
        name: 'iPhone 14 Pro Max',
        price: 32990000,
        quantity: 8,
        supplierId: supplier2._id
      },
      {
        name: 'Samsung Galaxy S23 Ultra',
        price: 26990000,
        quantity: 12,
        supplierId: supplier3._id
      },
      {
        name: 'MacBook Pro 16 inch',
        price: 45990000,
        quantity: 5,
        supplierId: supplier1._id
      },
      {
        name: 'iPad Pro 12.9 inch',
        price: 27990000,
        quantity: 10,
        supplierId: supplier2._id
      }
    ]);

    console.log('Dữ liệu mẫu đã được thêm thành công!');
    process.exit(0);
  } catch (error) {
    console.error('Lỗi khi thêm dữ liệu mẫu:', error);
    process.exit(1);
  }
};

seedData();