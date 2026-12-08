import ActionForm from './ActionForm';
import Field, { Card, Check } from './Field';
import ImageField from './ImageField';
import { saveProduct } from '@/app/admin/actions/products';
import { uploadUrl } from '@/lib/uploads';
import type { Category, Product } from '@/lib/db';

export default function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const isNew = !product;

  return (
    <ActionForm action={saveProduct.bind(null, product?.id ?? null)} multipart>
      <Card title="اطلاعات اصلی">
        <div className="a-grid">
          <Field label="نام محصول" htmlFor="title" full>
            <input id="title" type="text" name="title" defaultValue={product?.title} placeholder="مثلاً بلوک سیمانی ۲۰ سانتی" required />
          </Field>
          <Field label="دسته‌بندی" htmlFor="category_id">
            <select id="category_id" name="category_id" defaultValue={product?.category_id ?? ''}>
              <option value="">بدون دسته‌بندی</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="ابعاد" htmlFor="dimensions" hint="مثلاً ۲۰ × ۲۰ × ۴۰">
            <input id="dimensions" type="text" name="dimensions" defaultValue={product?.dimensions ?? ''} />
          </Field>
          <Field label="توضیح کوتاه" htmlFor="short_description" hint="در کارت محصول نمایش داده می‌شود." full>
            <input id="short_description" type="text" name="short_description" defaultValue={product?.short_description ?? ''} />
          </Field>
          <Field label="توضیح کامل" htmlFor="description" hint="در صفحه خود محصول نمایش داده می‌شود." full>
            <textarea id="description" name="description" defaultValue={product?.description ?? ''} rows={6} />
          </Field>
        </div>
      </Card>

      <Card title="تصویر اصلی">
        <div className="a-grid">
          <ImageField
            name="main_image"
            label={isNew ? 'عکس محصول' : 'عکس اصلی'}
            current={uploadUrl('products', product?.main_image)}
            hint={isNew ? 'بهتر است عکس واضح و از روبه‌رو باشد.' : 'برای تغییر، عکس جدید انتخاب کنید.'}
            wide
          />
        </div>
      </Card>

      <Card title="نمایش در سایت">
        <div className="a-grid">
          <Check name="is_active" label="نمایش محصول در سایت" hint="با خاموش‌کردن، محصول مخفی می‌شود ولی حذف نمی‌شود." defaultChecked={product ? !!product.is_active : true} />
          <Check name="is_featured" label="محصول منتخب" hint="در بخش محصولات منتخب صفحه اصلی دیده می‌شود." defaultChecked={!!product?.is_featured} />
          <Field label="ترتیب نمایش" htmlFor="sort_order" hint="عدد کمتر، بالاتر نمایش داده می‌شود.">
            <input id="sort_order" type="number" name="sort_order" defaultValue={product?.sort_order ?? ''} placeholder="1" />
          </Field>
        </div>
      </Card>

      <div className="a-form-actions" style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
        <button type="submit" className="a-btn primary">
          {isNew ? 'ذخیره محصول' : 'ذخیره تغییرات'}
        </button>
      </div>
    </ActionForm>
  );
}
