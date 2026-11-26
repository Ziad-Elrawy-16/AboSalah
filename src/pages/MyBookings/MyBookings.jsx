import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import ConfirmModal from '../../components/ConfirmModal/ConfirmModal';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import useFetch from '../../hooks/useFetch';
import usePageMeta from '../../hooks/usePageMeta';
import * as bookingService from '../../services/bookingService';
import { errMsg } from '../../utils/errors';
import { STATUS } from '../../utils/labels';

export default function MyBookings() {
  usePageMeta('حجوزاتي');
  const [tick, setTick] = useState(0), [target, setTarget] = useState(null), [busy, setBusy] = useState(false);
  const { data, loading, error } = useFetch(bookingService.mine, [tick]);
  const cancel = async () => {
    setBusy(true);
    try { await bookingService.cancel(target._id); toast.success('تم إلغاء الحجز'); setTarget(null); setTick(t => t + 1); }
    catch (e) { toast.error(errMsg(e)); setTarget(null); } finally { setBusy(false); }
  };
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="mb-6 border-s-4 border-primary ps-3 font-serif text-3xl font-bold">حجوزاتي</h1>
      {loading ? <LoadingSpinner /> : error ? <div className="alert alert-error">{error}</div> : data.length === 0 ? (
        <div className="text-center py-12">لا توجد حجوزات بعد. <Link to="/men">تصفح البدل واحجز موعدك</Link></div>
      ) : (
        <div className="grid gap-4">
          {data.map(b => {
            const [label, color] = STATUS[b.status];
            return (
              <div className="flex flex-wrap items-center justify-between gap-3 border border-base-300 bg-base-100 p-4" key={b._id}>
                <div><strong>{b.product?.name || 'منتج محذوف'}</strong> <span className="text-sm text-base-content/60">المقاس {b.selectedSize}</span>
                  <div className="text-sm">الموعد: {b.appointmentDate} – <span dir="ltr">{b.appointmentTime}</span></div>
                  <div className="text-sm text-base-content/60">رقم الحجز: <span dir="ltr">{b.bookingReference}</span></div></div>
                <div className="flex items-center gap-2">
                  <span className={`badge ${color}`}>{label}</span>
                  {['pending', 'confirmed'].includes(b.status) && new Date(`${b.appointmentDate}T${b.appointmentTime}`) - Date.now() > 2 * 3600 * 1000 && <button className="btn btn-outline btn-error btn-sm" onClick={() => setTarget(b)}>إلغاء</button>}
                </div>
              </div>);
          })}
        </div>
      )}
      <ConfirmModal show={!!target} title="إلغاء الحجز" message="هل تريد إلغاء هذا الحجز؟ يمكن الإلغاء قبل الموعد بساعتين على الأقل." confirmText="إلغاء الحجز" busy={busy} onConfirm={cancel} onCancel={() => setTarget(null)} />
    </div>
  );
}
