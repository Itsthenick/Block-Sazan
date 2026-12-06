import ActionForm from './ActionForm';
import { saveProduct } from '@/app/admin/actions/products';
import { uploadUrl } from '@/lib/uploads';
import type { Category, Product } from '@/lib/db';

export default function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const preview = uploadUrl('products', product?.main_image);
  const isNew = !product;

  return (
    <div className="card form-card">
      <ActionForm action={saveProduct.bind(null, product?.id ?? null)} multipart>
        <div className="input-group">
          <input
            type="text"
            name="title"
            defaultValue={product?.title}
            placeholder="نام محصول، مثلاً بلوک سیمانی ۲۰ سانتی"
            required
          />
        </div>

        <div className="input-group">
          <select name="category_id" defaultValue={product?.category_id ?? ''}>
            <option value="">انتخاب دسته‌بندی</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {preview && (
          <div className="current-preview">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt={product?.title} />
          </div>
        )}
        <div className="input-group">
          <label className="file-label">{isNew ? 'عکس اصلی محصول' : 'تغییر عکس اصلی (اختیاری)'}</label>
          <input type="file" name="main_image" accept="image/png, image/jpeg, image/webp" />
        </div>

        <div className="input-group">
          <input type="text" name="dimensions" defaultValue={product?.dimensions ?? ''} placeholder="ابعاد، مثلاً ۲۰ × ۲۰ × ۴۰" />
        </div>
        <div className="input-group">
          <input type="text" name="short_description" defaultValue={product?.short_description ?? ''} placeholder="توضیح کوتاه محصول" />
        </div>
        <div className="input-group">
          <textarea name="description" defaultValue={product?.description ?? ''} placeholder="توضیح کامل محصول" />
        </div>
        <div className="input-group">
          <input type="number" name="sort_order" defaultValue={product?.sort_order ?? ''} placeholder="ترتیب نمایش، مثلاً 1" />
        </div>

        <label className="checkbox-label">
          <input type="checkbox" name="is_active" defaultChecked={product ? !!product.is_active : true} />
          نمایش محصول در سایت
        </label>
        <label className="checkbox-label">
          <input type="checkbox" name="is_featured" defaultChecked={!!product?.is_featured} />
          نمایش در محصولات منتخب صفحه اصلی
        </label>

        <button type="submit" className="btn" style={{ marginTop: 18 }}>
          {isNew ? 'ذخیره محصول' : 'ذخیره تغییرات'}
        </button>
      </ActionForm>
    </div>
  );
}
