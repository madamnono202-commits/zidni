import { useState, useEffect } from 'react';
import { Package, ShoppingCart, DollarSign, TrendingUp, Clock, CheckCircle, XCircle, BarChart3 } from 'lucide-react';
import { useLang } from '../lib/language';
import { api } from '../lib/api';
import type { AdminStats, Order } from '../lib/api';

export default function AdminDashboard() {
  const { t, isAr } = useLang();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingOrder, setUpdatingOrder] = useState('');

  useEffect(() => {
    Promise.all([api.getAdminStats(), api.getOrders()]).then(([s, o]) => {
      setStats(s);
      setOrders(o);
      setLoading(false);
    });
  }, []);

  const updateStatus = async (orderId: string, status: string) => {
    setUpdatingOrder(orderId);
    try {
      const updated = await api.updateOrderStatus(orderId, status);
      setOrders(prev => prev.map(o => o.id === orderId ? updated : o));
      const newStats = await api.getAdminStats();
      setStats(newStats);
    } catch {
      // ignore
    }
    setUpdatingOrder('');
  };

  const statusBadge = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-gold-tint text-gold-dark';
      case 'confirmed': return 'bg-blue-50 text-blue-700';
      case 'shipped': return 'bg-purple-50 text-purple-700';
      case 'delivered': return 'bg-cod-green-tint text-cod-green-dark';
      case 'cancelled': return 'bg-alert-red-tint text-red-700';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const statusLabel = (status: string) => {
    const labels: Record<string, [string, string]> = {
      pending: ['قيد الانتظار', 'En attente'],
      confirmed: ['مؤكد', 'Confirmé'],
      shipped: ['تم الشحن', 'Expédié'],
      delivered: ['تم التوصيل', 'Livré'],
      cancelled: ['ملغى', 'Annulé'],
    };
    const pair = labels[status] || [status, status];
    return isAr ? pair[0] : pair[1];
  };

  if (loading) {
    return (
      <div className="animate-fade-in min-h-screen bg-surface">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-24 bg-white rounded-lg border border-border/50 animate-skeleton-pulse" />
            ))}
          </div>
          <div className="h-96 bg-white rounded-lg border border-border/50 animate-skeleton-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in min-h-screen bg-surface">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-cairo font-bold text-2xl text-ink-dark">
              {t('لوحة التحكم', 'Tableau de bord')}
            </h1>
            <p className="font-cairo text-sm text-ink-muted mt-1">
              {t('إدارة الطلبات والمنتجات', 'Gestion des commandes et produits')}
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-navy-tint text-navy-deep px-3 py-1.5 rounded-full">
            <BarChart3 size={14} />
            <span className="font-cairo text-xs font-medium">{t('المشرف', 'Admin')}</span>
          </div>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { icon: ShoppingCart, label: t('إجمالي الطلبات', 'Total commandes'), value: stats.total_orders, color: 'text-navy-deep', bg: 'bg-navy-tint' },
              { icon: DollarSign, label: t('إجمالي الإيرادات', 'Revenus totaux'), value: `${stats.total_revenue.toLocaleString()} د.م`, color: 'text-cod-green-dark', bg: 'bg-cod-green-tint' },
              { icon: Clock, label: t('طلبات معلقة', 'En attente'), value: stats.pending_orders, color: 'text-gold-dark', bg: 'bg-gold-tint' },
              { icon: TrendingUp, label: t('طلبات مكتملة', 'Complétées'), value: stats.completed_orders, color: 'text-cod-green-dark', bg: 'bg-cod-green-tint' },
            ].map((card, i) => (
              <div key={i} className="bg-white rounded-lg border border-border/50 p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${card.bg} rounded-lg flex items-center justify-center`}>
                    <card.icon size={18} className={card.color} />
                  </div>
                  <div>
                    <p className="font-cairo text-[11px] text-ink-muted">{card.label}</p>
                    <p className="font-cairo font-bold text-lg text-ink-dark">{card.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Secondary Stats */}
        {stats && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { icon: Package, label: t('المنتجات', 'Produits'), value: stats.total_products },
              { icon: BarChart3, label: t('المقالات', 'Articles'), value: stats.total_blog_posts },
              { icon: CheckCircle, label: t('عروض نشطة', 'Promos actives'), value: stats.active_promos },
            ].map((card, i) => (
              <div key={i} className="bg-white rounded-lg border border-border/50 p-4 text-center">
                <card.icon size={20} className="mx-auto text-ink-muted mb-2" />
                <p className="font-cairo font-bold text-lg text-ink-dark">{card.value}</p>
                <p className="font-cairo text-[11px] text-ink-muted">{card.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Orders Table */}
        <div className="bg-white rounded-lg border border-border/50 overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="font-cairo font-semibold text-lg text-ink-dark">
              {t('الطلبات الأخيرة', 'Commandes récentes')}
            </h2>
          </div>

          {orders.length === 0 ? (
            <div className="p-10 text-center">
              <ShoppingCart size={40} className="mx-auto text-ink-light mb-3" />
              <p className="font-cairo text-ink-muted">
                {t('لا توجد طلبات بعد', 'Aucune commande pour le moment')}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-surface">
                    <th className="px-5 py-3 text-start font-cairo font-medium text-xs text-ink-muted">{t('رقم الطلب', 'N° commande')}</th>
                    <th className="px-5 py-3 text-start font-cairo font-medium text-xs text-ink-muted">{t('العميل', 'Client')}</th>
                    <th className="px-5 py-3 text-start font-cairo font-medium text-xs text-ink-muted">{t('المدينة', 'Ville')}</th>
                    <th className="px-5 py-3 text-start font-cairo font-medium text-xs text-ink-muted">{t('المجموع', 'Total')}</th>
                    <th className="px-5 py-3 text-start font-cairo font-medium text-xs text-ink-muted">{t('الحالة', 'Statut')}</th>
                    <th className="px-5 py-3 text-start font-cairo font-medium text-xs text-ink-muted">{t('إجراءات', 'Actions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id} className="border-t border-border/50 hover:bg-surface/50">
                      <td className="px-5 py-3 font-mono text-xs text-ink-mid">{order.id.slice(0, 8)}...</td>
                      <td className="px-5 py-3">
                        <p className="font-cairo text-sm text-ink-mid">{order.full_name}</p>
                        <p className="font-cairo text-[11px] text-ink-light">{order.phone}</p>
                      </td>
                      <td className="px-5 py-3 font-cairo text-sm text-ink-mid">{order.city}</td>
                      <td className="px-5 py-3 font-cairo font-semibold text-sm text-ink-dark" dir="ltr">{order.total.toLocaleString()} د.م</td>
                      <td className="px-5 py-3">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-cairo font-medium ${statusBadge(order.status)}`}>
                          {statusLabel(order.status)}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        {order.status === 'pending' && (
                          <div className="flex gap-1">
                            <button
                              onClick={() => updateStatus(order.id, 'confirmed')}
                              disabled={updatingOrder === order.id}
                              className="bg-cod-green text-white px-2.5 py-1 rounded text-[11px] font-cairo font-medium hover:bg-cod-green-dark transition-colors disabled:opacity-50"
                            >
                              <CheckCircle size={12} className="inline mr-1" />
                              {t('تأكيد', 'Confirmer')}
                            </button>
                            <button
                              onClick={() => updateStatus(order.id, 'cancelled')}
                              disabled={updatingOrder === order.id}
                              className="bg-alert-red text-white px-2.5 py-1 rounded text-[11px] font-cairo font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
                            >
                              <XCircle size={12} className="inline mr-1" />
                              {t('إلغاء', 'Annuler')}
                            </button>
                          </div>
                        )}
                        {order.status === 'confirmed' && (
                          <button
                            onClick={() => updateStatus(order.id, 'shipped')}
                            disabled={updatingOrder === order.id}
                            className="bg-purple-600 text-white px-2.5 py-1 rounded text-[11px] font-cairo font-medium hover:bg-purple-700 transition-colors disabled:opacity-50"
                          >
                            {t('شحن', 'Expédier')}
                          </button>
                        )}
                        {order.status === 'shipped' && (
                          <button
                            onClick={() => updateStatus(order.id, 'delivered')}
                            disabled={updatingOrder === order.id}
                            className="bg-cod-green text-white px-2.5 py-1 rounded text-[11px] font-cairo font-medium hover:bg-cod-green-dark transition-colors disabled:opacity-50"
                          >
                            {t('تم التوصيل', 'Livré')}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
