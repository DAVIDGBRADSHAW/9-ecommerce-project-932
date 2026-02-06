import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { Product } from './Product';

vi.mock('axios');

describe('Product component', () => {
  let product;
  let loadCart;

  beforeEach(() => {
    product = {
      id: "1.jpg",
      image: "images/products/1.jpg",
      name: "Product.test.jsx  photo1",
      rating: {
        stars: 4.5,
        count: 87
      },
      priceCents: 1090,
      keywords: ["socks", "sports", "apparel"]
    };

    loadCart = vi.fn();
  });

  it('displays the product details correctly', () => {
    render(<Product product={product} loadCart={loadCart} />);

    expect(
      screen.getByText('screen.getByText  PHOTO ONE ')
    ).toBeInTheDocument();

    expect(
      screen.getByText('$10.90')
    ).toBeInTheDocument();

    expect(
      screen.getByTestId('product-image')
    ).toHaveAttribute('src', 'images/products/1.jpg');

    expect(
      screen.getByTestId('product-rating-stars-image')
    ).toHaveAttribute('src', 'images/ratings/rating-45.png');

    expect(
      screen.getByText('87')
    ).toBeInTheDocument();
  });

  it('adds a product to the cart', async () => {
    render(<Product product={product} loadCart={loadCart} />);

    const user = userEvent.setup();
    const addToCartButton = screen.getByTestId('add-to-cart-button');
    await user.click(addToCartButton);

    expect(axios.post).toHaveBeenCalledWith(
      '/api/cart-items',
      {
        productId: '1.jpg',
        quantity: 1
      }
    );
    expect(loadCart).toHaveBeenCalled();
  });
});