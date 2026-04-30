from django.core.exceptions import ObjectDoesNotExist
from django.db import IntegrityError
from api.models import User, Stock, UserStock
from api.serializers import UserStockSerializer


def get_watchlist(user: User):
    return UserStock.objects.filter(user=user).select_related('stock')


def add_to_watchlist(user: User, symbol: str, data: dict) -> UserStock:
    try:
        stock = Stock.objects.get(symbol=symbol.upper())
    except Stock.DoesNotExist:
        raise ObjectDoesNotExist(f"Stock '{symbol}' not found in DB")

    try:
        entry = UserStock.objects.create(
            user=user,
            stock=stock,
            notes=data.get('notes', ''),
            target_price=data.get('target_price', None),
        )
    except IntegrityError:
        raise ValueError(f"{symbol.upper()} is already in your watchlist")

    return entry


def update_watchlist_entry(entry: UserStock, data: dict) -> UserStock:
    serializer = UserStockSerializer(entry, data=data, partial=True)
    serializer.is_valid(raise_exception=True)
    return serializer.save()


def remove_from_watchlist(user: User, symbol: str) -> None:
    try:
        entry = UserStock.objects.get(user=user, stock__symbol=symbol.upper())
        entry.delete()
    except UserStock.DoesNotExist:
        raise ObjectDoesNotExist(f"'{symbol}' not in your watchlist")