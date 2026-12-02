from decimal import Decimal

from django.shortcuts import redirect, render

PRODUCTS = {
    'colar-ponto-luz': {'name': 'Colar Ponto de Luz', 'price': Decimal('69.90'), 'image': 'colar-ponto-luz.png'},
    'brinco-laco': {'name': 'Brinco Laço Delicado', 'price': Decimal('49.90'), 'image': 'brinco-laco.png'},
    'anel-solitario': {'name': 'Anel Solitário Elegante', 'price': Decimal('79.90'), 'image': 'anel-solitario.png'},
    'pulseira-brilhante': {'name': 'Pulseira Brilhante', 'price': Decimal('69.90'), 'image': 'pulseira-brilhante.png'},
    'colar-estrela': {'name': 'Colar Estrela', 'price': Decimal('74.90'), 'image': 'categoria-colares.png'},
    'brinco-perola': {'name': 'Brinco Pérola', 'price': Decimal('54.90'), 'image': 'categoria-brincos.png'},
    'anel-duo': {'name': 'Anel Duo Dourado', 'price': Decimal('89.90'), 'image': 'categoria-aneis.png'},
    'pulseira-perola': {'name': 'Pulseira Pérola', 'price': Decimal('64.90'), 'image': 'categoria-pulseiras.png'},
}


def _cart_context(request):
    cart = request.session.get('cart', {})
    items = []
    subtotal = Decimal('0.00')
    item_count = 0

    for product_id, quantity in cart.items():
        product = PRODUCTS.get(product_id)
        if product is None or not isinstance(quantity, int) or quantity < 1:
            continue
        line_total = product['price'] * quantity
        subtotal += line_total
        item_count += quantity
        items.append({
            'id': product_id,
            'name': product['name'],
            'image': product['image'],
            'quantity': quantity,
            'unit_price': f"{product['price']:.2f}".replace('.', ','),
            'line_total': f"{line_total:.2f}".replace('.', ','),
        })

    return {
        'items': items,
        'item_count': item_count,
        'subtotal': f"{subtotal:.2f}".replace('.', ','),
        'has_items': bool(items),
    }

def inicio(request):
    return render(request, 'index.html', _cart_context(request))

def catalogo(request):
    return render(request, 'catalogo.html', {
        **_cart_context(request),
        'products': [
            {'id': product_id, **product, 'price_display': f"{product['price']:.2f}".replace('.', ',')}
            for product_id, product in PRODUCTS.items()
        ],
    })

def carrinho(request):
    cart = request.session.get('cart', {})
    if request.method == 'POST':
        product_id = request.POST.get('product_id', '')
        action = request.POST.get('action', '')

        if action == 'add' and product_id in PRODUCTS:
            cart[product_id] = cart.get(product_id, 0) + 1
        elif action == 'remove':
            cart.pop(product_id, None)

        request.session['cart'] = cart
        return redirect('carrinho')

    return render(request, 'carrinho.html', _cart_context(request))

def checkout(request):
    if request.method == 'POST':
        if not request.session.get('cart'):
            return redirect('carrinho')
        request.session['cart'] = {}
        return redirect('obrigado')
    return render(request, 'checkout.html', _cart_context(request))

def obrigado(request):
    return render(request, 'obrigado.html')