import { Link } from 'react-router-dom';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import useFetch from '../../hooks/useFetch';
import usePageMeta from '../../hooks/usePageMeta';
import { stats } from '../../services/adminService';
import { STATUS } from '../../utils/labels';

const panel = 'rounded-box border border-base-300 bg-base-100 p-4';
export default function Dashboard() {
  usePageMeta('لوحة التحكم');
  const { data: s, loading, error } = useFetch(stats, []);
  if (loading) return <LoadingSpinner />;
  if (error) return <div className="alert alert-error">{error}</div>;
  const cards = [['إجمالي المنتجات', s.products], ['إجمالي المستخدمين', s.users], ['إجمالي الحجوزات', s.bookings], ['حجوزات معلّقة', s.pendingBookings], ['المخزون المتاح', s.availableStock]];
  const max = Math.max(1, ...Object.values(s.bookingsByStatus));
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">لوحة المعلومات</h1>
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {cards.map(([t, v]) => <div key={t} className="h-full border border-t-4 border-base-300 border-t-primary bg-base-100 p-4"><div className="text-sm text-base-content/60">{t}</div><div className="block text-3xl font-bold">{v.toLocaleString('ar-EG')}</div></div>)}
      </div>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className={`${panel} lg:col-span-2`}><h2 className="mb-4 text-base font-semibold">الحجوزات حسب الحالة</h2>
          {Object.entries(STATUS).map(([k, [label, , bar]]) => { const n = s.bookingsByStatus[k] || 0; return (
            <div key={k} className="mb-3"><div className="flex justify-between text-sm"><span>{label}</span><span>{n}</span></div>
              <progress className={`progress ${bar} w-full`} value={n} max={max} /></div>); })}
        </div>
        <div className={`${panel} lg:col-span-3`}><h2 className="mb-4 text-base font-semibold">أحدث الحجوزات</h2>
          {s.recentBookings.length === 0 ? <div className="text-sm text-base-content/60">لا توجد حجوزات بعد.</div> : (
            <div className="overflow-x-auto"><table className="table"><thead><tr><th>المرجع</th><th>العميل</th><th>المنتج</th><th>الموعد</th><th>الحالة</th></tr></thead>
              <tbody>{s.recentBookings.map(b => <tr key={b._id}><td dir="ltr">{b.bookingReference}</td><td>{b.customerName}</td><td>{b.product?.name || '—'}</td><td className="text-sm">{b.appointmentDate} <span dir="ltr">{b.appointmentTime}</span></td><td><span className={`badge ${STATUS[b.status][1]}`}>{STATUS[b.status][0]}</span></td></tr>)}</tbody></table></div>)}
          <Link to="/admin/products" className="mt-2 inline-block text-sm text-primary">إدارة المنتجات</Link>
        </div>
      </div>
    </>
  );
}
