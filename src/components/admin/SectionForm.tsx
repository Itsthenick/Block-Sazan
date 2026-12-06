import ActionForm from './ActionForm';
import { saveSection } from '@/app/admin/actions/content';
import { uploadUrl } from '@/lib/uploads';
import type { HomepageSection } from '@/lib/db';

export default function SectionForm({ section }: { section?: HomepageSection }) {
  const preview = uploadUrl('homepage', section?.image);
  return (
    <div className="card form-card">
      <ActionForm action={saveSection.bind(null, section?.id ?? null)} multipart>
        <div className="input-group">
          <input type="text" name="title" defaultValue={section?.title} placeholder="عنوان بخش" required />
        </div>
        <div className="input-group">
          <textarea name="description" defaultValue={section?.description ?? ''} placeholder="توضیحات بخش" />
        </div>
        {preview && (
          <div className="current-preview">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt={section?.title} />
          </div>
        )}
        <div className="input-group">
          <input type="file" name="image" accept="image/png, image/jpeg, image/webp" />
        </div>
        <div className="input-group">
          <input type="number" name="sort_order" defaultValue={section?.sort_order ?? ''} placeholder="ترتیب نمایش" />
        </div>
        <label className="checkbox-label">
          <input type="checkbox" name="is_active" defaultChecked={section ? !!section.is_active : true} />
          نمایش در سایت
        </label>
        <button type="submit" className="btn" style={{ marginTop: 20 }}>
          {section ? 'ذخیره تغییرات' : 'ذخیره بخش'}
        </button>
      </ActionForm>
    </div>
  );
}
