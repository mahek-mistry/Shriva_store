/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { formatPrice, generateOrderNumber } from '../src/utils/format';
import { resolveImageUrl } from '../src/utils/imageUrl';
import {
  isValidEmail,
  normalizeIndianMobile,
  validateAddressForm,
  validateBookingForm,
  validateLoginForm,
  validateRegisterForm,
} from '../src/utils/validation';
import { mapCatalogData } from '../src/services/productService';
import { buildWhatsAppBookingMessage } from '../src/services/orderService';
import {
  deleteAddressEntry,
  loginLocalUser,
  registerLocalUser,
  resetLocalPassword,
  saveAddressEntry,
  setDefaultAddressEntry,
} from '../src/services/authService';

const mockStorage = {};

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(async key =>
    Object.prototype.hasOwnProperty.call(mockStorage, key)
      ? mockStorage[key]
      : null,
  ),
  setItem: jest.fn(async (key, value) => {
    mockStorage[key] = value;
  }),
  removeItem: jest.fn(async key => {
    delete mockStorage[key];
  }),
}));

beforeEach(() => {
  Object.keys(mockStorage).forEach(key => delete mockStorage[key]);
  jest.clearAllMocks();
});

jest.setTimeout(90000);

describe('Shriva Jewels utilities and services', () => {
  test('formats Indian currency prices correctly', () => {
    expect(formatPrice(125)).toBe('₹125');
    expect(formatPrice(1250)).toBe('₹1,250');
  });

  test('generates SJ-YYMMDD-XXXX booking reference', () => {
    const ref = generateOrderNumber();
    expect(ref).toMatch(/^SJ-\d{6}-[A-Z2-9]{4}$/);
  });

  test('validates Indian mobile numbers and emails', () => {
    expect(normalizeIndianMobile('+91 98983 84604')).toBe('9898384604');
    expect(normalizeIndianMobile('12345')).toBeNull();
    expect(isValidEmail('priya@example.com')).toBe(true);
    expect(isValidEmail('invalid')).toBe(false);

    const errors = validateBookingForm({
      name: 'P',
      mobile: '123',
      email: 'bad',
      pincode: '123',
    });
    expect(errors.name).toBeTruthy();
    expect(errors.mobile).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.pincode).toBeTruthy();
  });

  test('resolves product and category image URLs matching website rules', () => {
    expect(resolveImageUrl('images/products/01_heart_hoops.png', 400)).toBe(
      'https://www.shriva.store/images/products/400w/01_heart_hoops.webp',
    );
    expect(
      resolveImageUrl(
        'https://res.cloudinary.com/demo/image/upload/v1/sample.jpg',
        400,
      ),
    ).toBe(
      'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_400/v1/sample.jpg',
    );
  });

  test('maps Supabase catalog and builds WhatsApp booking message', () => {
    const { categories, products } = mapCatalogData(
      [
        {
          id: 'cat-1',
          slug: 'earrings',
          name: 'Earrings',
          description: 'Everyday hoops',
          image_url: 'images/products/01_heart_hoops.png',
          sort_order: 1,
        },
      ],
      [
        {
          id: 'prod-uuid-1',
          category_id: 'cat-1',
          name: 'Heart Hoops',
          slug: 'heart-hoops',
          sku: 'NEW-E00',
          price: 125,
          sale_price: null,
          is_featured: true,
          units: 1,
          image_url: 'images/products/01_heart_hoops.webp',
        },
      ],
    );

    expect(categories).toHaveLength(1);
    expect(products[0].inStock).toBe(true);
    expect(products[0].category).toBe('earrings');

    const msg = buildWhatsAppBookingMessage({
      customer: {
        name: 'Priya Sharma',
        mobile: '9898384604',
        email: 'priya@example.com',
      },
      lines: [{ product: products[0], quantity: 2 }],
      orderNumber: 'SJ-261206-ABCD',
    });

    expect(msg).toContain('SHRIVA JEWELS — NEW BOOKING REQUEST');
    expect(msg).toContain('SJ-261206-ABCD');
    expect(msg).toContain('Heart Hoops');
    expect(msg).toContain('₹250');
  });

  test('validates login, registration, and address forms', () => {
    expect(validateLoginForm({ email: 'bad', password: '123' })).toEqual({
      email: 'Please enter a valid email address.',
      password: 'Password must be at least 6 characters.',
    });

    const regErrors = validateRegisterForm({
      name: 'A',
      email: 'priya@example.com',
      mobile: '9898384604',
      password: 'secret1',
      confirmPassword: 'secret2',
    });
    expect(regErrors.name).toBeTruthy();
    expect(regErrors.confirmPassword).toBeTruthy();

    const addrErrors = validateAddressForm({
      fullName: 'Priya Sharma',
      mobile: '9898384604',
      street: '123 Ring Road',
      city: 'Surat',
      state: 'Gujarat',
      pincode: '395007',
    });
    expect(Object.keys(addrErrors)).toHaveLength(0);
  });

  test('manages local customer auth and saved addresses', async () => {
    const created = await registerLocalUser({
      name: 'Priya Sharma',
      email: 'Priya@Example.com',
      mobile: '+91 98983 84604',
      password: 'password123',
    });
    expect(created.email).toBe('priya@example.com');
    expect(created.mobile).toBe('9898384604');

    await expect(
      registerLocalUser({
        name: 'Priya Duplicate',
        email: 'priya@example.com',
        mobile: '9898384604',
        password: 'password123',
      }),
    ).rejects.toThrow('An account with this email already exists.');

    await resetLocalPassword({
      email: 'priya@example.com',
      newPassword: 'newpassword123',
    });
    const signedIn = await loginLocalUser({
      email: 'priya@example.com',
      password: 'newpassword123',
    });
    expect(signedIn.id).toBe(created.id);

    const list1 = await saveAddressEntry({
      id: 'addr-1',
      label: 'Home',
      fullName: 'Priya Sharma',
      mobile: '9898384604',
      street: '101 Heritage Homes',
      city: 'Surat',
      state: 'Gujarat',
      pincode: '395007',
    });
    expect(list1).toHaveLength(1);
    expect(list1[0].isDefault).toBe(true);

    const list2 = await saveAddressEntry({
      id: 'addr-2',
      label: 'Work',
      fullName: 'Priya Sharma',
      mobile: '9898384604',
      street: '202 Diamond Plaza',
      city: 'Surat',
      state: 'Gujarat',
      pincode: '395002',
      isDefault: false,
    });
    expect(list2).toHaveLength(2);

    const list3 = await setDefaultAddressEntry('addr-2');
    expect(list3.find(a => a.id === 'addr-2').isDefault).toBe(true);

    const afterDelete = await deleteAddressEntry('addr-2');
    expect(afterDelete).toHaveLength(1);
    expect(afterDelete[0].isDefault).toBe(true);
  });
});

