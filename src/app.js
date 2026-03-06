const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const errorMiddleware = require('./middlewares/error.middleware');
const ApiResponse = require('./utils/ApiResponse');

const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Routes
const authRoutes = require('./modules/auth/routes/auth.routes');
const userRoutes = require('./modules/users/routes/user.routes');
const categoryRoutes = require('./modules/categories/routes/category.routes');
const productRoutes = require('./modules/products/routes/product.routes');
const inventoryRoutes = require('./modules/inventory/routes/inventory.routes');
const cartRoutes = require('./modules/cart/routes/cart.routes');
const couponRoutes = require('./modules/coupons/routes/coupon.routes');
const orderRoutes = require('./modules/orders/routes/order.routes');
const paymentRoutes = require('./modules/payments/routes/payment.routes');
const shippingRoutes = require('./modules/shipping/routes/shipping.routes');
const taxRoutes = require('./modules/taxes/routes/tax.routes');
const reviewRoutes = require('./modules/reviews/routes/review.routes');
const analyticsRoutes = require('./modules/analytics/routes/analytics.routes');

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/shipping', shippingRoutes);
app.use('/api/taxes', taxRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/uploads', express.static('public/uploads'));

const { swaggerUi, specs } = require('./config/swagger');

// Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Health Check
app.get('/api/health', (req, res) => {
    res.status(200).json(new ApiResponse(200, null, 'Server is healthy'));
});

// Centralized Error Handling
app.use(errorMiddleware);

module.exports = app;
