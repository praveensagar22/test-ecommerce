const mongoose = require('mongoose');
const slugify = require('slugify');

const variantSchema = new mongoose.Schema({
    sku: { type: String, required: true, unique: true },
    attributes: {
        size: { type: String },
        color: { type: String },
    },
    basePrice: { type: Number, required: true }, // Internal base price (INR)
    internationalPrices: {
        USD: { type: Number },
        EUR: { type: Number },
        GBP: { type: Number },
        AUD: { type: Number },
        CAD: { type: Number },
    },
    stock: { type: Number, required: true, default: 0 },
    weight: { type: Number }, // in grams
});

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, lowercase: true },
    description: { type: String, required: true },
    shortDescription: { type: String },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    brand: { type: String },
    images: [{ type: String }],
    variants: [variantSchema],
    seo: {
        title: { type: String },
        metaDescription: { type: String },
        keywords: [{ type: String }],
    },
    status: { type: String, enum: ['draft', 'active', 'archived'], default: 'draft' },
}, {
    timestamps: true,
});

productSchema.pre('save', function (next) {
    if (this.isModified('name')) {
        this.slug = slugify(this.name, { lower: true, strict: true });
    }
    next();
});

// Indexes for search and SEO
productSchema.index({ name: 'text', description: 'text', brand: 'text' });
productSchema.index({ slug: 1 });

module.exports = mongoose.model('Product', productSchema);
