
'use client';

import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/ui/drawer';
import { useCartStore } from '@/stores/useProductStore';
import { formatPrice } from '@/utils/commonFunction';
import { Delete } from 'lucide-react';
import Image from 'next/image';
import { MdOutlineAddShoppingCart } from 'react-icons/md';
import { TEXT_COLOR } from './navbar';
import { useCreateOrder } from '@/services/orders/orders.hook';
import useAuthStore from '@/stores/useAuthStore';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface Image {
  id: number;
  url: string;
  type: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

interface Shipping {
  weight_lbs: string | null;
  dimensions: {
    length: string | null;
    width: string | null;
    height: string | null;
  };
  origin: string;
  class: string;
}

interface CartItem {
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
  shipping: Shipping;
  images: Image[];
  seo: any | null;
  tags: string[];
  variants: any[];
  created_at: string;
  updated_at: string;
}

const CustomSideBar = ({ onClose }: { onClose: () => void }) => {
  const { clearCart, getTotalItems, items, getTotalPrice, removeItem, updateQuantity } = useCartStore();
  const { push } = useRouter();
  const { userInfo } = useAuthStore();

  const onSuccess = () => {
    clearCart();
    push('/track-orders');
    onClose(); 
  };

  const { mutate: createOrder } = useCreateOrder(onSuccess);

  // Handle incrementing item quantity using Zustand
  const handleIncrement = (id: string) => {
    const item = items.find((item) => item.id === id);
    if (item && (!item.max_order_quantity || item.quantity < item.max_order_quantity)) {
      updateQuantity(id, item.quantity + 1);
    }
  };

  // Handle decrementing item quantity using Zustand
  const handleDecrement = (id: string) => {
    const item = items.find((item) => item.id === id);
    if (item && item.quantity > item.min_order_quantity) {
      updateQuantity(id, item.quantity - 1);
    }
  };

  // Handle removing item using Zustand
  const handleRemove = (id: string) => {
    removeItem(id);
  };

  const handleCheckout = () => {
    const userId = userInfo?.user_id;

    if (!userId) {
      push('/login');
      onClose(); 
      return;
    }

    const payload = {
      user_id: userInfo?.user_id,
      total: getTotalPrice(),
      payment_method: 'cod',
      items: items.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
        price: Number(item.price),
        name: item.name,
        sku: item.sku,
      })),
    };
    createOrder(payload);
  };

  return (
    <div className="w-full p-3 sm:p-6 bg-white shadow-lg min-h-full z-[200] !overflow-auto">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>
      {items.length === 0 ? (
        <p className="text-sm">Your cart is empty.</p>
      ) : (
        items.map((item) => (
          <div key={item.id} className="flex items-center mb-4">
            {item.images[0]?.url && (
              <img
                src={item.images[0].url}
                alt={item.name}
                width={64}
                height={64}
                className="w-16 h-16 object-cover rounded-md mr-4"
              />
            )}
            <div className="flex-1">
              <h3 className="text-sm font-semibold">{item.name}</h3>
              <p className="text-sm text-gray-600">{formatPrice(Number(item.price))}</p>
              <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
              <p className="text-sm text-gray-600">Category: {item.category}</p>
              <p className="text-sm text-gray-600">Brand: {item.brand}</p>
              <p className="text-sm text-gray-600">SKU: {item.sku}</p>
              {item.short_description && (
                <p className="text-sm text-gray-600">{item.short_description}</p>
              )}
              <div className="flex items-center space-x-2 mt-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDecrement(item.id)}
                  disabled={item.quantity <= item.min_order_quantity}
                >
                  -
                </Button>
                <span>{item.quantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleIncrement(item.id)}
                  disabled={item.max_order_quantity ? item.quantity >= item.max_order_quantity : false}
                >
                  +
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleRemove(item.id)}
                >
                  <Delete className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))
      )}
      <p className="text-sm text-gray-600">
        Total Items: <span className="font-semibold">{getTotalItems()}</span>
      </p>
      <div className="flex justify-between mt-4">
        <span className="text-lg font-semibold">Estimated Total</span>
        <span className="text-lg font-semibold">{formatPrice(Number(getTotalPrice().toFixed(2)))}</span>
      </div>
      <p className="text-sm text-gray-600">
        Taxes, discounts, and shipping calculated at checkout
      </p>
      <Button disabled={items.length === 0} className="bg-accent w-full mt-4" onClick={handleCheckout}>
        Check Out
      </Button>
      <Button
        variant="outline"
        className="w-full mt-2"
        onClick={() => clearCart()}
      >
        Clear Cart
      </Button>
    </div>
  );
};

const ICON_WRAPPER = 'flex flex-col items-center text-xs gap-1';
const ICON_SIZE = 24;

const CartDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Drawer direction="right" open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <div className={ICON_WRAPPER}>
          <MdOutlineAddShoppingCart size={ICON_SIZE} className={`${TEXT_COLOR}`} />
          <span className={`hidden lg:flex ${TEXT_COLOR}`}>Cart</span>
        </div>
      </DrawerTrigger>
      <DrawerContent className="h-full w-80 fixed right-0 top-0 z-[100]">
        <CustomSideBar onClose={() => setIsOpen(false)} />
      </DrawerContent>
    </Drawer>
  );
};

export default CartDrawer;
