import ActionForm from './ActionForm';
import Field, { Card, Check } from './Field';
import ImageField from './ImageField';
import { saveSection } from '@/app/admin/actions/content';
import { uploadUrl } from '@/lib/uploads';
import type { HomepageSection } from '@/lib/db';

export default function SectionForm({ section }: { section?: HomepageSection }) {
  return (
    <ActionForm action={saveSection.bind(null, section?.id ?? null)} multipart>
      <Card title="محتوای بخش">
        <div className="a-grid">
          <Field label="عنوان" htmlFor="title" full>
            <input id="title" type="text" name="title" defaultValue={section?.title} required />
          </Field>
          <Field label="توضیحات" htmlFor="description" full>
            <textarea id="description" name="description" defaultValue={section?.description ?? ''} rows={5} />
          </Field>
          <ImageField name="image" label="تصویر" current={uploadUrl('homepage', section?.image)} wide />
        </div>
      </Card>
      <Card title="نمایش در سایت">
        <div className="a-grid">
          <Check name="is_active" label="نمایش در سایت" defaultChecked={section ? !!section.is_active : true} />
          <Field label="ترتیب نمایش" htmlFor="sort_order" hint="عدد کمتر، بالاتر نمایش داده می‌شود.">
            <input id="sort_order" type="number" name="sort_order" defaultValue={section?.sort_order ?? ''} placeholder="1" />
          </Field>
        </div>
      </Card>
      <button type="submit" className="a-btn primary">
        {section ? 'ذخیره تغییرات' : 'ذخیره بخش'}
      </button>
    </ActionForm>
  );
}
