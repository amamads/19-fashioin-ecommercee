import { BodyXs, CaptionSm, H6 } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { Card } from '@/shared/components/ui/card';
import Link from 'next/link';
import paths from '@/shared/paths';
import getAuth from '@/shared/services/auth.service';
import { redirect } from 'next/navigation';
import { fetchOrdersByUser } from '@/db/queries/order.query';
import SharedAccountHead from '@/features/account/components/SharedAccountHead';

const statusLabels: Record<string, string> = {
  PENDING_PAYMENT: 'در انتظار پرداخت',
  PAID: 'پرداخت شده',
  PROCESSING: 'در حال پردازش',
  SHIPPED: 'ارسال شده',
  DELIVERED: 'تحویل شده',
  CANCELLED: 'لغو شده',
};

const deliveryLabels: Record<string, string> = {
  COURIER: 'ارسال توسط پیک',
  IN_PERSON: 'تحویل حضوری',
};

export default async function OrdersPage() {
  const { user } = await getAuth();
  if (!user) redirect(paths.auth.index);

  const orders = await fetchOrdersByUser(user.id);

  console.log(orders);

  if (orders.length === 0) {
    return (
      <div className="max-w-lg mx-auto space-y-6">
        <SharedAccountHead title="تاریخچه سفارشات" />
        <Card className="p-12 text-center">
          <BodyXs className="text-neutral-11">سودفتری برای نمایش نیست.</BodyXs>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <SharedAccountHead title="تاریخچه سفارشات" />

      <div className="space-y-4">
        {orders.map((order) => {
          const itemsCount = order.items.reduce(
            (sum, item) => sum + item.quantity,
            0,
          );
          const date = new Date(order.createdAt).toLocaleString('fa-IR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <Card key={order.id} className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <H6 className="text-neutral-13">
                    سفارش #{order.id.slice(-6)}{' '}
                  </H6>
                  <CaptionSm className="text-neutral-9">
                    {date} •{' '}
                    {deliveryLabels[order.deliveryMethod] ??
                      order.deliveryMethod}
                  </CaptionSm>
                </div>
                <span
                  className={`text-sm font-medium ${
                    order.status === 'DELIVERED'
                      ? 'text-green-600'
                      : order.status === 'CANCELLED'
                        ? 'text-red-600'
                        : order.status === 'PENDING_PAYMENT'
                          ? 'text-yellow-600'
                          : 'text-neutral-11'
                  }`}
                >
                  {statusLabels[order.status] ?? order.status}
                </span>
              </div>

              {order.address && (
                <div className="border border-neutral-4 rounded-lg p-4 mb-4 col-flex">
                  <CaptionSm className="text-neutral-9">
                    <span className="font-semibold">گیرنده: </span>
                    <span>{order.address.fullName} </span>
                  </CaptionSm>
                  <CaptionSm className="text-neutral-9">
                    <span className="font-semibold">کد پستی: </span>
                    <span>{order.address.postalCode}</span>
                  </CaptionSm>
                  <CaptionSm className="text-neutral-9">
                    <span className="font-semibold">آدرس: </span>
                    <span>
                      {order.address.province}، {order.address.city} ،{' '}
                      {order.address.address}
                    </span>
                  </CaptionSm>
                </div>
              )}

              <div className="flex justify-between items-center border-t border-neutral-4 pt-4">
                <div>
                  <BodyXs className="text-neutral-11">
                    {itemsCount} محصول
                  </BodyXs>
                </div>
                <div className="text-right">
                  <BodyXs className="font-semibold text-neutral-13">
                    {order.total.toLocaleString('fa-IR')} تومان
                  </BodyXs>
                </div>
              </div>

              <Link
                href={paths.checkout.payment(String(order?.id))}
                className="mt-4 block"
              >
                <Button variant="outline" className="w-full">
                  پرداخت
                </Button>
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
