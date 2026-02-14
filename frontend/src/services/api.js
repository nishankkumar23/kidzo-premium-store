// API Service Layer for Kidzo Frontend
// Handles all backend API calls

const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

class ApiService {
  // ==================== PRODUCTS ====================
  
  async getAllProducts(category = null, limit = 20) {
    try {
      let url = `${API_URL}/api/products?limit=${limit}`;
      if (category) {
        url += `&category=${category}`;
      }
      
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch products');
      return await response.json();
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  }

  async getProduct(productId) {
    try {
      const response = await fetch(`${API_URL}/api/products/${productId}`);
      if (!response.ok) throw new Error('Product not found');
      return await response.json();
    } catch (error) {
      console.error('Error fetching product:', error);
      return null;
    }
  }

  async getProductsByCategory(category) {
    try {
      const response = await fetch(`${API_URL}/api/products/category/${category}`);
      if (!response.ok) throw new Error('Failed to fetch category products');
      return await response.json();
    } catch (error) {
      console.error('Error fetching category products:', error);
      return [];
    }
  }

  async getBestsellers(limit = 8) {
    try {
      const response = await fetch(`${API_URL}/api/products/featured/bestsellers?limit=${limit}`);
      if (!response.ok) throw new Error('Failed to fetch bestsellers');
      return await response.json();
    } catch (error) {
      console.error('Error fetching bestsellers:', error);
      return [];
    }
  }

  async createProduct(productData) {
    try {
      const response = await fetch(`${API_URL}/api/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });
      if (!response.ok) throw new Error('Failed to create product');
      return await response.json();
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }

  // ==================== ORDERS ====================

  async createOrder(orderData) {
    try {
      const response = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });
      if (!response.ok) throw new Error('Failed to create order');
      return await response.json();
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  async getOrder(orderId) {
    try {
      const response = await fetch(`${API_URL}/api/orders/${orderId}`);
      if (!response.ok) throw new Error('Order not found');
      return await response.json();
    } catch (error) {
      console.error('Error fetching order:', error);
      return null;
    }
  }

  async getCustomerOrders(email) {
    try {
      const response = await fetch(`${API_URL}/api/orders/customer/${email}`);
      if (!response.ok) throw new Error('Failed to fetch orders');
      return await response.json();
    } catch (error) {
      console.error('Error fetching customer orders:', error);
      return [];
    }
  }

  async updateOrderStatus(orderId, status) {
    try {
      const response = await fetch(`${API_URL}/api/orders/${orderId}/status?status=${status}`, {
        method: 'PUT',
      });
      if (!response.ok) throw new Error('Failed to update order status');
      return await response.json();
    } catch (error) {
      console.error('Error updating order status:', error);
      throw error;
    }
  }

  // ==================== CUSTOMERS ====================

  async subscribeNewsletter(email) {
    try {
      const response = await fetch(`${API_URL}/api/customers/newsletter/subscribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, source: 'website' }),
      });
      if (!response.ok) throw new Error('Failed to subscribe');
      return await response.json();
    } catch (error) {
      console.error('Error subscribing to newsletter:', error);
      throw error;
    }
  }

  async submitContactForm(contactData) {
    try {
      const response = await fetch(`${API_URL}/api/customers/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });
      if (!response.ok) throw new Error('Failed to send message');
      return await response.json();
    } catch (error) {
      console.error('Error submitting contact form:', error);
      throw error;
    }
  }

  // ==================== HEALTH CHECK ====================

  async checkHealth() {
    try {
      const response = await fetch(`${API_URL}/api/health`);
      if (!response.ok) throw new Error('API is down');
      return await response.json();
    } catch (error) {
      console.error('API health check failed:', error);
      return { status: 'unhealthy' };
    }
  }
}

export default new ApiService();
