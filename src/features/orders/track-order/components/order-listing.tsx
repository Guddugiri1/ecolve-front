'use client';

import SectionTitle from '@/components/global/SectionTitle';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import ContainerProvider from '@/providers/ContainerProvider';
import { useGetOrders } from '@/services/orders/orders.hook';
import useAuthStore from '@/stores/useAuthStore';
import { AlertCircle, Box, Calendar, MapPin, PackageCheck, Phone, Truck, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { FaRupeeSign } from 'react-icons/fa6';
import { formatPrice } from '@/utils/commonFunction';

// Define interfaces for API response
interface ApiImage {
  id: number;
  url: string;
  type: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

interface ApiShipping {
  weight_lbs: string | null;
  dimensions: {
    length: string | null;
    width: string | null;
    height: string | null;
  };
  origin: string;
  class: string;
}

interface ApiProduct {
  item: {
    id: string;
    name: string;
    sku: string;
    slug: string;
    category: string;
    brand: string;
    status: string;
    visibility: string;
    short_description: string;
    full_description: string;
    price: string;
    sale_price: string | null;
    cost_price: string | null;
    quantity: number;
    stock_status: string;
    allow_backorders: number;
    min_order_quantity: number;
    max_order_quantity: number | null;
    shipping: ApiShipping;
    images: ApiImage[];
    created_at: string;
    updated_at: string;
  };
  quantity: number;
  price: string;
}

interface ApiOrder {
  id: number;
  status: 'pending' | 'processing' | 'shipped' | 'in_transit' | 'delivered' | 'cancelled';
  user_id: number;
  total: string;
  payment_status: 'paid' | 'unpaid';
  transaction_id: string | null;
  products: ApiProduct[];
}

// Interface for component's order data
interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  category: string;
  brand: string;
  sku: string;
  short_description: string;
  image_url: string | null;
}

interface Order {
  id: string;
  status: 'pending' | 'processing' | 'shipped' | 'in_transit' | 'delivered' | 'cancelled';
  location: string;
  items: OrderItem[];
  date: string;
  estimatedDelivery: string;
  total: number;
  deliveryAddress: string;
  contactNumber: string;
}

// Type for useGetOrders return value
interface OrdersResponse {
  count: number;
  orders: ApiOrder[];
}

// Status progress mapping
const statusProgress: Record<Order['status'], { step: number; label: string; icon: React.ReactNode }> = {
  pending: { step: 1, label: 'Order Placed', icon: <PackageCheck className="w-5 h-5 text-blue-500" /> },
  processing: { step: 2, label: 'Processing', icon: <PackageCheck className="w-5 h-5 text-blue-500" /> },
  shipped: { step: 3, label: 'Shipped', icon: <Truck className="w-5 h-5 text-yellow-500" /> },
  in_transit: { step: 4, label: 'In Transit', icon: <MapPin className="w-5 h-5 text-orange-500" /> },
  delivered: { step: 5, label: 'Delivered', icon: <Box className="w-5 h-5 text-green-500" /> },
  cancelled: { step: 0, label: 'Cancelled', icon: <AlertCircle className="w-5 h-5 text-red-500" /> },
};

const TrackOrderPage: React.FC = () => {
  const { userInfo } = useAuthStore();
  const { push } = useRouter();
  const { data: orderList, isFetching: isLoading, error }:any = useGetOrders(userInfo?.user_id?.toString() || '');
  const [orders, setOrders] = useState<Order[]>([]);

  // Map API orders to component's Order interface
  useEffect(() => {
    if (orderList?.orders) {
      const mappedOrders: Order[] = orderList.orders.map((apiOrder: ApiOrder) => ({
        id: apiOrder.id.toString(),
        status: apiOrder.status,
        location: apiOrder.products[0]?.item.shipping.origin || 'Unknown', // Use shipping origin if available
        items: apiOrder.products.map((product) => ({
          name: product.item.name,
          quantity: product.quantity,
          price: parseFloat(product.price),
          category: product.item.category,
          brand: product.item.brand,
          sku: product.item.sku,
          short_description: product.item.short_description,
          image_url: product.item.images[0]?.url || null,
        })),
        // date: apiOrder.created_at?.split('T')[0] || new Date().toISOString().split('T')[0], // Use API created_at if available
        // estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Placeholder
        total: parseFloat(apiOrder.total),
        deliveryAddress: userInfo?.address || 'Unknown', // Use userInfo.address if available
        contactNumber: userInfo?.phone || 'Unknown', // Use userInfo.phone instead of email
      }));
      setOrders(mappedOrders);
    }
  }, [orderList, userInfo]);

  // Loading state
  if (isLoading) {
    return (
      <ContainerProvider className="bg-gray-50">
        <SectionTitle title="Track Your Orders" />
        <div className="space-y-4">
          {[...Array(3)].map((_, index) => (
            <Skeleton key={index} className="h-24 w-full rounded-md" />
          ))}
        </div>
      </ContainerProvider>
    );
  }

  // Error state
  if (error) {
    return (
      <ContainerProvider>
        <SectionTitle title="Track Your Orders" />
        <Card className="p-6 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-lg text-gray-600">{error.message || 'Failed to load orders. Please try again later.'}</p>
          <Button className="mt-4" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </Card>
      </ContainerProvider>
    );
  }

  // No orders found
  if (orders.length === 0) {
    return (
      <ContainerProvider>
        <SectionTitle title="Track Your Orders" />
        <Card className="p-6 text-center">
          <PackageCheck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-lg text-gray-600">No orders found.</p>
          <Button className="mt-4" onClick={() => push('/product')}>
            Start Shopping
          </Button>
        </Card>
      </ContainerProvider>
    );
  }

  // Main content
  return (
    <ContainerProvider>
      <SectionTitle title="Track Your Orders" />
      <Accordion type="single" collapsible className="space-y-4">
        {orders.map((order) => (
          <AccordionItem
            key={order.id}
            value={order.id}
            className="border rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <AccordionTrigger className="px-4 py-3 hover:bg-gray-50">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  {statusProgress[order.status]?.icon || <AlertCircle className="w-5 h-5 text-gray-500" />}
                  <span className="font-semibold text-lg">Order #{order.id}</span>
                </div>
                <Badge
                  variant={order.status === 'delivered' ? 'default' : 'secondary'}
                  className="text-sm"
                >
                  {statusProgress[order.status].label || 'Unknown Status'}
                </Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 py-2">
              <Card className="bg-gray-50">
                <CardHeader>
                  <CardTitle className="text-lg">Order Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Status Timeline */}
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      {Object.values(statusProgress)
                        .filter((status) => status.step > 0)
                        .map((status, index) => (
                          <div key={index} className="flex flex-col items-center">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${statusProgress[order.status]?.step >= status.step
                                  ? 'bg-blue-500 text-white'
                                  : 'bg-gray-200 text-gray-500'
                                }`}
                            >
                              {status.step}
                            </div>
                            <span className="text-xs mt-1">{status.label}</span>
                          </div>
                        ))}
                    </div>
                    <div className="absolute top-3 left-0 right-0 h-1 bg-gray-200">
                      <div
                        className="h-1 bg-blue-500"
                        style={{
                          width: `${((statusProgress[order.status]?.step || 0) / 5) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Order Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Truck className="w-5 h-5 text-blue-500" />
                        <span>Status: {statusProgress[order.status].label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-red-500" />
                        <span>Location: {order.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-green-500" />
                        <span>Ordered on: {order.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-purple-500" />
                        <span>Est. Delivery: {order.estimatedDelivery}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <User className="w-5 h-5 text-gray-500" />
                        <span>Delivery Address: {order.deliveryAddress}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-5 h-5 text-gray-500" />
                        <span>Contact: {order.contactNumber}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaRupeeSign className="w-5 h-5 text-yellow-500" />
                        <span>Total: {formatPrice(order.total)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Items List */}
                  <div>
                    <h3 className="font-semibold mb-4 text-lg">Items</h3>
                    <div className="space-y-4">
                      {order.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex gap-4 p-4 bg-white rounded-lg shadow-sm border"
                        >
                          {item.image_url ? (
                            <Image
                              src={item.image_url}
                              alt={item.name}
                              width={80}
                              height={80}
                              className="w-20 h-20 object-cover rounded-md"
                            />
                          ) : (
                            <div className="w-20 h-20 bg-gray-200 rounded-md flex items-center justify-center">
                              <span className="text-gray-500 text-sm">No Image</span>
                            </div>
                          )}
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <h4 className="font-semibold text-base">{item.name}</h4>
                              <span className="text-gray-600">
                                {formatPrice(item.price * item.quantity)}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                            <p className="text-sm text-gray-600">Category: {item.category}</p>
                            <p className="text-sm text-gray-600">Brand: {item.brand}</p>
                            <p className="text-sm text-gray-600">SKU: {item.sku}</p>
                            {item.short_description && (
                              <p className="text-sm text-gray-500 mt-1">
                                {item.short_description}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </ContainerProvider>
  );
};

export default TrackOrderPage;