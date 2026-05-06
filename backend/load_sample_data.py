from store.models import Product

products = [
    {'name': 'Fresh Apples', 'category': 'Produce', 'price': 3.99, 'description': 'Red apples, fresh from orchard', 'stock': 150},
    {'name': 'Organic Milk', 'category': 'Dairy', 'price': 4.49, 'description': 'Organic whole milk', 'stock': 80},
    {'name': 'Whole Grain Bread', 'category': 'Bakery', 'price': 2.99, 'description': 'Fresh whole grain bread', 'stock': 50},
    {'name': 'Eggs (12 pack)', 'category': 'Dairy', 'price': 3.79, 'description': 'Farm fresh eggs', 'stock': 120},
    {'name': 'Tomato Soup', 'category': 'Canned Goods', 'price': 1.99, 'description': 'Condensed tomato soup', 'stock': 200},
    {'name': 'Coffee Beans', 'category': 'Beverages', 'price': 8.99, 'description': 'Premium arabica coffee beans', 'stock': 60},
]

for product_data in products:
    Product.objects.get_or_create(**product_data)

print(f'Sample products loaded successfully!')