test('HomeScreen renders all sections and social icons without undefined components', async () => {
  jest.useFakeTimers();
  global.fetch = jest.fn(async () => ({
    ok: true,
    text: async () => '[]',
  }));
  let renderer;
  try {
    const HomeScreen = require('../src/screens/Home/HomeScreen').default;
    const { CatalogProvider } = require('../src/store/catalogStore');
    const { CartProvider } = require('../src/store/cartStore');
    const { SafeAreaProvider } = require('react-native-safe-area-context');

    const navStub = { navigate: jest.fn() };
    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider
          initialMetrics={{
            frame: { x: 0, y: 0, width: 390, height: 844 },
            insets: { top: 0, left: 0, right: 0, bottom: 0 },
          }}>
          <CatalogProvider>
            <CartProvider>
              <HomeScreen navigation={navStub} />
            </CartProvider>
          </CatalogProvider>
        </SafeAreaProvider>,
      );
    });
    expect(renderer.toJSON()).toBeTruthy();
  } finally {
    if (renderer) {
      await ReactTestRenderer.act(async () => {
        renderer.unmount();
      });
    }
    jest.useRealTimers();
  }
});

test('App preserves persisted cart and wishlist when catalog fetch fails offline', async () => {
  mockStorage['@shriva/cart_v1'] = JSON.stringify([
    { id: 'heart-hoops', quantity: 2 },
  ]);
  mockStorage['@shriva/wishlist_v1'] = JSON.stringify(['heart-hoops']);
  global.fetch = jest.fn(async () => {
    throw new Error('Network request failed');
  });

  const App = require('../src/App').default;
  let renderer;
  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });

  expect(JSON.parse(mockStorage['@shriva/cart_v1'])).toEqual([
    { id: 'heart-hoops', quantity: 2 },
  ]);
  expect(JSON.parse(mockStorage['@shriva/wishlist_v1'])).toEqual([
    'heart-hoops',
  ]);
  await ReactTestRenderer.act(async () => {
    renderer.unmount();
  });
});

test('App renders root component cleanly', async () => {
  global.fetch = jest.fn(async () => ({
    ok: true,
    text: async () => '[]',
  }));
  const App = require('../src/App').default;
  let renderer;
  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });
  await ReactTestRenderer.act(async () => {
    renderer.unmount();
  });
});
